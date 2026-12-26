export const site = {
  name: "Insignia Inventive Solutions",
  shortName: "Insignia",
  tagline: "IT Infrastructure & ELV Solutions",
  description:
    "Insignia Inventive Solutions designs, installs, and maintains IT infrastructure and ELV systems. CCTV, fire safety, access control, networking, and intelligent ATM monitoring.",
  url: "https://insigniaonline.in",
  phone: "+91 7511134447",
  phoneHref: "tel:+917511134447",
  whatsapp: "https://wa.me/917511134447?text=Hello%20Insignia%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.",
  email: "sales@insigniaonline.in",
  emailHref: "mailto:sales@insigniaonline.in",
  founded: 2016,
  hours: "Mon–Sat, 9:00 AM – 6:00 PM",
  address: {
    corporate: {
      label: "Corporate Office",
      line1: "Door No. 24/276, Alfas Complex",
      line2: "Near CUSAT, Cochin University Road",
      line3: "Kalamassery, Ernakulam, Kerala 682022",
      mapUrl: "https://www.google.com/maps?q=Door+No.+24%2F276,+Alfas+Complex,+Near+CUSAT,+Cochin+University+Road,+Kalamassery,+Ernakulam,+Kerala+682022&output=embed",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Door+No.+24%2F276,+Alfas+Complex,+Near+CUSAT,+Cochin+University+Road,+Kalamassery,+Ernakulam,+Kerala+682022",
    },
    branch: {
      label: "Branch Office",
      line1: "Valapad, Thrissur",
      line2: "Kerala",
      mapUrl: "https://www.google.com/maps?q=Valapad+Thrissur+Kerala&output=embed",
      directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Valapad+Thrissur+Kerala",
    },
  },
  regions: ["Kerala", "Karnataka", "Tamil Nadu"],
  socials: {
    linkedin: "https://www.linkedin.com/company/insignia-inventive-solutions",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/partners", label: "Partners" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/contact", label: "Contact" },
];

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  short: string;
  description: string;
  icon: string;
  features: string[];
  sectors: string[];
  brands: string[];
  faqs: ServiceFaq[];
  relatedCaseStudy: string;
  cta: { title: string; description: string; label: string };
};

