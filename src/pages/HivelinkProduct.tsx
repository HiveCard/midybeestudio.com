import SceneMarker from '../components/SceneMarker'
import Meta from '../components/Meta'
import { ProductArt, StoreLinks } from '../components/ProductCards'
import { hivelink } from '../content/work'

export default function HivelinkProduct() {
  return (
    <>
      <SceneMarker scene="work" />
      <Meta title={hivelink.name} description={`${hivelink.tagline}. ${hivelink.audience}. ${hivelink.status}.`} />

      <section className="company-hero product-detail">
        <div>
          <p className="product-status">{hivelink.status}</p>
          <h1>{hivelink.name}</h1>
          <p className="product-audience">{hivelink.audience}</p>
          <p className="hero-description">{hivelink.summary}</p>
          <div className="mt-6"><StoreLinks product="hivelink" /></div>
        </div>
        <ProductArt product="hivelink" />
      </section>

      <section className="company-section">
        <h2 className="company-heading">See it on the road</h2>
        <ul className="screenshot-strip mt-8" aria-label="HiveLink screenshots">
          {hivelink.screenshots.map((shot) => (
            <li key={shot.src}>
              <img src={shot.src} alt={shot.alt} width={600} height={1298} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </section>

      <section className="company-section">
        <h2 className="company-heading">How HiveLink works</h2>
        <dl className="feature-grid mt-8">
          {hivelink.features.map((feature) => (
            <div key={feature.title}>
              <dt>{feature.title}</dt>
              <dd>{feature.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="company-section">
        <h2 className="company-heading">Free, and Pro when your group grows</h2>
        <div className="feature-grid mt-8">
          <div><p className="text-slate-300">{hivelink.plans.free}</p></div>
          <div><p className="text-slate-300">{hivelink.plans.pro}</p></div>
        </div>
      </section>

      <section className="company-section">
        <h2 className="company-heading">Location and ride data</h2>
        <p className="mt-4 max-w-prose text-slate-300">
          HiveLink shares your location only with the riders in your ride, and only while the ride
          is on. Our servers keep no history: your position is overwritten with each update and
          deleted when the ride ends. Your ride log stays on your phone.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="site-button" href="/hivelink/privacy/">Privacy policy</a>
          <a className="site-button" href="/hivelink/data-deletion/">Data deletion</a>
        </div>
      </section>
    </>
  )
}
