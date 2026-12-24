const BASE = 'https://informatics.nic.in/print/assets/img/articles'

export const authorsDB = {
  'nittal-srinivas': {
    name: 'Nittal Srinivas',
    designation: 'Deputy Director General & State Informatics Officer',
    organization: 'National Informatics Centre, Delhi',
    email: 'nittal.srinivas@nic.in',
    location: 'New Delhi, India',
    photo: `${BASE}/state/delhi/nittal-srinivas.png`,
    bio: 'Nittal Srinivas serves as the Deputy Director General and State Informatics Officer at NIC Delhi, leading digital transformation initiatives across the National Capital Territory. With deep expertise in e-governance architecture, citizen service delivery, and integrated digital platforms, he has spearheaded over 453 digital services across 41 departments in Delhi. His work spans financial systems, justice delivery, healthcare digitization, and legislative modernization through platforms like eDistrict, NeVA, and NextGen eHospital.',
    expertise: ['e-Governance', 'Digital Infrastructure', 'Smart Governance', 'Citizen Services'],
    articles: ['ncr-of-delhi'],
    printFeatures: [
      { issue: 'April 2026', title: 'NCT of Delhi: From Services to Smart Governance' }
    ],
  },

  'dr-suchitra-pyarelal': {
    name: 'Dr. Suchitra Pyarelal',
    designation: 'Deputy Director General & State Informatics Officer',
    organization: 'National Informatics Centre, Kerala',
    email: 'suchitra@nic.in',
    location: 'Thiruvananthapuram, Kerala',
    photo: `${BASE}/state/kerala/dr-suchitra-pyarelal.png`,
    bio: 'Dr. Suchitra Pyarelal is the Deputy Director General and State Informatics Officer of NIC Kerala, where she has led digital governance initiatives for over a decade. Her work encompasses IFMS, SPARK, ReLIS, K-SWIFT, and election management platforms that have transformed governance across the state. She has played a key role in building Kerala\'s integrated digital ecosystem connecting agriculture, health, finance, and public administration.',
    expertise: ['Digital Governance', 'Financial Systems', 'e-Governance', 'Land Records'],
    articles: ['keralam-april-2026'],
    printFeatures: [
      { issue: 'April 2026', title: 'Keralam: Transforming Governance and Citizen Services Through Technology' }
    ],
  },

  'amit-bansal': {
    name: 'Amit Bansal',
    designation: 'Scientist-D & District Informatics Officer',
    organization: 'National Informatics Centre, Jhajjar',
    email: 'amit.bansal78@nic.in',
    location: 'Jhajjar, Haryana',
    photo: `${BASE}/district/jhajjar/amit-bansal.png`,
    bio: 'Amit Bansal serves as Scientist-D and District Informatics Officer at NIC Jhajjar, Haryana. He has been instrumental in developing innovative election management systems, including the Election Queue Management System and Election Duty Management Software (EDMS). His work on citizen service platforms has helped Jhajjar maintain a SARAL portal score above 9.2, consistently among the top districts in Haryana.',
    expertise: ['Election Technology', 'District Informatics', 'Citizen Services', 'e-Office'],
    articles: ['jhajjar-haryana'],
    printFeatures: [
      { issue: 'April 2026', title: 'Jhajjar, Haryana: Digital Pathways for Empowered Governance' }
    ],
  },

  'kusum-lata': {
    name: 'Kusum Lata',
    designation: 'Scientific/Technical Assistant-A',
    organization: 'National Informatics Centre, Jhajjar',
    email: 'kusum.lata95@nic.in',
    location: 'Jhajjar, Haryana',
    photo: `${BASE}/district/jhajjar/kusum-lata.png`,
    bio: 'Kusum Lata is a Scientific/Technical Assistant at NIC Jhajjar, contributing to digital governance initiatives across the district. She has supported the implementation of election management systems, MedLEaPR, Web-HALRIS, and citizen service platforms. Her technical contributions have helped digitize land records, grievance management, and healthcare documentation workflows.',
    expertise: ['District Informatics', 'MedLEaPR', 'Land Records', 'Citizen Services'],
    articles: ['jhajjar-haryana'],
    printFeatures: [
      { issue: 'April 2026', title: 'Jhajjar, Haryana: Digital Pathways for Empowered Governance' }
    ],
  },

  'shine-kamal': {
    name: 'Shine Kamal',
    designation: 'Scientist-B & District Informatics Officer',
    organization: 'National Informatics Centre, Malerkotla',
    email: 'shine.kamal@nic.in',
    location: 'Malerkotla, Punjab',
    photo: null,
    bio: 'Shine Kamal is the Scientist-B and District Informatics Officer at NIC Malerkotla, Punjab. He conceptualized and developed SamaySetu — a flagship time-bound governance monitoring platform that automates administrative communication tracking, meeting scheduling, and deadline management. His work has significantly improved transparency and inter-departmental coordination in Punjab\'s 23rd district.',
    expertise: ['District Informatics', 'Workflow Automation', 'SamaySetu', 'Digital Administration'],
    articles: ['malerkotla-punjab'],
    printFeatures: [
      { issue: 'April 2026', title: 'Malerkotla, Punjab: Driving Time-Bound Digital Governance' }
    ],
  },

  'prasant-kumar-nayak': {
    name: 'Prasant Kumar Nayak',
    designation: 'Senior Technical Director',
    organization: 'National Informatics Centre',
    email: 'pk.nayak@nic.in',
    location: 'Bhubaneswar, Odisha',
    photo: `${BASE}/egov/edetection/prasant-kumar-nayak.png`,
    bio: 'Prasant Kumar Nayak is a Senior Technical Director at NIC with expertise in transport enforcement technology and automated compliance systems. He led the design and development of eDetection — an intelligent digital enforcement platform that cross-references toll transaction data with national transport databases to detect motor vehicle violations. The platform has been deployed across Odisha, Chhattisgarh, Bihar, and Rajasthan, generating over 2.8 million eChallans cumulatively.',
    expertise: ['Transport Technology', 'Digital Enforcement', 'eChallan', 'Road Safety'],
    articles: ['edetection-transport'],
    printFeatures: [
      { issue: 'April 2026', title: 'eDetection: Strengthening Road Safety Through Intelligent Digital Enforcement' }
    ],
  },

  'sanjay-kumar': {
    name: 'Sanjay Kumar',
    designation: 'Senior Technical Director',
    organization: 'National Informatics Centre, Himachal Pradesh',
    email: 'sanjay.kumar@nic.in',
    location: 'Shimla, Himachal Pradesh',
    photo: `${BASE}/egov/hgvms/sanjay-kumar.png`,
    bio: 'Sanjay Kumar is a Senior Technical Director at NIC Himachal Pradesh, specializing in government workforce management systems and e-governance platforms. He co-led the development of HGVMS — the Home Guards Volunteers Management System — which was formally launched by Chief Minister Sukhvinder Singh Sukhu in March 2026. The system digitizes end-to-end Home Guards administration including enrollment, duty deployment, attendance, and honorarium processing.',
    expertise: ['Workforce Management', 'e-Governance', 'Microservices', 'Digital Administration'],
    articles: ['hgvms-himachal'],
    printFeatures: [
      { issue: 'April 2026', title: 'HGVMS: Transforming Home Guards Volunteers Management Through Digital' }
    ],
  },

  'mangal-singh': {
    name: 'Mangal Singh',
    designation: 'Scientist-D',
    organization: 'National Informatics Centre, Himachal Pradesh',
    email: 'mangal.singh@nic.in',
    location: 'Shimla, Himachal Pradesh',
    photo: `${BASE}/egov/hgvms/mangal-singh.png`,
    bio: 'Mangal Singh is a Scientist-D at NIC Himachal Pradesh who contributed to the development of the Home Guards Volunteers Management System (HGVMS). His work focuses on government workflow automation and digital administration platforms. He has been involved in building scalable backend systems using microservices architecture for state-level governance applications.',
    expertise: ['e-Governance', 'Workflow Automation', 'Microservices', 'Digital Administration'],
    articles: ['hgvms-himachal'],
    printFeatures: [
      { issue: 'April 2026', title: 'HGVMS: Transforming Home Guards Volunteers Management Through Digital' }
    ],
  },

  'vinod-kumar-garg': {
    name: 'Vinod Kumar Garg',
    designation: 'Senior Technical Director',
    organization: 'National Informatics Centre, Himachal Pradesh',
    email: 'vinod.garg@nic.in',
    location: 'Shimla, Himachal Pradesh',
    photo: `${BASE}/egov/hgvms/vinod-kumar-garg.png`,
    bio: 'Vinod Kumar Garg is a Senior Technical Director at NIC Himachal Pradesh with deep expertise in enterprise application development and digital governance systems. He co-developed the Home Guards Volunteers Management System (HGVMS) and has contributed to multiple state-level e-governance platforms across Himachal Pradesh. His technical work focuses on microservices architecture, REST APIs, and containerized deployment for government applications.',
    expertise: ['Enterprise Applications', 'Microservices', 'e-Governance', 'API Development'],
    articles: ['hgvms-himachal'],
    printFeatures: [
      { issue: 'April 2026', title: 'HGVMS: Transforming Home Guards Volunteers Management Through Digital' }
    ],
  },

  'pranjal-bezbaruah': {
    name: 'Pranjal Bezbaruah',
    designation: 'Deputy Director General & State Informatics Officer',
    organization: 'National Informatics Centre, Assam',
    email: 'pranjal@nic.in',
    location: 'Guwahati, Assam',
    photo: `${BASE}/egov/sewa-setu-grievance/pranjal-bezbaruah.png`,
    bio: 'Pranjal Bezbaruah serves as the Deputy Director General and State Informatics Officer of NIC Assam. He led the conceptualization and implementation of the Sewa Setu AI Grievance Management Framework — an n8n-powered intelligent system using a fine-tuned RoBERTa model for automated grievance classification and routing. The system processes over 10,000 daily applications with 90%+ triage accuracy, dramatically reducing resolution time.',
    expertise: ['AI Applications', 'Grievance Management', 'e-Governance', 'Workflow Automation'],
    articles: ['sewa-setu-grievance'],
    printFeatures: [
      { issue: 'April 2026', title: 'Sewa Setu Grievance Management Framework: An n8n-powered Intelligent AI Solution' }
    ],
  },

  'rahul-deka': {
    name: 'Rahul Deka',
    designation: 'Scientist-D',
    organization: 'National Informatics Centre, Assam',
    email: 'rahul.deka@nic.in',
    location: 'Guwahati, Assam',
    photo: `${BASE}/egov/sewa-setu-grievance/rahul-deka.png`,
    bio: 'Rahul Deka is a Scientist-D at NIC Assam specializing in AI-powered governance solutions and workflow automation. He co-developed the Sewa Setu AI Grievance Management Framework, implementing the RoBERTa-based NLP model and the n8n orchestration layer that powers intelligent grievance routing. His technical expertise spans machine learning, natural language processing, and API integration for government platforms.',
    expertise: ['Machine Learning', 'NLP', 'n8n Automation', 'AI Governance'],
    articles: ['sewa-setu-grievance'],
    printFeatures: [
      { issue: 'April 2026', title: 'Sewa Setu Grievance Management Framework: An n8n-powered Intelligent AI Solution' }
    ],
  },

  'guntuku-prasad': {
    name: 'Guntuku Prasad',
    designation: 'Deputy Director General & State Informatics Officer',
    organization: 'National Informatics Centre, Telangana',
    email: 'guntuku@nic.in',
    location: 'Hyderabad, Telangana',
    photo: `${BASE}/egov/mission-bhagiratha/guntuku-prasad.png`,
    bio: 'Guntuku Prasad serves as the Deputy Director General and State Informatics Officer at NIC Telangana. He led the development of the Mission Bhagiratha WebGIS-based Water Infrastructure Monitoring System — a comprehensive geospatial platform that tracks 1.35 lakh km of pipelines across 32 districts serving 10 million citizens. The system integrates with PM Gati Shakti and provides real-time supply monitoring dashboards for Telangana\'s drinking water network.',
    expertise: ['WebGIS', 'Water Infrastructure', 'e-Governance', 'Geospatial Systems'],
    articles: ['mission-bhagiratha'],
    printFeatures: [
      { issue: 'April 2026', title: "Mission Bhagiratha: Telangana's Integrated Digital Water Network" }
    ],
  },

  'jayashree-suresh': {
    name: 'Jayashree Suresh',
    designation: 'Senior Technical Director',
    organization: 'NIC Centre of Excellence on Microservices (CEM), Kochi',
    email: 'jayashree@nic.in',
    location: 'Kochi, Kerala',
    photo: `${BASE}/technology-update/idc-trivandrum-model/jayashree-suresh.png`,
    bio: 'Jayashree Suresh is a Senior Technical Director at NIC Centre of Excellence on Microservices (CEM) in Kochi. She established and leads the IDC Trivandrum DevOps Lab — a sovereign, hands-on platform demonstrating modern application lifecycle management within government infrastructure boundaries. The lab integrates Git, Jenkins, SonarQube, Docker, Kubernetes, Helm, Keycloak, Apache APISIX, Rancher, and the ELK Stack into a unified, replicable DevOps pipeline.',
    expertise: ['DevOps', 'Kubernetes', 'Microservices', 'Government Cloud', 'CI/CD'],
    articles: ['idc-trivandrum-devops'],
    printFeatures: [
      { issue: 'April 2026', title: 'IDC Trivandrum Model: Building a Secure DevOps Lab for Government Infrastructure' }
    ],
  },

  'dr-ambati-bubli-sagar': {
    name: 'Dr. Ambati Bubli Sagar',
    designation: 'Scientist-B',
    organization: 'National Informatics Centre',
    email: 'ambati@nic.in',
    location: 'New Delhi, India',
    photo: `${BASE}/technology-update/deterministic-verification/dr-ambati-bubli-sagar.png`,
    bio: 'Dr. Ambati Bubli Sagar is a Scientist-B at NIC with research expertise in mobile application security, cryptographic verification, and Android platform security. He developed the Deterministic Verification technique — a practical multi-step approach for authenticating government Android applications against client-side tampering, automation attacks, and APK cloning without complex key management infrastructure.',
    expertise: ['Android Security', 'Cryptography', 'Mobile Applications', 'Cybersecurity'],
    articles: ['deterministic-verification-android'],
    printFeatures: [
      { issue: 'April 2026', title: 'Deterministic Verification for Android: A Practical Multi-Step Technique' }
    ],
  },

  's-v-ch-subba-rao': {
    name: 'S. V. Ch. Subba Rao',
    designation: 'Deputy Director General & SIO',
    organization: 'National Informatics Centre',
    email: 'subba.rao@nic.in',
    location: 'New Delhi, India',
    photo: `${BASE}/technology-update/siem-in-modern-cybersecurity-operations/s.v.ch.subba-rao.png`,
    bio: 'S. V. Ch. Subba Rao is a Deputy Director General and SIO at NIC with deep expertise in government cybersecurity architecture and SIEM implementation. He co-authored a comprehensive guide on Security Information and Event Management (SIEM) for government digital ecosystems, covering threat detection, AI-powered analytics, User and Entity Behavior Analytics (UEBA), and compliance reporting frameworks for public sector environments.',
    expertise: ['Cybersecurity', 'SIEM', 'Threat Detection', 'Government Security'],
    articles: ['siem-cybersecurity-operations'],
    printFeatures: [
      { issue: 'April 2026', title: 'SIEM in Modern Cybersecurity Operations' }
    ],
  },

  'erina-kiran-kumar': {
    name: 'Erina Kiran Kumar',
    designation: 'Technical Director',
    organization: 'National Informatics Centre',
    email: 'erina@nic.in',
    location: 'New Delhi, India',
    photo: `${BASE}/technology-update/siem-in-modern-cybersecurity-operations/erina-kiran-kumar.png`,
    bio: 'Erina Kiran Kumar is a Technical Director at NIC specializing in cybersecurity operations and security architecture for government infrastructure. She co-authored the guide on SIEM in Modern Cybersecurity Operations, with specific focus on AI and machine learning integration for adaptive threat detection, SOAR automation, and implementation best practices for government departments handling sensitive citizen data.',
    expertise: ['Cybersecurity', 'SIEM', 'AI Security', 'Government Infrastructure'],
    articles: ['siem-cybersecurity-operations'],
    printFeatures: [
      { issue: 'April 2026', title: 'SIEM in Modern Cybersecurity Operations' }
    ],
  },
}

export function getAuthorSlug(name) {
  return name
    .toLowerCase()
    .replace(/^dr\.\s+/i, 'dr-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getAuthorByName(name) {
  const slug = getAuthorSlug(name)
  return authorsDB[slug] || null
}