export const services: Service[] = [
  {
    slug: "cctv",
    title: "CCTV & Surveillance",
    h1: "CCTV and surveillance systems in Kerala",
    metaTitle: "CCTV Installation in Kerala | Insignia",
    metaDescription:
      "IP and analog CCTV with remote viewing, 30–45 day recording, analytics and AMC for banks, hospitals and businesses in Kerala, Karnataka and Tamil Nadu.",
    summary:
      "We plan, install, and support IP and analog CCTV systems for banks, hospitals, campuses, and businesses. You get clear video, reliable storage, and secure remote viewing.",
    short: "Real-time visibility, smart analytics, and secure video evidence.",
    description:
      "We design and deploy IP and analog CCTV systems that give you clear visibility across your premises. Our solutions include remote monitoring, intelligent alerts, and storage that meets compliance needs.",
    icon: "camera",
    features: [
      "IP & analog CCTV systems",
      "Remote monitoring & health checks",
      "30–45 day storage compliance",
      "Intelligent alerts & reporting",
      "Smart video analytics",
    ],
    sectors: [
      "Banks & Financial Institutions",
      "Hospitals & Healthcare",
      "Educational Institutions",
      "Retail & Jewellery",
      "Industrial & Manufacturing",
      "Commercial Buildings",
    ],
    brands: ["Hikvision", "Dahua Technology", "CP Plus", "Prama", "Axis Communications", "Securico"],
    faqs: [
      {
        q: "How many days of recording will I get?",
        a: "Typically 30 to 45 days, depending on camera count, resolution, and your retention needs. We size storage to your requirement.",
      },
      {
        q: "Can I view cameras on my phone?",
        a: "Yes. We set up secure remote viewing on mobile and desktop, with user-level access control.",
      },
      {
        q: "Do the cameras work at night?",
        a: "Yes. We install IR and low-light cameras for clear night vision.",
      },
      {
        q: "How much does a CCTV installation cost?",
        a: "Cost depends on camera count, resolution, storage days, and site conditions. We provide a free site assessment and a clear quote before work starts.",
      },
      {
        q: "Do you provide warranty and AMC support?",
        a: "Yes. Products carry manufacturer warranty. We provide installation warranty and optional AMC for ongoing support.",
      },
    ],
    relatedCaseStudy: "campus-surveillance-access",
    cta: {
      title: "Plan your CCTV project",
      description: "Book a free site assessment. We will recommend camera points, storage, and a clear quote.",
      label: "Get a CCTV quote",
    },
  },
  {
    slug: "fire-safety",
    title: "Fire Detection & Suppression",
    h1: "Fire detection and suppression systems in Kerala",
    metaTitle: "Fire Detection & Suppression in Kerala | Insignia",
    metaDescription:
      "Smoke and heat detection, fire alarm panels, FM200 and gas suppression, water mist and evacuation systems for commercial buildings in Kerala.",
    summary:
      "We design and install complete fire safety systems, from detection and alarm panels to suppression and evacuation, built around your building and its risks.",
    short: "Early detection and rapid response to protect people and assets.",
    description:
      "We deliver complete fire safety systems, from detection to suppression. Our team designs solutions that meet site requirements and respond fast when it matters most.",
    icon: "flame",
    features: [
      "Smoke, heat & flame detectors",
      "Fire alarm control panels (FACP)",
      "FM200, inert gas & CO₂ suppression",
      "Water mist systems",
      "Emergency call & evacuation systems",
    ],
    sectors: [
      "Commercial Buildings",
      "Hospitals & Healthcare",
      "Industrial & Manufacturing",
      "Educational Institutions",
      "Government & Public Sector",
    ],
    brands: ["Honeywell Fire", "Morley IAS", "Ravel Fire"],
    faqs: [
      {
        q: "Which suppression systems do you install?",
        a: "We install FM200, inert gas, CO₂, and water mist suppression systems, selected by the risk and equipment in the protected area.",
      },
      {
        q: "Do you handle detector and alarm installation together?",
        a: "Yes. We supply and install detectors, fire alarm control panels, call points, and evacuation alerts as one system.",
      },
      {
        q: "Can the fire alarm connect to other building systems?",
        a: "Yes. We can link fire alarms with public address, access control, and building management systems where the site needs it.",
      },
      {
        q: "Do you provide testing and maintenance after installation?",
        a: "Yes. We test and hand over the system, then offer AMC plans for routine checks and maintenance.",
      },
      {
        q: "Which areas do you serve?",
        a: "We are based in Kochi and Thrissur and serve projects across Kerala, Karnataka, and Tamil Nadu.",
      },
    ],
    relatedCaseStudy: "commercial-fire-life-safety",
    cta: {
      title: "Plan your fire safety system",
      description: "Share your building details. We will review the site and propose detection, alarm, and suppression options.",
      label: "Request a fire safety survey",
    },
  },
  {
    slug: "access-control",
    title: "Access Control & Biometrics",
    h1: "Access control and biometric systems in Kerala",
    metaTitle: "Access Control & Biometrics in Kerala | Insignia",
    metaDescription:
      "Biometric, card and IP access control, door sensors and visitor management for banks, offices and critical rooms in Kerala, Karnataka and Tamil Nadu.",
    summary:
      "We install biometric, card, and IP access control so you decide who enters each door, room, and strong room, with a clear record of movement.",
    short: "Secure, controlled entry for people, rooms, and critical areas.",
    description:
      "We install access control systems that protect sensitive areas and track movement. From biometric entry to door sensors, we help you control who goes where.",
    icon: "fingerprint",
    features: [
      "Biometric & card access systems",
      "Door, safe & strong room sensors",
      "IP-based entry systems",
      "Visitor and identity management",
      "Integration with surveillance",
    ],
    sectors: [
      "Banks & Financial Institutions",
      "Corporate Offices & IT Parks",
      "Hospitals & Healthcare",
      "Educational Institutions",
      "Government & Public Sector",
    ],
    brands: ["eSSL Biometric", "Rosslare", "Smart-i", "iComply", "Optex"],
    faqs: [
      {
        q: "Which entry methods can you set up?",
        a: "We set up fingerprint and face biometrics, card and fob readers, PIN entry, and IP-based controllers depending on the area.",
      },
      {
        q: "Can access control link to CCTV?",
        a: "Yes. Entry events can be tied to camera footage so you can review who entered and when.",
      },
      {
        q: "Do you cover strong rooms and safes?",
        a: "Yes. We install door, safe, and strong room sensors with alerts for banks and other high-security sites.",
      },
      {
        q: "Can you manage access for multiple offices?",
        a: "Yes. User rights and door groups can be managed centrally for single sites or multiple offices.",
      },
      {
        q: "Do you support the system after installation?",
        a: "Yes. We hand over with user training and offer AMC and support for ongoing changes and repairs.",
      },
    ],
    relatedCaseStudy: "campus-surveillance-access",
    cta: {
      title: "Plan your access control setup",
      description: "Tell us which doors and areas you need to control. We will propose readers, controllers, and integration.",
      label: "Request an access control quote",
    },
  },
  {
    slug: "networking",
    title: "IT Infrastructure & Networking",
    h1: "IT infrastructure and networking solutions in Kerala",
    metaTitle: "IT Infrastructure & Networking in Kerala | Insignia",
    metaDescription:
      "Structured cabling, switching, routing, wireless networks, servers and data centre setup for offices, campuses and IT parks in Kerala, Karnataka and Tamil Nadu.",
    summary:
      "We build the network backbone your business runs on: structured cabling, switching, routing, wireless, servers, and data centre setup.",
    short: "Reliable networks and structured cabling built for performance.",
    description:
      "We build the network backbone your business runs on. Our team handles structured cabling, switching, routing, wireless networks, and data centre setup with clean execution.",
    icon: "network",
    features: [
      "Structured cabling (data & voice)",
      "Wired & wireless networks",
      "Switching & routing",
      "Servers & storage",
      "Data centre setup",
    ],
    sectors: [
      "Corporate Offices & IT Parks",
      "Educational Institutions",
      "Hospitals & Healthcare",
      "Government & Public Sector",
      "Industrial & Manufacturing",
    ],
    brands: ["Cisco", "R&M", "D-Link", "Ruckus Networks", "Sophos", "CommScope", "Belden"],
    faqs: [
      {
        q: "Do you handle both cabling and active network equipment?",
        a: "Yes. We deliver structured data and voice cabling, racks, switches, routers, wireless access points, firewalls, and servers as one project.",
      },
      {
        q: "Can you set up Wi-Fi for a full office or campus?",
        a: "Yes. We plan access point placement, run cabling, and configure secure wireless coverage for the site.",
      },
      {
        q: "Do you set up server rooms and data centres?",
        a: "Yes. We set up racks, power, cooling-ready layouts, servers, and storage with clean cable management.",
      },
      {
        q: "Will you document the network after handover?",
        a: "Yes. We document the layout, cabling, and key settings so your team and our support team can work from it.",
      },
      {
        q: "Can you upgrade an existing network?",
        a: "Yes. We audit the current setup and plan upgrades with minimal disruption to daily operations.",
      },
    ],
    relatedCaseStudy: "enterprise-network-infrastructure",
    cta: {
      title: "Plan your network project",
      description: "Share your floor plan and user count. We will design the cabling, network, and server setup you need.",
      label: "Request a network assessment",
    },
  },
  {
    slug: "atm-monitoring",
    title: "Intelligent ATM Monitoring",
    h1: "Intelligent ATM site monitoring in Kerala",
    metaTitle: "Intelligent ATM Monitoring in Kerala | Insignia",
    metaDescription:
      "Centralised monitoring for ATM sites: power, AC temperature, camera health, UPS status and alerts from one control panel for banks in Kerala.",
    summary:
      "We connect your ATM sites to one central panel so your team can track power, climate, cameras, and UPS health and act before a site goes down.",
    short: "Centralized monitoring and automation for ATM sites.",
    description:
      "We provide intelligent ATM monitoring solutions that reduce downtime and improve site security. Our systems track power, climate, cameras, and UPS health from a central panel.",
    icon: "landmark",
    features: [
      "Display board power management",
      "AC temperature automation",
      "Camera & storage health tracking",
      "UPS monitoring",
      "Centralized control panel",
    ],
    sectors: [
      "Banks & Financial Institutions",
      "ATM sites and branch networks",
      "Commercial Buildings",
      "Corporate Offices & IT Parks",
    ],
    brands: ["Hikvision", "Honeywell Building Solutions", "Emerson", "Rittal"],
    faqs: [
      {
        q: "What does an ATM monitoring system track?",
        a: "It tracks display board power, AC temperature, camera and storage health, and UPS status from one control panel.",
      },
      {
        q: "Can it alert us before a site goes down?",
        a: "Yes. The system raises alerts when equipment health or temperature moves outside the set range.",
      },
      {
        q: "Can you monitor sites in different towns?",
        a: "Yes. Multiple ATM sites can be connected to one central panel so your team sees all sites together.",
      },
      {
        q: "Can AC temperature be controlled automatically?",
        a: "Yes. We set rules so the AC runs in the right range and switches off when it is not needed.",
      },
      {
        q: "Do you support existing ATM sites?",
        a: "Yes. We assess each site, connect compatible equipment, and plan upgrades where needed.",
      },
    ],
    relatedCaseStudy: "bank-atm-monitoring-rollout",
    cta: {
      title: "Plan ATM site monitoring",
      description: "Tell us how many ATM sites you run. We will propose sensors, controls, and a central monitoring plan.",
      label: "Request an ATM monitoring demo",
    },
  },
  {
    slug: "intrusion-alarms",
    title: "Intrusion & Burglar Alarms",
    h1: "Intrusion and burglar alarm systems in Kerala",
    metaTitle: "Intrusion & Burglar Alarms in Kerala | Insignia",
    metaDescription:
      "Shutter, door and vibration sensors, panic buttons, sirens and remote alerts for banks, offices, warehouses and commercial sites across Kerala.",
    summary:
      "We install intrusion alarms that detect a break-in early and alert your team fast, with sensors matched to each opening and risk area.",
    short: "Proactive detection and instant alerts against unauthorized access.",
    description:
      "We deploy intrusion alarm systems that detect threats early and alert the right people fast. Our solutions fit banks, offices, warehouses, and commercial sites.",
    icon: "siren",
    features: [
      "Shutter & door sensors",
      "Vibration sensors",
      "Panic buttons & sirens",
      "Remote alert systems",
      "24/7 monitoring readiness",
    ],
    sectors: [
      "Banks & Financial Institutions",
      "Retail & Jewellery",
      "Industrial & Manufacturing",
      "Corporate Offices & IT Parks",
      "Commercial Buildings",
    ],
    brands: ["Texecom", "Optex", "eSSL Biometric", "Rosslare", "CP Plus"],
    faqs: [
      {
        q: "Which sensors can be part of the alarm system?",
        a: "We install shutter, door, motion, and vibration sensors, along with panic buttons and sirens, based on the risk at each area.",
      },
      {
        q: "Will I get alerts on my phone?",
        a: "Yes. Alarms can send alerts to selected phones and emails, and can connect to a central monitoring room.",
      },
      {
        q: "Can the system work during a power cut?",
        a: "Yes. We provide battery backup so the alarm stays active when main power fails.",
      },
      {
        q: "Can alarms be linked with CCTV?",
        a: "Yes. Alarm events can trigger camera recording or show the linked camera in the monitoring view.",
      },
      {
        q: "Do you maintain alarm systems after installation?",
        a: "Yes. We test the system during handover and offer AMC plans for periodic checks and repairs.",
      },
    ],
    relatedCaseStudy: "bank-atm-monitoring-rollout",
    cta: {
      title: "Plan your intrusion alarm system",
      description: "Tell us which openings and zones need protection. We will propose sensors, alerts, and monitoring options.",
      label: "Request an alarm survey",
    },
  },
  {
    slug: "communication",
    title: "Communication Systems",
    h1: "Communication systems for facilities in Kerala",
    metaTitle: "Communication Systems in Kerala | Insignia",
    metaDescription:
      "EPABX, IP-PBX, VoIP and public address systems for clear communication and emergency announcements in hospitals, campuses and buildings in Kerala.",
    summary:
      "We set up EPABX, IP-PBX, VoIP, and public address systems that keep teams connected and let you reach the whole building when it matters.",
    short: "Clear, reliable voice and public address systems for your facility.",
    description:
      "We set up communication systems that keep teams connected and facilities informed. From IP-PBX to PA systems, we deliver clear and dependable communication.",
    icon: "radio",
    features: [
      "EPABX & IP-PBX systems",
      "VoIP solutions",
      "Public address (PA) systems",
      "Facility-wide announcements",
      "Integration with BMS",
    ],
    sectors: [
      "Hospitals & Healthcare",
      "Educational Institutions",
      "Corporate Offices & IT Parks",
      "Commercial Buildings",
      "Industrial & Manufacturing",
    ],
    brands: ["Ahuja", "Bosch PA Systems", "Cisco", "D-Link", "Crestron"],
    faqs: [
      {
        q: "What is the difference between EPABX and IP-PBX?",
        a: "EPABX uses traditional telephone lines. IP-PBX runs calls over your data network and is easier to extend across floors or sites.",
      },
      {
        q: "Can PA announcements cover the full building?",
        a: "Yes. We plan speaker zones so announcements reach the right areas, including corridors, floors, and outdoor spaces.",
      },
      {
        q: "Can the PA system work with the fire alarm?",
        a: "Yes. We can link the PA system with the fire alarm for voice evacuation and emergency messages.",
      },
      {
        q: "Do you support VoIP for remote staff?",
        a: "Yes. VoIP handsets and softphones can connect remote and on-site teams to the same system.",
      },
      {
        q: "Do you provide training and support?",
        a: "Yes. We hand over with user training and offer AMC support for moves, additions, and repairs.",
      },
    ],
    relatedCaseStudy: "campus-surveillance-access",
    cta: {
      title: "Plan your communication system",
      description: "Tell us your floor layout and user count. We will propose EPABX, VoIP, and PA options.",
      label: "Request a communication system quote",
    },
  },
  {
    slug: "building-automation",
    title: "Building Management & Automation",
    h1: "Building management and automation in Kerala",
    metaTitle: "Building Management & Automation in Kerala | Insignia",
    metaDescription:
      "BMS integration, energy monitoring, centralised controls and automation workflows for efficient building operations across Kerala, Karnataka and Tamil Nadu.",
    summary:
      "We integrate your building systems into one platform so you can monitor energy, control equipment, and run the facility with less manual work.",
    short: "Integrated control for energy, safety, and building operations.",
    description:
      "We integrate building systems into one manageable platform. Our BMS solutions help you monitor energy, control equipment, and run facilities with better efficiency.",
    icon: "building",
    features: [
      "BMS integration",
      "Energy monitoring",
      "Centralized building controls",
      "Automation workflows",
      "Operational reporting",
    ],
    sectors: [
      "Commercial Buildings",
      "Corporate Offices & IT Parks",
      "Hospitals & Healthcare",
      "Industrial & Manufacturing",
      "Government & Public Sector",
    ],
    brands: ["Honeywell Building Solutions", "Crestron", "SIS Smart I", "Emerson", "Rittal", "Maser"],
    faqs: [
      {
        q: "Which building systems can you integrate?",
        a: "We integrate HVAC, lighting, energy meters, fire alarms, access control, and communication systems into one view.",
      },
      {
        q: "How does energy monitoring help my building?",
        a: "It shows where power is used and helps you find waste, so you can cut running costs over time.",
      },
      {
        q: "Can automation reduce manual checks?",
        a: "Yes. We set rules such as scheduled lighting, AC cut-off after hours, and alerts when equipment runs out of range.",
      },
      {
        q: "Can you upgrade an existing BMS?",
        a: "Yes. We review your current controllers and devices, then plan the upgrade with minimal disruption.",
      },
      {
        q: "Do you provide reports and ongoing support?",
        a: "Yes. We set up operational reports and offer AMC support for changes and maintenance.",
      },
    ],
    relatedCaseStudy: "commercial-fire-life-safety",
    cta: {
      title: "Plan your building automation",
      description: "Share your building size and systems. We will propose integration, controls, and reporting.",
      label: "Request a BMS assessment",
    },
  },
];

