/** HiveLink privacy policy content.
 *
 *  Single source of truth for the policy page. Any user-visible promise
 *  the app makes that we also surface here needs to match reality, and
 *  the Play Store data-safety declaration needs to match what's here —
 *  reviewer alignment check. The app's own Privacy screens
 *  (wayflock androidApp/.../PrivacyScreen.kt and
 *  core/.../ui/tabs/modals/PrivacyScreen.kt) link here as "the full
 *  policy"; keep the two in agreement.
 */

export const hivelinkPrivacyMeta = {
  lastUpdated: '7 December 2026',
  packageName: 'com.midybee.hivelink',
  dataController: 'MIDYBEE SOLUTIONS OPC',
  dataControllerLocation: 'Olongapo, Philippines',
  // Public contact for HiveLink — privacy requests, deletion requests,
  // and general support all route here. Google Workspace alias on
  // midybeestudio.com delivers to the Midybee Studio admin inbox.
  contactEmail: 'support@midybeestudio.com',
  developerName: 'Midybee Studio',
  appName: 'HiveLink',
}

export interface DeletionStep {
  title: string
  body: string
  whatItRemoves: string
}

export const inAppDeletion: DeletionStep[] = [
  {
    title: 'Reset identity',
    body: 'Open the app → Settings → tap "Reset identity" → confirm.',
    whatItRemoves:
      'Leaves your ride and clears, on this phone, your anonymous ID, name, settings, ride log, recent searches and trip plans. The next ride starts from zero.',
  },
  {
    title: 'Clear ride history',
    body: 'Open the Log tab → tap "Clear ride history" → confirm.',
    whatItRemoves:
      'Every finished ride in your ride log: its stats, the ride’s name and code, and where it went. Local only; none of it was ever uploaded.',
  },
  {
    title: 'Leave a ride',
    body: 'On the map, tap Leave (or End Ride if you started the ride).',
    whatItRemoves:
      'Your position and name are removed from the ride at once. When the rider who started it ends the ride, every position, name, chat message and ride detail is deleted.',
  },
  {
    title: 'Uninstall the app',
    body: 'Long-press the HiveLink icon → Uninstall (Android) or Remove App (iPhone).',
    whatItRemoves: 'Everything HiveLink kept on your phone: settings, ride log, recent searches and trip plans.',
  },
]

export interface AutoDeletionRow {
  data: string
  when: string
}

export const autoDeletion: AutoDeletionRow[] = [
  {
    data: 'Your live position',
    when: 'Overwritten with each update, so no history builds up. Removed at once when you leave, and deleted with the ride when it ends.',
  },
  {
    data: 'The ride (name, code, destination, stops, riders)',
    when: 'Deleted at once when the rider who started it ends it. If nobody ends it, it is deleted automatically after 24 hours with no sign of life.',
  },
  {
    data: 'Chat messages and signals',
    when: 'Deleted with the ride.',
  },
  {
    data: 'Push-to-talk voice',
    when: 'Never recorded. It travels in real time, so there is nothing to delete.',
  },
  {
    data: 'Bug reports you send',
    when: 'Deleted automatically after 90 days.',
  },
]

export interface RequestDeletionRow {
  data: string
  how: string
  retention: string
}

export const requestDeletion: RequestDeletionRow[] = [
  {
    data: 'Residual anonymous ID',
    how: 'If you uninstalled the app before using "Reset identity", the anonymous ID may still exist in Firebase. Email us and we will delete it.',
    retention: 'Removed within 30 days of your email request.',
  },
  {
    data: 'A bug report you sent',
    how: 'Email us and we will delete it before the 90 days are up.',
    retention: 'Removed within 30 days of your email request.',
  },
  {
    data: 'Any support correspondence',
    how: 'Email us asking us to delete the thread.',
    retention: 'Removed within 30 days of your email request.',
  },
]

