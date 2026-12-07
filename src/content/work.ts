interface Feature {
  title: string
  body: string
}

export const hivecard = {
  name: 'HiveCard',
  audience: 'For Philippine credit card holders',
  status: 'Available on the App Store and Google Play',
  summary: 'Import statements from supported Philippine banks, track due dates across cards, and plan how to pay down your balances. Your financial data stays on your device.',
  site: 'https://hivecard.ph',
  stores: [
    { name: 'App Store', url: 'https://apps.apple.com/ph/app/hivecard-ph/id6781399922' },
    { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.midybee.hivecard' },
  ],
  features: [
    {
      title: 'Import PDF statements',
      body: 'HiveCard reads statements from more than 10 Philippine banks and organizes the details for you.',
    },
    {
      title: 'Plan your payments',
      body: 'See how different payment amounts affect when you’ll pay off your balance.',
    },
    {
      title: 'Keep statements on your device',
      body: 'HiveCard encrypts your financial data on your device. You can import statements without signing in to your bank.',
    },
    {
      title: 'Track due dates',
      body: 'See upcoming payments across your cards and plan them around your income.',
    },
  ] satisfies Feature[],
}

export const hivelink = {
  name: 'HiveLink',
  tagline: 'Live group maps for motorcycle rides',
  audience: 'For motorcycle groups worldwide',
  status: 'Available on the App Store and Google Play',
  summary: 'Start a ride, share a six-character code or QR, and everyone sees the whole group on one live map. Signal a stop or a hazard with one tap, talk over push-to-talk, and nothing about the ride is kept on our servers once it ends.',
  stores: [
    { name: 'App Store', url: 'https://apps.apple.com/app/id6840786338' },
    { name: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.midybee.hivelink' },
  ],
  screenshots: [
    { src: '/hivelink/screen-pack.jpg', alt: 'The live map showing every rider with their distance and speed' },
    { src: '/hivelink/screen-invite.jpg', alt: 'The invite card with a QR code and a six-character ride code' },
    { src: '/hivelink/screen-need-help.jpg', alt: 'A full-screen NEED HELP alert from another rider' },
    { src: '/hivelink/screen-signals.jpg', alt: 'Quick signals: Wait, Chat, Stop, Regroup, Hazard, Help, OK and Fuel' },
    { src: '/hivelink/screen-chat.jpg', alt: 'Group chat with one-tap STOP, SLOW, LEFT and RIGHT chips' },
  ],
  features: [
    {
      title: 'Join with a code or QR',
      body: 'No account and no sign-up. Share a six-character code or let riders scan the QR, and they’re on the map in seconds.',
    },
    {
      title: 'See the whole group',
      body: 'Every rider’s position, distance and speed on one map, with a clear sign when someone’s signal goes quiet.',
    },
    {
      title: 'Signals that cut through',
      body: 'Stop, Hazard, Fuel, Regroup and more in one tap. Need Help alerts every rider at once, full screen with a haptic pulse.',
    },
    {
      title: 'Talk and chat',
      body: 'Push-to-talk voice through your helmet headset, and group chat with one-tap chips. Mute any rider just for yourself.',
    },
    {
      title: 'Plan the route together',
      body: 'Set a shared destination or plan a multi-stop trip, and everyone follows the same stops in order.',
    },
    {
      title: 'Your ride log stays yours',
      body: 'Distance, time and who made it, saved on your phone only. When a ride ends, our servers delete it.',
    },
  ] satisfies Feature[],
  plans: {
    free: 'Free: up to 10 riders per ride, trip plans with up to 3 stops, your last 5 rides saved. No ads.',
    pro: 'HiveLink Pro: push-to-talk voice, up to 50 riders, trip plans with up to 15 stops, full ride history, a clean share card and a custom rider colour. US$2.99 a month, US$19.99 a year, or US$49.99 once.',
  },
}