export const sectors = [
  {
    title: "Banks & Financial Institutions",
    description:
      "Secure branches and ATM sites with surveillance, access control, and intelligent monitoring.",
    icon: "landmark",
  },
  {
    title: "Hospitals & Healthcare",
    description:
      "Protect patients, staff, and critical areas with reliable safety and communication systems.",
    icon: "heart-pulse",
  },
  {
    title: "Educational Institutions",
    description:
      "Create safer campuses with CCTV, access control, PA systems, and network infrastructure.",
    icon: "graduation-cap",
  },
  {
    title: "Retail & Jewellery",
    description:
      "Reduce risk with high-visibility surveillance, intrusion alarms, and controlled access.",
    icon: "store",
  },
  {
    title: "Government & Public Sector",
    description:
      "Deploy compliant, scalable ELV and IT systems for mission-critical public facilities.",
    icon: "building-2",
  },
  {
    title: "Corporate Offices & IT Parks",
    description:
      "Build connected, secure workplaces with networking, BMS, and access governance.",
    icon: "briefcase",
  },
  {
    title: "Industrial & Manufacturing",
    description:
      "Monitor large sites and protect operations with rugged surveillance and fire safety systems.",
    icon: "factory",
  },
  {
    title: "Commercial Buildings",
    description:
      "Integrate fire, security, communication, and automation into one reliable facility system.",
    icon: "building",
  },
];