export interface DataCollectedRow {
  what: string
  whatSub?: string
  when: string
  why: string
  whoSees: string
}

export const dataCollected: DataCollectedRow[] = [
  {
    what: 'Precise location',
    whatSub: 'latitude, longitude, heading, speed, accuracy, time',
    when: 'While a ride is on. When you open HiveLink you start in a ride of your own; your position is shared from then until you end or leave that ride, and nobody sees it unless they join.',
    why: 'Show you to the riders in your ride and work out distances',
    whoSees: 'The riders in your ride. Our servers keep only your latest position, overwritten with each update.',
  },
  {
    what: 'Display name, colour and bike',
    when: 'You choose these; they’re shared while you’re in a ride',
    why: 'So your group knows which marker is you',
    whoSees: 'The riders in your ride',
  },
  {
    what: 'Ride details',
    whatSub: 'the ride’s name, code, destination and stops',
    when: 'While the ride is on',
    why: 'So everyone in the ride sees the same plan',
    whoSees: 'The riders in that ride',
  },
  {
    what: 'Anonymous ID',
    whatSub: 'Firebase anonymous sign-in',
    when: 'Created the first time you open the app',
    why: 'Lets you write your own position and messages to your ride, and nothing else',
    whoSees: 'Our backend. It identifies the install, not you.',
  },
  {
    what: 'Push-to-talk voice',
    when: 'Only while you hold the talk button in a ride',
    why: 'Real-time voice with your group',
    whoSees: 'The riders in your ride, live. It travels between phones, sometimes through our relay server, and is never recorded.',
  },
  {
    what: 'Signals and chat',
    whatSub: 'STOP, HAZARD, HELP, I’M OK, WAIT, REGROUP, FUEL and chat messages',
    when: 'When you send one',
    why: 'Talk to your group without stopping',
    whoSees: 'The riders in your ride. Deleted with the ride.',
  },
  {
    what: 'Crash reports (Android only)',
    whatSub: 'Firebase Crashlytics',
    when: 'If the app crashes',
    why: 'Find and fix crashes',
    whoSees: 'Us. They hold the error, device model, Android version and app version — never your location, ride code or name. There is no crash reporting on iPhone.',
  },
  {
    what: 'Bug reports you choose to send',
    whatSub: 'your message, app version, device model, anonymous ID, a diagnostic log of the voice connection',
    when: 'Only when you send one from the app',
    why: 'Investigate the problem you reported',
    whoSees: 'Us. Deleted after 90 days.',
  },
  {
    what: 'On your phone only',
    whatSub: 'ride log, recent searches, trip plans, your name, colour and settings',
    when: 'Saved as you use the app',
    why: 'Your ride history, quick searches and planned trips',
    whoSees: 'Nobody but you. Never uploaded.',
  },
]

export const neverCollected: string[] = [
  'Your real name, phone number, email address, or any account.',
  'A history of where you’ve been.',
  'Your location when no ride is on.',
  'Your contacts, photos, calendar or advertising ID.',
  'No advertising SDKs. No ads at any tier.',
  'No coordinates, ride codes or display names sent to analytics or crash reporting.',
]

export interface RetentionRow {
  data: string
  kept: string
}

export const retention: RetentionRow[] = [
  {
    data: 'Your live position',
    kept: 'Only your latest position, overwritten with each update. Removed when you leave the ride, and deleted with the ride.',
  },
  {
    data: 'The ride, its chat and signals',
    kept: 'Until the rider who started it ends it. If nobody does, deleted automatically after 24 hours with no sign of life.',
  },
  {
    data: 'Anonymous ID',
    kept: 'Until you tap “Reset identity” in Settings, or uninstall the app.',
  },
  {
    data: 'Ride log, recent searches, trip plans, name and settings',
    kept: 'On your phone only, until you clear them, reset your identity or uninstall.',
  },
  {
    data: 'Bug reports you send',
    kept: '90 days, then deleted automatically.',
  },
  {
    data: 'Crash reports (Android)',
    kept: 'Kept by Firebase Crashlytics for up to 90 days. They never include your location, ride code or name.',
  },
]

