export const site = {
  name: "Insignia Inventive Solutions",
  shortName: "Insignia",
  tagline: "IT Infrastructure & ELV Solutions",
  description:
    "Insignia Inventive Solutions designs, installs, and maintains IT infrastructure and ELV systems. CCTV, fire safety, access control, networking, and intelligent ATM monitoring.",
  url: "https://insigniaonline.in",
  phone: "+91 7511134447",
  phoneHref: "tel:+917511134447",
  whatsapp: "https://wa.me/917511134447?text=Hello%20Insignia%2C%20I%20would%20like%20to%20discuss%20an%20IT%20infrastructure%20or%20ELV%20project.",
  email: "sales@insigniaonline.in",
  emailHref: "mailto:sales@insigniaonline.in",
  founded: 2016,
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
      line2: "Kerala, India",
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

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "surveillance",
    title: "Surveillance & CCTV",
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
  },
  {
    slug: "fire-safety",
    title: "Fire Detection & Suppression",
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
  },
  {
    slug: "access-control",
    title: "Access Control & Biometrics",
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
  },
  {
    slug: "networking",
    title: "IT Infrastructure & Networking",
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
  },
  {
    slug: "atm-monitoring",
    title: "Intelligent ATM Monitoring",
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
  },
  {
    slug: "intrusion-alarms",
    title: "Intrusion & Burglar Alarms",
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
  },
  {
    slug: "communication",
    title: "Communication Systems",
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
  },
  {
    slug: "bms-automation",
    title: "Building Management & Automation",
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
  summary: string;
  challenge: string;
  solution: string[];
  outcomes: string[];
  servicesUsed: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "bank-atm-monitoring-rollout",
    title: "Intelligent ATM Site Monitoring",
    sector: "Banking & Finance",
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
    outcomes: [
      "Faster issue detection across distributed sites",
      "Better visibility of critical ATM equipment",
      "Reduced manual site checks through remote monitoring",
    ],
    servicesUsed: ["Intelligent ATM Monitoring", "Surveillance & CCTV", "IT Infrastructure"],
  },
  {
    slug: "campus-surveillance-access",
    title: "Campus Security & Access Control",
    sector: "Education",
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
    outcomes: [
      "Improved visibility across campus areas",
      "Controlled access to sensitive zones",
      "Clear communication for daily and emergency use",
    ],
    servicesUsed: ["Surveillance & CCTV", "Access Control", "Communication Systems"],
  },
  {
    slug: "commercial-fire-life-safety",
    title: "Fire & Life Safety System Integration",
    sector: "Commercial Buildings",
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
    outcomes: [
      "Early warning across protected zones",
      "Coordinated alarm and evacuation response",
      "A maintainable system with clear service access",
    ],
    servicesUsed: ["Fire Detection & Suppression", "Communication Systems", "BMS & Automation"],
  },
  {
    slug: "enterprise-network-infrastructure",
    title: "Enterprise Network & Data Centre Setup",
    sector: "Corporate & IT",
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