export type PartnerGroup = {
  category: string;
  description: string;
  partners: { name: string; note: string }[];
};

export const partnerGroups: PartnerGroup[] = [
  {
    category: "Surveillance & CCTV",
    description:
      "Trusted brands for IP cameras, NVR/DVR systems, and intelligent video analytics.",
    partners: [
      { name: "Hikvision", note: "IP CCTV and smart video analytics" },
      { name: "Dahua Technology", note: "AI-powered video surveillance" },
      { name: "CP Plus", note: "CCTV and video security systems" },
      { name: "Prama", note: "Video security solutions" },
      { name: "Axis Communications", note: "Network cameras and video intelligence" },
      { name: "Securico", note: "Electronic security and surveillance" },
    ],
  },
  {
    category: "Fire Detection & Life Safety",
    description:
      "Reliable fire alarm and life safety systems for commercial and institutional buildings.",
    partners: [
      { name: "Honeywell Fire", note: "Fire safety and building systems" },
      { name: "Morley IAS", note: "Fire alarm and life safety" },
      { name: "Ravel Fire", note: "Fire detection and alarm control" },
    ],
  },
  {
    category: "Access Control & Intrusion",
    description:
      "Biometric access, entry management, and intrusion detection technology.",
    partners: [
      { name: "eSSL Biometric", note: "Biometric access and attendance" },
      { name: "Rosslare", note: "Access control and security management" },
      { name: "Texecom", note: "Professional intruder alarm systems" },
      { name: "Smart-i", note: "Biometric and access management" },
      { name: "Optex", note: "Intrusion and perimeter sensors" },
      { name: "iComply", note: "Compliance and security management" },
    ],
  },
  {
    category: "Networking & IT Infrastructure",
    description:
      "Enterprise networking, connectivity, and cybersecurity products.",
    partners: [
      { name: "Cisco", note: "Enterprise networking and security" },
      { name: "R&M", note: "Structured cabling systems" },
      { name: "D-Link", note: "Networking and connectivity" },
      { name: "Ruckus Networks", note: "High-performance wireless" },
      { name: "Sophos", note: "Cybersecurity and endpoint protection" },
      { name: "Cyberoam", note: "Network security and UTM" },
    ],
  },
  {
    category: "Structured Cabling & Racks",
    description:
      "Cabling, fiber, racks, and physical infrastructure for dependable networks.",
    partners: [
      { name: "CommScope", note: "Fiber and copper cabling" },
      { name: "Belden", note: "Signal transmission and cabling" },
      { name: "ADC Krone", note: "Structured cabling and connectivity" },
      { name: "AMP NETCONNECT", note: "Structured cabling infrastructure" },
      { name: "Rittal", note: "Server racks and enclosures" },
      { name: "Netrack", note: "Racks and data centre infrastructure" },
    ],
  },
  {
    category: "Storage & Data Centre",
    description:
      "Servers, storage, and data centre hardware for business continuity.",
    partners: [
      { name: "Dell", note: "Enterprise servers and storage" },
      { name: "Lenovo", note: "Business computing and data centre" },
      { name: "NetApp", note: "Enterprise data storage" },
      { name: "IBM Storage", note: "Backup and hybrid data systems" },
      { name: "Western Digital", note: "Storage technology" },
      { name: "Emerson", note: "Power and critical infrastructure" },
    ],
  },
  {
    category: "Automation & Special Systems",
    description:
      "Building automation, PA systems, and integrated control technologies.",
    partners: [
      { name: "Honeywell Building Solutions", note: "BMS and smart building automation" },
      { name: "Bosch PA Systems", note: "Public address and voice evacuation" },
      { name: "Ahuja", note: "Public address systems" },
      { name: "Crestron", note: "Automation and AV control" },
      { name: "SIS Smart I", note: "Smart automation systems" },
      { name: "Maser", note: "Environmental protection systems" },
    ],
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  sector: string;
  location: string;
  summary: string;
  challenge: string;
  solution: string[];
  scale: string;
  result: string;
  outcomes: string[];
  servicesUsed: string[];
};

// Representative scenarios. Each one is illustrative and is labelled as such on
// the case studies page. Replace with real engagements once the owner provides
// verified project details.
export const caseStudies: CaseStudy[] = [
  {
    slug: "bank-atm-monitoring-rollout",
    title: "Intelligent ATM Site Monitoring",
    sector: "Banking & Finance",
    location: "Kerala",
    summary:
      "A centralized monitoring setup for ATM sites to track power, climate, surveillance health, and alerts from one control point.",
    challenge:
      "ATM sites need constant uptime and quick response. Manual checks make it hard to spot camera failures, UPS issues, or temperature problems in time.",
    solution: [
      "Deployed centralized ATM monitoring with device health tracking.",
      "Automated AC temperature control and display board power management.",
      "Connected camera and storage health checks with alerting.",
      "Added UPS monitoring for power continuity visibility.",
    ],
    scale: "Multi-site ATM network",
    result: "Faster issue detection across distributed ATM sites with fewer manual site checks.",
    outcomes: [
      "Faster issue detection across distributed sites",
      "Better visibility of critical ATM equipment",
      "Reduced manual site checks through remote monitoring",
    ],
    servicesUsed: ["Intelligent ATM Monitoring", "Surveillance & CCTV", "IT Infrastructure & Networking"],
  },
  {
    slug: "campus-surveillance-access",
    title: "Campus Security & Access Control",
    sector: "Education",
    location: "Kerala",
    summary:
      "A layered security deployment combining CCTV coverage, controlled entry, and public address communication for a campus environment.",
    challenge:
      "Educational campuses need safe entry points, clear visibility across common areas, and a simple way to communicate during emergencies.",
    solution: [
      "Designed CCTV coverage for entry points, corridors, and key areas.",
      "Installed biometric and card-based access at controlled zones.",
      "Integrated PA systems for campus-wide announcements.",
      "Set up structured network cabling for reliable system connectivity.",
    ],
    scale: "Single campus with multiple entry points",
    result: "Controlled entry, wider camera coverage, and campus-wide announcements from one connected setup.",
    outcomes: [
      "Improved visibility across campus areas",
      "Controlled access to sensitive zones",
      "Clear communication for daily and emergency use",
    ],
    servicesUsed: ["CCTV & Surveillance", "Access Control & Biometrics", "Communication Systems"],
  },
  {
    slug: "commercial-fire-life-safety",
    title: "Fire & Life Safety System Integration",
    sector: "Commercial Buildings",
    location: "Kerala",
    summary:
      "An integrated fire detection and evacuation solution designed for early warning and coordinated response.",
    challenge:
      "Commercial facilities need dependable fire detection, clear evacuation signals, and systems that work together under pressure.",
    solution: [
      "Installed smoke, heat, and flame detection across key zones.",
      "Configured fire alarm control panels and emergency call points.",
      "Integrated evacuation and public address alerts.",
      "Planned service access for routine testing and maintenance.",
    ],
    scale: "Single commercial building",
    result: "Early warning across protected zones with coordinated alarm and evacuation response.",
    outcomes: [
      "Early warning across protected zones",
      "Coordinated alarm and evacuation response",
      "A maintainable system with clear service access",
    ],
    servicesUsed: ["Fire Detection & Suppression", "Communication Systems", "Building Management & Automation"],
  },
  {
    slug: "enterprise-network-infrastructure",
    title: "Enterprise Network & Data Centre Setup",
    sector: "Corporate & IT",
    location: "Kerala",
    summary:
      "A structured network and data centre foundation built for stable connectivity, secure operations, and future growth.",
    challenge:
      "Growing teams need a network that stays stable, supports more devices, and keeps critical systems connected without constant fixes.",
    solution: [
      "Implemented structured data and voice cabling.",
      "Deployed switching, routing, and secure wireless coverage.",
      "Set up server and storage infrastructure for core systems.",
      "Documented the network layout for easier support and upgrades.",
    ],
    scale: "Single office and data centre",
    result: "A stable, documented network foundation with room to scale as the business grows.",
    outcomes: [
      "Stable connectivity for daily operations",
      "A clean, documented network foundation",
      "Room to scale as the business grows",
    ],
    servicesUsed: ["IT Infrastructure & Networking", "Structured Cabling", "Data Centre Setup"],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We study your site, risks, and operational needs before we propose a solution.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We engineer the right system architecture, products, and integration plan for your environment.",
  },
  {
    step: "03",
    title: "Deploy",
    description:
      "Our team installs, configures, and integrates systems with clean execution and minimal disruption.",
  },
  {
    step: "04",
    title: "Support",
    description:
      "We hand over, train your team, and provide AMC and technical support to keep systems running.",
  },
];

export const homeFaqs: ServiceFaq[] = [
  {
    q: "How much does a CCTV installation cost?",
    a: "Cost depends on camera count, resolution, storage days, and site conditions. We provide a free site assessment and a clear quote before work starts.",
  },
  {
    q: "How long does installation take?",
    a: "Small sites take 1 to 3 days. Larger projects are scheduled in phases, usually 1 to 4 weeks depending on scope.",
  },
  {
    q: "Which areas do you serve?",
    a: "We are based in Kochi and Thrissur. We serve projects across Kerala, Karnataka, and Tamil Nadu. Contact us to confirm your location.",
  },
  {
    q: "Do you provide warranty and AMC support?",
    a: "Yes. Products carry manufacturer warranty. We provide installation warranty and optional AMC for ongoing support.",
  },
  {
    q: "Which brands do you install?",
    a: "We install and support trusted brands such as Hikvision, Dahua, Axis, Honeywell, and Cisco, based on your budget and requirement.",
  },
];

/*
 * OWNER TODO: fill these with verified, real content.
 * The matching sections on the home page stay hidden while a list is empty.
 * Do not add placeholder names, quotes, or logos as if they were real.
 */
export type Certification = { name: string; issuer: string; year?: string };
export const certifications: Certification[] = [];

export type Testimonial = { quote: string; name: string; role: string; company: string };
export const testimonials: Testimonial[] = [];

export type ProjectPhoto = { src: string; alt: string; caption: string };
export const projectPhotos: ProjectPhoto[] = [];
