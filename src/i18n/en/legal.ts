export const legal = {
  updated: 'Last updated {{date}}',
  contactTitle: 'Questions about your data',
  contactBody:
    'Write to us and a person will answer. Tell us what you would like to see, correct or delete, and which venue you ordered from. It helps us find the right records.',

  banner: {
    title: 'A quick word about storage',
    body: 'QUEBOL keeps a few things on your device so ordering works: your cart, your table check-in, and your sign-in if you are staff. We would also like to count anonymous visits so venues can see how busy they are.',
    acceptAll: 'Allow counting',
    essential: 'Essential only',
    more: 'What we store',
  },

  photos: {
    title: 'Dish photo credits',
    intro:
      'Some menus use photos from a shared library to show what a dish usually looks like. These are the people who took them. Each photo was cropped and made smaller, and is shared under the licence named beside it.',
  },
  privacy: {
    title: 'Privacy policy',
    intro:
      'QUEBOL is a QR menu and ordering service for restaurants. This explains what we hold, why, and what you can ask us to do about it. It is written to be read, not to be survived.',

    collectTitle: 'What we hold',
    guestTitle: 'If you are a diner',
    guestBody:
      'When you scan a table code and check in, we store the name you type, the table you are sitting at, and, only if you enter one, a phone number. That is attached to the orders you place, so the kitchen knows whose food is whose and the counter knows what to bill. If you choose to pay online, the payment is made on a page run by Cashfree Payments, which pays the venue. We send Cashfree your order amount, your name and a phone number, because it requires them, and we keep the result and the bank reference so the venue can match or refund it. Your card, UPI and bank details go to Cashfree and never pass through QUEBOL.',
    staffTitle: 'If you work at a venue',
    staffBody:
      'We store your name, email address, phone number, the venue you belong to and the role you hold there, so we can sign you in and show you the right screens. Passwords are stored only as a one-way hash and can never be read back, by us or by anyone else.',
    venueTitle: 'If you run a venue',
    venueBody:
      'We store your venue details, menu, prices, offers, QR codes, orders and reviews, along with the plan you are on and when it renews.',

    whyTitle: 'Why we hold it',
    whyBody:
      'To take an order and get it to the right table. To show a venue what it sold. To let a venue reply to a review. To bill for the plan. Nothing else. We do not sell your data, we do not build advertising profiles, and we do not share it with anyone who is not listed below.',

    sharedTitle: 'Who else sees it',
    sharedBody:
      'Only the services that run QUEBOL: our hosting and database provider, our email provider for the messages we send you, and, if a venue uses AI menu upload, the model provider that reads that one menu photo. Each sees only what it needs to do its job. A venue sees the orders placed at its own tables and nothing from any other venue.',

    keepTitle: 'How long we keep it',
    keepBody:
      'A table check-in lasts four hours and then expires. Orders and reviews are kept while the venue is with us, because the venue needs its own history. When something is deleted in QUEBOL it is marked as removed rather than erased immediately, so it can be recovered from a mistake. It stops being visible to everyone straight away.',

    rightsTitle: 'What you can ask for',
    rightsBody:
      'A copy of what we hold about you. A correction. Deletion. Withdrawal of your consent to anonymous counting, at any time, from the cookie page. Ask us and we will do it. We will not make you chase it.',

    securityTitle: 'How it is kept',
    securityBody:
      'Traffic is encrypted in transit. Passwords are hashed. Each venue is isolated from every other at the query layer, and staff only reach the venue and the role they were granted. Sign-in attempts and every other request are rate limited so an account cannot be guessed at.',

    childrenTitle: 'Children',
    childrenBody:
      'QUEBOL is meant for restaurant staff and for diners ordering a meal. It is not directed at children, and we do not knowingly collect anything from them.',

    changesTitle: 'Changes',
    changesBody:
      'If this policy changes in a way that matters, we will say so in the app rather than quietly editing this page.',
  },

  cookies: {
    title: 'Cookies and local storage',
    intro:
      'QUEBOL sets no advertising cookies and no third-party tracking cookies. What it does use is your browser’s own storage, which stays on your device. Here is every single thing it keeps and why.',

    essentialTitle: 'Strictly necessary',
    essentialBody:
      'These cannot be switched off, because without them the app does not work. They are not shared with anyone.',
    essentialCart: 'Your cart, so it survives a refresh before you order.',
    essentialSession: 'Your table check-in: which table you scanned, and your name for the kitchen. Expires after four hours.',
    essentialScan: 'The code you scanned, held only until you check in, and only for this tab.',
    essentialAuth: 'If you are staff: your sign-in, so you are not asked for a password on every screen.',
    essentialVenue: 'The venue you are currently looking at, if you work at more than one.',
    essentialUi: 'Small preferences: whether you dismissed the install prompt, which tab you were on.',

    optionalTitle: 'Optional, and off unless you say yes',
    optionalBody:
      'One random, anonymous id used to count how many people scanned a menu and how many came back. It is not linked to your name, your phone number or your order, and it is never shared. If you choose essential only, it is not created, and if it already exists, it is deleted.',

    choiceTitle: 'Your choice',
    choiceBody: 'You can change your mind here at any time. It takes effect immediately.',
    current: 'Right now: {{state}}',
    stateAll: 'anonymous counting is on',
    stateEssential: 'essential storage only',
    stateUnset: 'you have not chosen yet',
    allowAll: 'Allow counting',
    onlyEssential: 'Essential only',

    clearTitle: 'Clearing it yourself',
    clearBody:
      'Everything above lives in your own browser. Clearing site data for this site removes all of it, including your cart and your table check-in, so do it between meals rather than during one.',
  },
} as const
