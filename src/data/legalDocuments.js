// Legal documents shown in the footer's Legal & Compliance links (LegalModal).
// Keep these in step with how the service actually works. Nigerian English, no em dashes.

export const COMPANY = {
  name: 'Gadatech Integrated Synergy Ltd',
  rc: 'RC 7357388',
  address: '202 Festac Town, Lagos State, Nigeria',
  email: 'support@gadatechadmin.com',
  phone: '+234 907 268 8238',
};

export const LEGAL_LAST_UPDATED = '26 December 2026';

const contactLines = [
  `${COMPANY.name} (${COMPANY.rc})`,
  COMPANY.address,
  `Email: ${COMPANY.email}`,
  `Phone and WhatsApp: ${COMPANY.phone}`,
];

export const LEGAL_DOCUMENTS = {
  terms: {
    kicker: 'Terms of Use',
    title: 'Gada Marketplace Terms and Conditions',
    intro: [
      `These terms apply when you use the Gada Marketplace website and apps ("Gada", "we", "us") to order from vendors or to send a package. Gada Marketplace is operated by ${COMPANY.name}, registered with the Corporate Affairs Commission of Nigeria (${COMPANY.rc}). By creating an account or placing an order, you agree to these terms.`,
    ],
    sections: [
      {
        heading: '1. What Gada does',
        paragraphs: [
          'Gada is a marketplace that connects you with independent vendors, such as restaurants, supermarkets and shops, and with riders who deliver your order. Vendors sell the items listed on Gada and are responsible for preparing them, for their quality and for their descriptions and prices. Gada provides the platform, takes your payment and arranges delivery.',
          'You can also book a rider to pick up and deliver a package between two addresses. Market Run, our personal shopping service, is not yet available and is marked "Coming soon".',
        ],
      },
      {
        heading: '2. Your account',
        bullets: [
          'You sign up with your phone number, which we verify with a one-time code, and you add your name, email address and a password.',
          'Give accurate details, especially your phone number and delivery addresses, so vendors and riders can reach you.',
          'Keep your password and verification codes private. You are responsible for activity on your account. Tell us at once if you think someone else has used it.',
          'We may suspend or close an account that is used for fraud, abuse of vendors, riders or staff, or anything unlawful.',
        ],
      },
      {
        heading: '3. Prices, delivery fees and payment',
        bullets: [
          'Item prices are set by vendors and may change. The price you pay is the one shown at checkout.',
          'The delivery fee and the total are shown before you place your order.',
          'Orders are paid from your Gada wallet. You can add money to your wallet, or pay at checkout, with a debit card. Card payments are processed by Paystack. We do not see or store your full card number.',
          'An order is confirmed only when payment succeeds and the vendor is open to receive it.',
        ],
      },
      {
        heading: '4. Delivery',
        bullets: [
          'Delivery times shown in the app are estimates, based on the vendor\'s preparation time and the distance to your address. Traffic, weather and other conditions can cause delays.',
          'Please be available at your delivery address and reachable on your phone. Give the rider your handover PIN when you receive your order.',
          'If we cannot deliver because the address is wrong or you cannot be reached, the order may be cancelled and the delivery fee may not be refunded.',
          'For packages, you must not send anything illegal, dangerous or prohibited. You are responsible for the description of what you send.',
        ],
      },
      {
        heading: '5. Cancellations, problems and refunds',
        bullets: [
          'You can ask to cancel an order from My Orders before it is delivered. Once the vendor has started preparing it, a cancellation may not be possible or may not be refunded in full.',
          'If something is missing, wrong or damaged, contact us as soon as possible with your order number, and include photos if you can.',
          'We review each case with the vendor and rider and will tell you the outcome.',
          'Approved refunds are paid into your Gada wallet, where you can use them for your next order.',
        ],
      },
      {
        heading: '6. Acceptable use',
        paragraphs: [
          'Do not misuse Gada. This includes placing fake orders, using someone else\'s payment card without permission, harassing vendors, riders or staff, trying to break or copy the service, or using it for anything unlawful.',
        ],
      },
      {
        heading: '7. Our responsibility',
        paragraphs: [
          'We work to keep Gada available and accurate, but we cannot promise it will always be uninterrupted or free of errors. Vendors are responsible for the items they sell. As far as Nigerian law allows, we are not responsible for indirect losses, and our responsibility for any order is limited to the amount you paid for it. Nothing in these terms takes away rights you have under the Federal Competition and Consumer Protection Act 2018.',
        ],
      },
      {
        heading: '8. Changes and governing law',
        paragraphs: [
          'We may update these terms. We will change the date below and, for important changes, tell you in the app or by email. These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State will deal with any dispute we cannot settle together.',
        ],
      },
      { heading: '9. Contact us', lines: contactLines },
    ],
  },

  privacy: {
    kicker: 'Privacy',
    title: 'Gada Marketplace Privacy Policy',
    intro: [
      `This policy explains what information ${COMPANY.name} ("Gada", "we", "us") collects when you use the Gada Marketplace website and apps as a customer, how we use it and the choices you have. It is written to meet the Nigeria Data Protection Act 2023.`,
    ],
    sections: [
      {
        heading: '1. Information we collect',
        bullets: [
          'Account details: your name, phone number, email address and password. Your password is stored in encrypted form; we cannot see it.',
          'Addresses and location: the delivery addresses you save, with their map position. If you allow it, we use your device location to suggest your area. You can refuse and type your address instead.',
          'Orders: what you order, from which vendor, amounts, delivery details, notes and status, and the packages you send.',
          'Wallet and payments: your wallet balance, top-ups and payments. Card payments are handled by Paystack; we receive only a reference and the last digits and type of a saved card, not your full card number.',
          'Device information: a device identifier and basic browser or phone details, used to keep your account secure and fix problems.',
          'Messages: what you tell us when you contact support.',
        ],
      },
      {
        heading: '2. How we use it',
        bullets: [
          'To create your account, verify your phone number and sign you in.',
          'To show vendors near you, take your payment and send your order to the vendor.',
          'To arrange delivery and show you live order tracking.',
          'To send you order updates and account messages.',
          'To help you when you contact support, and to handle complaints and refunds.',
          'To keep the service secure, prevent fraud and meet our legal, tax and accounting duties.',
        ],
        after: ['We do not sell your personal information, and we do not use it for advertising.'],
      },
      {
        heading: '3. Who we share it with',
        bullets: [
          'The vendor you order from: your name, order details and notes.',
          'The rider who delivers your order: your name, phone number, delivery address and handover PIN.',
          'Paystack, to process card payments.',
          'Google, for address search and maps.',
          'Hosting, SMS and email providers that run parts of the service for us and must protect your information.',
          'Authorities, when the law requires it or to protect the rights and safety of Gada, our users or the public.',
        ],
      },
      {
        heading: '4. How long we keep it',
        paragraphs: [
          'We keep your account information while your account is active. When your account is deleted, we delete or anonymise it within 30 days. We keep order and payment records for up to 6 years because tax and accounting laws require it, and we do not use them for anything else.',
        ],
      },
      {
        heading: '5. How we protect it',
        paragraphs: [
          'Information sent between your device and our servers is encrypted (HTTPS). Access to customer information at Gada is limited to staff who need it to run the service.',
        ],
      },
      {
        heading: '6. Your rights',
        paragraphs: ['Under the Nigeria Data Protection Act 2023, you can ask us to:'],
        bullets: [
          'give you a copy of your personal information;',
          'correct information that is wrong (you can edit your profile and addresses yourself);',
          'delete your account and personal information;',
          'stop or limit certain uses of your information, or withdraw a permission you gave.',
        ],
        after: [
          `To make a request, email ${COMPANY.email}. We will reply within 30 days. You can also complain to the Nigeria Data Protection Commission.`,
        ],
      },
      {
        heading: '7. Children',
        paragraphs: ['Gada Marketplace is not meant for anyone under 18, and we do not knowingly collect information from children.'],
      },
      {
        heading: '8. Changes to this policy',
        paragraphs: ['If we change this policy, we will update the date below and, for important changes, tell you in the app or by email.'],
      },
      { heading: '9. Contact us', lines: contactLines },
    ],
  },

  cookies: {
    kicker: 'Cookies and storage',
    title: 'Gada Marketplace Cookies Policy',
    intro: [
      'This policy explains the small pieces of information the Gada Marketplace website stores on your device, and why.',
    ],
    sections: [
      {
        heading: '1. What we store',
        paragraphs: ['The website uses your browser\'s storage (similar to cookies) for things it needs to work:'],
        bullets: [
          'Sign-in: keeps you signed in on this device.',
          'Your area: remembers the location you chose, so we can show vendors near you.',
          'Cart and checkout: remembers a promo code and a card you are adding while you complete checkout.',
          'Device identifier: helps keep your account secure.',
          'Your cookie choices: remembers the settings you picked in Configure Cookies.',
        ],
      },
      {
        heading: '2. Third-party services',
        bullets: [
          'Paystack loads its payment window when you pay by card, and may set its own cookies to process the payment securely.',
          'Google Maps may set its own cookies when you search for an address or view a map.',
        ],
        after: ['We do not currently use advertising or analytics cookies.'],
      },
      {
        heading: '3. Your choices',
        paragraphs: [
          'You can change your settings at any time with "Configure Cookies" in the footer, or clear this website\'s data in your browser settings. If you clear it, you will be signed out and your saved area will be forgotten.',
        ],
      },
      { heading: '4. Contact us', lines: contactLines },
    ],
  },

  compliance: {
    kicker: 'Company information',
    title: 'Compliance and Company Information',
    intro: ['Key information about the company behind Gada Marketplace and how to reach us.'],
    sections: [
      {
        heading: '1. Company',
        paragraphs: [
          `Gada Marketplace is operated by ${COMPANY.name}, a company registered with the Corporate Affairs Commission (CAC) of the Federal Republic of Nigeria, ${COMPANY.rc}. Registered office: ${COMPANY.address}.`,
        ],
      },
      {
        heading: '2. Vendors',
        paragraphs: [
          'Vendors on Gada are independent businesses. They are responsible for the items they sell, for preparing food safely and hygienically, and for holding the licences and permits their business needs.',
        ],
      },
      {
        heading: '3. Data protection',
        paragraphs: [
          'We handle personal information in line with the Nigeria Data Protection Act 2023. Our Privacy Policy explains what we collect and the rights you have.',
        ],
      },
      {
        heading: '4. Consumer protection and complaints',
        paragraphs: [
          `Your rights under the Federal Competition and Consumer Protection Act 2018 apply to orders on Gada. If you have a complaint about an order or a listing, contact us at ${COMPANY.email} or ${COMPANY.phone} with your order number. If we cannot resolve it, you may contact the Federal Competition and Consumer Protection Commission.`,
        ],
      },
      {
        heading: '5. Reporting a problem with a listing',
        paragraphs: [
          `To report an item you believe is illegal, unsafe, expired or counterfeit, email ${COMPANY.email} with the vendor and item name. We will review it and remove listings that break the law or our rules.`,
        ],
      },
      {
        heading: '6. Photo credits',
        paragraphs: [
          'The photos on our homepage come from Wikimedia Commons and are used under the Creative Commons Attribution-ShareAlike 4.0 licence (CC BY-SA 4.0): Jollof rice and dodo by Skarfmacaronne; A well arranged medicine store by HarunaSylvester; Mushin Market in Lagos by Omoeko Media; Shoprite fruits section by Bukky658; Going home after purchase by Ei\'eke. We cropped and resized them.',
        ],
      },
      { heading: '7. Contact us', lines: contactLines },
    ],
  },
};

export const LEGAL_DOCUMENT_LIST = [
  { id: 'terms', title: 'Terms & Conditions' },
  { id: 'privacy', title: 'Privacy Policy' },
  { id: 'cookies', title: 'Cookies Policy' },
  { id: 'compliance', title: 'Compliance & Company Info' },
];
