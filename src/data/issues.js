const NIC = 'https://informaticsweb.nic.in'

/**
 * Print-issue "web editions". Each issue lists the articles that appeared in
 * the print magazine, grouped by section, with bilingual (EN/HI) labels.
 * English bodies come from articlesDB by id; Hindi article bodies can be added
 * later (the TOC already supports Hindi titles via `titleHi`).
 */
export const issuesDB = {
  'april-2026': {
    slug: 'april-2026',
    title: { en: 'Informatics · April 2026', hi: 'इंफॉर्मेटिक्स · अप्रैल 2026' },
    dateLabel: { en: 'April 2026', hi: 'अप्रैल 2026' },
    theme: {
      en: 'Smart Governance & Digital Infrastructure',
      hi: 'स्मार्ट गवर्नेंस और डिजिटल अवसंरचना',
    },
    cover: '/images/print/assets/img/articles/cover/cover_april_2026.png',
    // Full-bleed hero illustration for the issue page. To use a clean illustration
    // (without the magazine masthead), drop it in /public/images/issues/ and point
    // `hero` at it; falls back to `cover` when unset.
    hero: '/images/issues/april-2026-hero.png',
    heroMobile: '/images/img.jpg',
    pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
    flipbook: 'https://informatics.nic.in/files/websites/april-2026/index.php',
    sections: [
      {
        title: { en: 'State and UTs', hi: 'राज्यों एवं केंद्र शासित प्रदेशों से' },
        articles: [
          { id: 'ncr-of-delhi', titleHi: 'दिल्ली एनसीटी: सेवाओं से स्मार्ट गवर्नेंस की ओर' },
          { id: 'keralam-april-2026', titleHi: 'केरल: प्रौद्योगिकी के माध्यम से शासन और नागरिक सेवाओं का रूपांतरण' },
        ],
      },
      {
        title: { en: 'District Informatics', hi: 'ज़िला सूचना विज्ञान' },
        articles: [
          { id: 'jhajjar-haryana', titleHi: 'झज्जर, हरियाणा: सशक्त शासन के लिए डिजिटल मार्ग' },
          { id: 'malerkotla-punjab', titleHi: 'मलेरकोटला, पंजाब: समयबद्ध डिजिटल शासन' },
        ],
      },
      {
        title: { en: 'E-Gov Products & Services', hi: 'ई-गवर्नेंस उत्पाद एवं सेवाएँ' },
        articles: [
          { id: 'edetection-transport', titleHi: 'ईडिटेक्शन: बुद्धिमान डिजिटल प्रवर्तन के माध्यम से सड़क सुरक्षा को सुदृढ़ करना' },
          { id: 'hgvms-himachal', titleHi: 'एचजीवीएमएस: डिजिटल माध्यम से होम गार्ड स्वयंसेवक प्रबंधन का रूपांतरण' },
          { id: 'sewa-setu-grievance', titleHi: 'सेवा सेतु शिकायत प्रबंधन ढांचा: एक n8n-संचालित बुद्धिमान एआई समाधान' },
          { id: 'mission-bhagiratha', titleHi: 'मिशन भगीरथ: तेलंगाना का एकीकृत डिजिटल जल नेटवर्क' },
        ],
      },
      {
        title: { en: 'Technology Update', hi: 'प्रौद्योगिकी अपडेट' },
        articles: [
          { id: 'idc-trivandrum-devops', titleHi: 'आईडीसी त्रिवेंद्रम मॉडल: सरकारी अवसंरचना के लिए सुरक्षित DevOps लैब का निर्माण' },
          { id: 'deterministic-verification-android', titleHi: 'एंड्रॉइड के लिए नियतात्मक सत्यापन: सुरक्षित ऐप प्रमाणीकरण हेतु एक व्यावहारिक बहु-चरणीय तकनीक' },
          { id: 'siem-cybersecurity-operations', titleHi: 'आधुनिक साइबर सुरक्षा संचालन में SIEM: सरकारी डिजिटल तंत्र में खतरा पहचान एवं सुदृढ़ता' },
        ],
      },
    ],
  },

  'january-2026': {
    slug: 'january-2026',
    title: { en: 'Informatics · January 2026', hi: 'इंफॉर्मेटिक्स · जनवरी 2026' },
    dateLabel: { en: 'January 2026', hi: 'जनवरी 2026' },
    theme: {
      en: 'Citizen-Centric Digital Public Services',
      hi: 'नागरिक-केंद्रित डिजिटल सार्वजनिक सेवाएँ',
    },
    cover: '/images/sites/default/files/styles/print_issues_slide/public/jan26_eng_234.png',
    hero: '/images/sites/default/files/styles/print_issues_slide/public/jan26_eng_234.png',
    pdf: `${NIC}/sites/default/files/informatics_jan_26.pdf`,
    flipbook: `${NIC}/index.php/print-issues/january-2026`,
    sections: [
      {
        title: { en: 'E-Gov Products & Services', hi: 'ई-गवर्नेंस उत्पाद एवं सेवाएँ' },
        articles: [
          { title: 'PM Gati Shakti: National Master Plan for Multimodal Connectivity', category: 'E-GOV PRODUCTS' },
          { title: 'DigiLocker Crosses 35 Crore Users Milestone', category: 'APPSCAPE' },
          { title: 'eOffice Adoption Across Central Ministries', category: 'E-GOV PRODUCTS' },
        ],
      },
      {
        title: { en: 'In Focus', hi: 'विशेष आलेख' },
        articles: [
          { title: 'Ayushman Bharat Digital Mission: Scaling Health Records', category: 'IN FOCUS' },
          { title: 'National AI Portal: Powering Governance Analytics', category: 'TECHNOLOGY' },
          { title: 'Coastal Security Network Modernisation', category: 'IN FOCUS' },
        ],
      },
    ],
  },

  'october-2025': {
    slug: 'october-2025',
    title: { en: 'Informatics · October 2025', hi: 'इंफॉर्मेटिक्स · अक्टूबर 2025' },
    dateLabel: { en: 'October 2025', hi: 'अक्टूबर 2025' },
    theme: {
      en: 'Data, AI & Emerging Technologies',
      hi: 'डेटा, एआई और उभरती प्रौद्योगिकियाँ',
    },
    cover: '/images/sites/default/files/styles/print_issues_slide/public/Oct_25_coverpage.jpg',
    hero: '/images/sites/default/files/styles/print_issues_slide/public/Oct_25_coverpage.jpg',
    pdf: NIC,
    flipbook: `${NIC}/index.php/print-issues/october-2025`,
    sections: [
      {
        title: { en: 'Technology Update', hi: 'प्रौद्योगिकी अपडेट' },
        articles: [
          { title: 'India Datasets Platform: Unlocking Open Government Data', category: 'TECHNOLOGY' },
          { title: 'Blockchain for Land Records Modernisation', category: 'TECHNOLOGY' },
          { title: 'NIC Cloud (MeghRaj): Expansion & Resilience', category: 'TECHNOLOGY' },
          { title: 'Vernacular AI: Bhashini in Citizen Services', category: 'TECHNOLOGY' },
        ],
      },
      {
        title: { en: 'In Focus', hi: 'विशेष आलेख' },
        articles: [
          { title: 'GIS-Enabled Disaster Management in Coastal States', category: 'IN FOCUS' },
          { title: 'Cyber Surakshit Bharat: Securing State Networks', category: 'IN FOCUS' },
        ],
      },
    ],
  },

  'july-2025': {
    slug: 'july-2025',
    title: { en: 'Informatics · July 2025', hi: 'इंफॉर्मेटिक्स · जुलाई 2025' },
    dateLabel: { en: 'July 2025', hi: 'जुलाई 2025' },
    theme: {
      en: 'Digital Inclusion & Rural Governance',
      hi: 'डिजिटल समावेशन और ग्रामीण शासन',
    },
    cover: '/images/sites/default/files/styles/print_issues_slide/public/july_25.jpg',
    hero: '/images/sites/default/files/styles/print_issues_slide/public/july_25.jpg',
    pdf: NIC,
    flipbook: `${NIC}/index.php/print-issues/july-2025`,
    sections: [
      {
        title: { en: 'State and UTs', hi: 'राज्यों एवं केंद्र शासित प्रदेशों से' },
        articles: [
          { title: 'eGramSwaraj: Strengthening Panchayat-Level Governance', category: 'STATE' },
          { title: 'PM-KISAN: Direct Benefit Transfer at Scale', category: 'STATE' },
          { title: 'Smart Village Pilot Programmes', category: 'STATE' },
        ],
      },
      {
        title: { en: 'E-Gov Products & Services', hi: 'ई-गवर्नेंस उत्पाद एवं सेवाएँ' },
        articles: [
          { title: 'Common Service Centres: Last-Mile Digital Access', category: 'E-GOV PRODUCTS' },
          { title: 'Agri-Stack: Building the Farmer Registry', category: 'E-GOV PRODUCTS' },
          { title: 'Tele-Medicine Reaching Remote Districts', category: 'E-GOV PRODUCTS' },
        ],
      },
    ],
  },
}

/** Issue slugs in display order (newest first). */
export const issueSlugs = Object.keys(issuesDB)

export function getIssue(slug) {
  return issuesDB[slug] || null
}

/** Newer/older neighbours for the issue-to-issue slider (null at the ends). */
export function getAdjacentIssues(slug) {
  const i = issueSlugs.indexOf(slug)
  if (i === -1) return { newer: null, older: null }
  return {
    newer: i > 0 ? issuesDB[issueSlugs[i - 1]] : null,
    older: i < issueSlugs.length - 1 ? issuesDB[issueSlugs[i + 1]] : null,
  }
}
