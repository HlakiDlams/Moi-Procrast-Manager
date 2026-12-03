/**
 * The privacy policy. One source for the app, the agreement screen and the published web page.
 * A string is a paragraph; an array is a bullet list. **Bold** is allowed inside text.
 * Editing any word makes every device ask for agreement again (see legalVersion.ts).
 */
export interface LegalSection {
  title: string
  body: (string | string[])[]
}

export const PRIVACY: LegalSection[] = [
  {
    title: 'The short version',
    body: ['Everything you enter stays on your device. There are no accounts, no ads, no analytics, no tracking and no cookies. Nobody else, including the developer, can see your data.'],
  },
  {
    title: 'Who is responsible',
    body: [
      'HFactor543 Studios makes and publishes Un-procrast-inator. Because your information stays on your own device, you are in control of it. Questions about this policy: see Contact at the end.',
    ],
  },
  {
    title: 'What the app stores, and where',
    body: [
      'The app saves what you type or log: your name and profile (which can include date of birth, gender, race, height and weight), schedule, study progress, homework checks, mood, sleep, water, meals, steps, workouts, goals, reminders and, if you turn it on, period and symptom logs. Some of this is health information, which the law treats as special personal information. It is kept in this app’s private storage on your device and is used only to show it back to you and to plan your week. Every profile field is optional, and the app works without filling any in.',
    ],
  },
  {
    title: 'When data leaves your device',
    body: [
      'Only in these cases, and only when you start them:',
      [
        '**Advanced (AI lessons, Homework Checker, Explain more).** If you add your own AI key, the topic you type, the photos you choose, the subject, your grade and the question text are sent to the AI service you picked to be written, marked or explained. By default that is Mistral AI (api.mistral.ai, a company in France); you can choose OpenAI or another service in Settings. Your profile and health logs are never sent. The service handles that data under its own privacy policy and your own account with it. Avoid photographing names, ID numbers or other people’s work.',
        '**Alarms.** On Android, an alarm you set is handed to your phone’s Clock app, with its label and time.',
        '**Backups.** Export creates a file containing all your data. It goes wherever you save or send it, so keep it somewhere safe.',
        '**Feedback.** The Send feedback screen shows exactly what it would send: your message and, if you leave it ticked, the app version, screen, theme, window size and device type. It is only sent when you tap Email or Open on GitHub, to the developer. It never includes your name, profile, health logs, schedule or marks. A GitHub issue is public.',
        '**Moving your data to another device.** If you tap Send my data, a copy of your data is locked on your device with a one-time code and held for up to 10 minutes on a transfer service run by HFactor543 Studios on Cloudflare. The code never leaves your devices, so neither we nor Cloudflare can read the copy. It is deleted when your other device collects it, or after 10 minutes. Like any internet service, it sees normal connection details such as your IP address and the time. Your AI key is only included if you tick the box.',
        '**Links to other sites.** Course pages list free outside sites, and some screens open GitHub. They open in your browser, are run by other people, and have their own privacy policies.',
      ],
      'These services may be located outside South Africa, for example in France, the United States or on Cloudflare’s worldwide network. By using one of these features you agree to your information being sent there. If you do not want that, do not use the feature.',
    ],
  },
  {
    title: 'Permissions',
    body: [
      'Notifications are used for reminders. The camera and photo library are used only when you add homework pages. The motion or step sensor is used only if you turn on automatic step counting, and the count stays on your device. The app does not use your location, contacts or microphone.',
    ],
  },
  {
    title: 'Seeing, correcting and deleting your data',
    body: [
      'You can see and change everything in the app itself. To take a copy, use Settings, Backup, Export. To delete everything, use Settings, Delete all data, or uninstall the app. Because nothing is stored anywhere else, that removes it completely. To have an AI service delete what you sent it, use your account with that service.',
    ],
  },
  {
    title: 'If you are under 18',
    body: [
      'Ask a parent or guardian before you use the app, and especially before you add an AI key or send homework photos. Under South African law (POPIA) a parent or guardian must agree to a child’s personal information being processed.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: ['If the app ever handles data differently, this policy changes first. When it changes, the app shows it to you and asks you to read and agree again before you can carry on.'],
  },
  {
    title: 'Contact',
    body: [
      'Questions or requests: use Settings, About, Send feedback in the app, or open an issue on the project page at github.com/HlakiDlams/Moi-Procrast-Manager. An email address will be added here when the studio has one.',
    ],
  },
]
