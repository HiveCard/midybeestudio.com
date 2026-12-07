/// <reference types="vite/client" />
import notFoundHtml from '../../public/404.html?raw'
import assetLinksRaw from '../../public/.well-known/assetlinks.json?raw'
import aasaRaw from '../../public/.well-known/apple-app-site-association?raw'

const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36'
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Version/18.1 Mobile/15E148 Safari/604.1'
const DESKTOP = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15 Version/18.1 Safari/605.1.15'

const PLAY = 'https://play.google.com/store/apps/details?id=com.midybee.hivelink'
const APP_STORE = 'https://apps.apple.com/app/id6840786338'

// Loads 404.html into the test window at `path` as `userAgent` and runs its script.
function open(path: string, userAgent: string) {
  window.history.replaceState(null, '', path)
  Object.defineProperty(window.navigator, 'userAgent', { value: userAgent, configurable: true })
  const parsed = new DOMParser().parseFromString(notFoundHtml, 'text/html')
  const script = parsed.querySelector('script')!.textContent!
  parsed.querySelectorAll('script').forEach((el) => el.remove())
  document.head.innerHTML = parsed.head.innerHTML
  document.body.innerHTML = parsed.body.innerHTML
  new Function(script)()
  const doc = document
  const storeLinks = [...doc.querySelectorAll<HTMLAnchorElement>('a[data-store]')]
    .filter((a) => !a.hidden)
    .map((a) => a.href)
  return {
    doc,
    code: doc.querySelector('[data-code]')?.textContent || null,
    joinVisible: !(doc.querySelector('[data-join]') as HTMLElement | null)?.hidden,
    storeLinks,
    redirectedHome: doc.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content') ?? null,
  }
}

describe('HiveLink join page (404.html)', () => {
  it('shows the ride code and the Play Store link on Android', () => {
    const page = open('/j/ABC234', ANDROID)
    expect(page.joinVisible).toBe(true)
    expect(page.code).toBe('ABC234')
    expect(page.storeLinks).toEqual([PLAY])
  })

  it('shows the App Store link on an iPhone', () => {
    const page = open('/j/ABC234', IPHONE)
    expect(page.code).toBe('ABC234')
    expect(page.storeLinks).toEqual([APP_STORE])
  })

  it('shows both stores on a computer', () => {
    expect(open('/j/ABC234', DESKTOP).storeLinks).toEqual([PLAY, APP_STORE])
  })

  it('accepts a lower-case code and a trailing slash', () => {
    expect(open('/j/abc234/', ANDROID).code).toBe('ABC234')
  })

  it('treats a code with letters HiveLink never uses as not a ride', () => {
    // I, L, O, 0 and 1 are not in the ride-code alphabet.
    const page = open('/j/ABCD10', ANDROID)
    expect(page.joinVisible).toBe(false)
    expect(page.redirectedHome).toContain('url=/')
  })

  it('sends any other unknown path to the home page', () => {
    const page = open('/no-such-page', ANDROID)
    expect(page.joinVisible).toBe(false)
    expect(page.redirectedHome).toContain('url=/')
  })

  it('never puts the ride code into an outbound link', () => {
    const page = open('/j/ABC234', DESKTOP)
    const hrefs = [...page.doc.querySelectorAll('a')].map((a) => a.href)
    expect(hrefs.some((h) => h.includes('ABC234'))).toBe(false)
  })
})

describe('app link verification files', () => {
  it('assetlinks.json lets com.midybee.hivelink open links, signed by Play and by the upload key', () => {
    const links = JSON.parse(assetLinksRaw)
    expect(links).toHaveLength(1)
    expect(links[0].relation).toEqual(['delegate_permission/common.handle_all_urls'])
    expect(links[0].target.namespace).toBe('android_app')
    expect(links[0].target.package_name).toBe('com.midybee.hivelink')
    expect(links[0].target.sha256_cert_fingerprints).toEqual([
      // Play App Signing key (what Play installs are signed with).
      '6D:83:44:66:64:10:75:D1:61:5B:3A:55:E9:F7:BD:64:2A:71:84:2B:88:92:A9:E3:81:DD:E6:30:D8:BB:44:72',
      // Upload key (locally built release APKs).
      '4A:4D:61:3D:D3:5F:F5:D0:F7:21:5E:95:22:80:82:24:3E:D2:DA:27:64:BF:56:C7:46:0C:D9:AD:B4:A6:C9:F2',
    ])
  })

  it('apple-app-site-association routes /j/* to the HiveLink app only', () => {
    const aasa = JSON.parse(aasaRaw)
    expect(aasa.applinks.details).toEqual([
      { appIDs: ['C4VADBXLSM.com.midybee.hivelink'], components: [{ '/': '/j/*' }] },
    ])
  })
})
