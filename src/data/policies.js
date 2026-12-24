/*
 * Website policies required by GIGW 3.0 (Guidelines for Indian Government Websites).
 *
 * DRAFT TEXT — to be reviewed and approved by the Web Information Manager (WIM)
 * and the NIC content/legal owner before launch. Update `lastReviewed` whenever
 * a policy changes.
 *
 * Each body is a list of blocks: strings are paragraphs, { h } is a sub-heading,
 * { list: [...] } is a bulleted list.
 */

export const POLICY_CONTACT = {
  organisation: 'Informatics Division, National Informatics Centre (NIC)',
  ministry: 'Ministry of Electronics & Information Technology, Government of India',
  address: 'A-Block, CGO Complex, Lodhi Road, New Delhi – 110003',
  // Official editorial mailbox — fill in once confirmed. Hidden while empty.
  email: '',
}

export const POLICIES = {
  'privacy-policy': {
    title: 'Privacy Policy',
    lastReviewed: '2026-12-22',
    intro: 'Informatics Online does not automatically capture any personal information from you, such as your name, phone number or e-mail address, that would allow us to identify you individually.',
    body: [
      { h: 'Information we collect' },
      'If you choose to send us a message through the "Write for Us" form, we ask for your name and e-mail address so that we can reply. This information is used only to respond to your message and is not shared with any third party, sold, or used for marketing.',
      'We do not use cookies to identify you. The site stores a few preferences — language, theme, text size and contrast — in your browser\'s local storage so the site remembers your choices. These never leave your device and you can clear them at any time from your browser settings.',
      { h: 'Server logs' },
      'Like most websites, our hosting servers automatically record technical details of each visit — IP address, browser type, date and time, and pages visited. These logs are used only for security monitoring and to improve the service, and are not linked to individuals except where required by law enforcement under a warrant.',
      { h: 'External links' },
      'Articles and share buttons may link to other websites, including social media platforms. When you follow those links you are subject to the privacy policies of those sites, which we do not control.',
      { h: 'Digital Personal Data Protection Act, 2023' },
      'Any personal data you provide is processed in accordance with the Digital Personal Data Protection Act, 2023. You may ask us to access, correct or delete personal data you have shared by contacting us through the Contact & Feedback page.',
      { h: 'Security' },
      'This site is served only over an encrypted (HTTPS) connection, and we apply standard security controls to protect against unauthorised access, alteration or disclosure.',
    ],
  },

  'terms-and-conditions': {
    title: 'Terms & Conditions',
    lastReviewed: '2026-12-22',
    intro: 'This website is designed, developed and maintained by the National Informatics Centre (NIC), Ministry of Electronics & Information Technology, Government of India.',
    body: [
      'Though all efforts have been made to ensure the accuracy and currency of the content on this website, it should not be construed as a statement of law or used for any legal purposes. In case of any ambiguity or doubt, users are advised to verify with the department or source concerned and obtain appropriate professional advice.',
      'Under no circumstances will NIC be liable for any expense, loss or damage — including, without limitation, indirect or consequential loss or damage — or any expense, loss or damage whatsoever arising from the use, or loss of use, of data, arising out of or in connection with the use of this website.',
      'Articles reflect the views of their authors and do not necessarily represent the official policy of NIC or the Government of India.',
      'Links to other websites are provided for public convenience. NIC is not responsible for the contents or reliability of linked websites and does not necessarily endorse the views expressed in them. We cannot guarantee that these links will work all the time.',
      'These terms and conditions shall be governed by and construed in accordance with Indian law. Any dispute arising under them shall be subject to the exclusive jurisdiction of the courts of India.',
    ],
  },

  'copyright-policy': {
    title: 'Copyright Policy',
    lastReviewed: '2026-12-22',
    intro: 'Material featured on this website may be reproduced free of charge after taking proper permission by sending a request through the Contact & Feedback page.',
    body: [
      'The material must be reproduced accurately and must not be used in a derogatory manner or in a misleading context. Wherever the material is published or issued to others, the source must be prominently acknowledged as "Informatics Online, National Informatics Centre".',
      'Permission to reproduce this material does not extend to any material identified as being the copyright of a third party, including photographs and figures credited to other organisations. Authorisation to reproduce such material must be obtained from the departments or copyright holders concerned.',
      'Article text remains the work of its credited authors and is published with their consent.',
    ],
  },

  'hyperlinking-policy': {
    title: 'Hyperlinking Policy',
    lastReviewed: '2026-12-22',
    intro: 'At many places on this website you will find links to other websites and portals. These links have been placed for your convenience.',
    body: [
      { h: 'Links to external websites' },
      'NIC is not responsible for the contents and reliability of linked websites and does not necessarily endorse the views expressed in them. The mere presence of a link or its listing on this website should not be assumed to be an endorsement of any kind. We cannot guarantee that these links will work all the time, and we have no control over the availability of linked pages.',
      { h: 'Links to Informatics Online from other websites' },
      'We do not object to you linking directly to the information hosted on this website, and no prior permission is required. However, we would like you to inform us about any links provided to this website so that you can be informed of any changes or updates.',
      'We do not permit our pages to be loaded into frames on your site. Pages of this website must load into a newly opened browser window of the user.',
    ],
  },

  'accessibility-statement': {
    title: 'Accessibility Statement',
    lastReviewed: '2026-12-22',
    intro: 'We are committed to ensuring that Informatics Online is accessible to all users, irrespective of device, technology or ability. We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA and the Guidelines for Indian Government Websites (GIGW) 3.0.',
    body: [
      { h: 'Accessibility features' },
      {
        list: [
          'A "Skip to main content" link at the top of every page for keyboard and screen-reader users.',
          'Consistent page structure with header, navigation, main content and footer landmarks.',
          'Text size controls and a high-contrast mode in the accessibility panel.',
          'Light and dark themes.',
          'Content in nine Indian languages: English, Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada and Malayalam.',
          'Full keyboard navigation with visible focus indicators.',
          'Text alternatives for meaningful images, and respect for the "reduce motion" system setting.',
        ],
      },
      { h: 'Known limitations' },
      'Some older magazine issues are available only as scanned PDFs or flipbooks, which may not be fully accessible to screen readers. Some figures in articles are screenshots of portals. We are working to provide accessible alternatives.',
      { h: 'Feedback' },
      'If you face any difficulty accessing content on this website, please let us know through the Contact & Feedback page, mentioning the page address and the problem you encountered. We aim to respond within 7 working days.',
    ],
  },
}

export const POLICY_SLUGS = Object.keys(POLICIES)