export interface Right {
  title: string
  body: string
}

export const rights: Right[] = [
  {
    title: 'Leave anytime',
    body: 'Leaving or ending a ride stops sharing your location at once. The rest of the group sees that you left.',
  },
  {
    title: 'Reset identity',
    body: 'Settings → Reset identity leaves your ride and clears your anonymous ID, name, settings, ride log, recent searches and trip plans on this phone.',
  },
  {
    title: 'Clear ride history',
    body: 'Log tab → Clear ride history removes every saved ride from your phone.',
  },
  {
    title: 'Request deletion',
    body: 'Email us to delete any residual anonymous ID, a bug report you sent, or our correspondence.',
  },
]

export interface ThirdParty {
  name: string
  purpose: string
  dataSent: string
  policyUrl?: string
}

export const thirdParties: ThirdParty[] = [
  {
    name: 'Firebase (Google)',
    purpose:
      'Runs the live ride: anonymous sign-in, real-time position and message sync (region asia-southeast1), and the short-lived credentials for our voice relay. On Android, Firebase Crashlytics receives crash reports.',
    dataSent: 'The ride data described above. Crash reports never include your location, ride code or name.',
    policyUrl: 'https://firebase.google.com/support/privacy',
  },
  {
    name: 'Google Maps',
    purpose: 'The map itself, on Android and iPhone.',
    dataSent: 'The part of the map you’re looking at. No ride code, user ID or name.',
    policyUrl: 'https://policies.google.com/privacy',
  },
  {
    name: 'Google Places and Geocoding',
    purpose: 'Destination search, nearby places such as fuel, food and stores, and the names of places on your route.',
    dataSent: 'Your search text and the area around you or the place you picked. No ride code, user ID or name.',
    policyUrl: 'https://policies.google.com/privacy',
  },
  {
    name: 'Mapbox',
    purpose: 'Routes to your destination and between trip stops.',
    dataSent: 'The start, stop and destination points of the route. No ride code, user ID or name.',
    policyUrl: 'https://www.mapbox.com/legal/privacy',
  },
  {
    name: 'OpenStreetMap (Nominatim, OSRM)',
    purpose: 'Backup search and routing when the services above can’t answer.',
    dataSent: 'The same search text or route points. No ride code, user ID or name.',
    policyUrl: 'https://osmfoundation.org/wiki/Privacy_Policy',
  },
  {
    name: 'Google Play and the App Store',
    purpose: 'HiveLink Pro purchases and subscriptions.',
    dataSent: 'Handled entirely by Google or Apple under their own terms. We only learn whether this install has Pro.',
  },
]

export const permissions: { title: string; body: string }[] = [
  {
    title: 'Location (precise, while using the app)',
    body: 'To show your position to the riders in your ride and work out distances. Asked for when you first open HiveLink, because you start in a ride of your own. HiveLink never asks for “Always” or background location.',
  },
  {
    title: 'Foreground service (Android)',
    body: 'Keeps your position going to the group while you ride with the screen off or another navigation app in front, with a “Ride active” notification. It stops when you leave or end the ride.',
  },
  {
    title: 'Notifications (Android)',
    body: 'For the “Ride active” notification while you’re sharing. No marketing notifications.',
  },
  {
    title: 'Microphone',
    body: 'For push-to-talk voice with your group. Asked for the first time you press the talk button; you can hear the group without it. Audio is never recorded.',
  },
  {
    title: 'Camera',
    body: 'Only when you tap Scan QR code, to read a ride’s code. Nothing is saved, and the camera is never on in the background.',
  },
  {
    title: 'Battery optimisation (Android, optional)',
    body: 'Only if you turn it on in Settings, so Android doesn’t pause location sharing on long rides.',
  },
]
