import {
  Factory,
  Landmark,
  Stethoscope,
  ShoppingBag,
  ShoppingCart,
  GraduationCap,
  Truck,
  Droplet,
  ArrowLeftRight,
  HardHat,
  Calculator,
  Users,
  Package,
  FileText,
  CreditCard,
  UserCheck,
  Globe,
  Smartphone,
  ShieldCheck,
  Box,
  TruckIcon,
  LayoutDashboard,
  Settings,
  Wrench,
  Shield,
  Coins,
  BookOpen,
  Activity,
  Stethoscope as HealthIcon,
  Construction as ConstructionIcon,
  Code,
  Database,
} from 'lucide-react'
import {
  NavLink,
  Industry,
  Feature,
  PackageTier,
  Integration,
  Testimonial,
  FeatureTab,
  FAQItem,
  BlogPost,
} from '@/lib/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Features', href: '#features' },
  { label: 'Industries', href: '#industries' },
  { label: 'NEXO 4 ERP Editions', href: '#packages' },
  { label: 'Blog', href: '#blog' },
  { label: 'About', href: '#about' },
]

export const TRANSLATIONS = {
  en: {
    heroTag: 'ERPNext & Odoo Implementation Partner',
    heroHeadline:
      'ERPNext & Odoo Implementation Services for Pakistani Businesses',
    heroSubheadline:
      'NEXO 4 ERP is a Lahore-based ERP implementation company with extensive hands-on Frappe ERPNext and Odoo experience. We help manufacturing, retail, healthcare, and logistics businesses across Pakistan eliminate manual processes, unify operations, and grow \u2014 with open-source ERP that actually fits your business.',
    solutions: 'Services',
    features: 'Features',
    industries: 'Industries',
    editions: 'Editions',
    blog: 'Blog',
    about: 'About',
    demo: 'Book Free Consultation',
    contactSales: 'Talk to Sales',
    requestQuote: 'Request Quote',
    editionsHeader: 'Choose Your Edition',
    editionsSub:
      'Select the framework that aligns with your business maturity.',
    sectorsHeader: 'Industries We\u2019ve Implemented ERP For',
    sectorsSub:
      'NEXO 4 ERP offers custom ERP solutions in Pakistan, made to fit your business\u2019s specific needs.',
    ecosystemHeader: 'End-to-End ERP Services Built Around Your Business',
    ecosystemSub:
      'We don\u2019t just install software. Our team of certified Frappe and Odoo consultants works alongside your team \u2014 from scoping and configuration through to training, go-live, and long-term support.',
    capabilitiesHeader: 'Powerful Features',
    capabilitiesSub:
      'A complete suite of tools designed to optimize every aspect of your business operations.',
    integrationsHeader: 'Seamlessly integrated with your favourite tools',
    trustedClientsHeader: 'Trusted by Industry Leaders',
    aboutHeader: 'Why Businesses in Pakistan Choose NEXO 4 ERP',
    supportHeader: 'ERPNext & Odoo Questions, Answered',
    supportSub:
      'Clear answers about implementation timelines, migration, compliance, support, and choosing the right ERP for Pakistan.',
    exploreEdition: 'Explore Edition',
    learnMore: 'Learn More',
    consultSpecialist: 'Consult a Specialist',
    requestIndustryDemo: 'Request Industry Demo',
    backHome: 'Back to Home',
    contactHeader: 'Get in Touch',
    contactSub: 'Talk to Our ERP Consultants',
    contactDesc:
      'Whether you\u2019re exploring ERP for the first time or looking to migrate from your current system, we\u2019re happy to talk through your requirements. No sales pressure \u2014 just an honest conversation about what\u2019s right for your business.',
    emailUs: 'Email Us',
    callUs: 'Call Us',
    whatsappUs: 'WhatsApp Us',
    whatsappChat: 'Chat on WhatsApp',
    workingHours: 'Working Hours',
    scheduleDemo: 'Schedule a Demo',
    fullName: 'Full Name',
    bizEmail: 'Business Email',
    phone: 'Phone Number',
    message: 'Message',
    sendMessage: 'Send Message',
    footerProduct: 'Services',
    footerResources: 'Resources',
    footerLegal: 'Legal',
    testimonialsHeader: 'Testimonials',
    testimonialsSub: 'Chosen By The Best',
    testimonialsDesc:
      'See what our partners have to say about their journey with NEXO 4 ERP.',
    blogHeader: 'Insights',
    blogSub: 'Latest News & Articles',
    blogDesc:
      'Stay ahead of the curve with expert insights on ERPNext, Odoo, and ERP implementation in Pakistan.',
    modalConnect: 'Connect with NEXO 4 ERP',
    modalSub: 'Complete the details below to start your journey.',
    modalSubject: 'Subject',
    modalSubjectPlaceholder: 'e.g. ERPNext Implementation',
    modalSubmit: 'Submit Request',
    understood: 'Understood',
    agreed: 'Agreed',
  },
}

export const TRUST_POINTS = [
  {
    text: 'Extensive Frappe ERPNext expertise — not a generalist IT firm that learned ERPNext last month',
  },
  {
    text: 'Pakistan-based team — we understand local tax (FBR), EOBI, payroll, and compliance requirements',
  },
  {
    text: 'Open-source advantage — no per-user licensing fees; ERPNext and Odoo are free at the core',
  },
  {
    text: 'Full project ownership — one team from scoping to support, no handoffs to third parties',
  },
  {
    text: 'Proven across 6 industries — manufacturing, retail, healthcare, NGO, logistics, and services',
  },
]

export const SOLUTIONS_CONTENT = [
  {
    id: 'erpnext-implementation',
    title: 'Fresh ERPNext Implementation',
    description:
      'From initial scoping to go-live, we implement ERPNext (via our NEXO 4 ERP platform) tailored to your industry — manufacturing, retail, NGO, healthcare, logistics, or professional services.',
    icon: Database,
  },
  {
    id: 'business-solutions',
    title: 'Business Solutions & FBR Integration',
    description:
      'End-to-end enterprise business solutions with real-time PRAL digital invoicing, automated tax withholding, sales tax ledgers, and streamlined financial workflows.',
    icon: Globe,
  },
  {
    id: 'custom-erp-software',
    title: 'Custom ERP Software',
    description:
      'Our Frappe framework developers build bespoke doctypes, reports, custom workflows, and deep API integrations tailored to your proprietary operations.',
    icon: Code,
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Apps & Field Automation',
    description:
      'Dedicated iOS & Android mobile ERP apps with 100% offline-first order booking, warehouse barcode scanning, and executive approval dashboards.',
    icon: Smartphone,
  },
  {
    id: 'migration',
    title: 'Migration from Legacy Software',
    description:
      'Moving from QuickBooks, Microsoft Dynamics, SAP B1, or a custom system? We handle data migration, mapping, validation, and cutover with minimal downtime.',
    icon: ArrowLeftRight,
  },
  {
    id: 'erp-consulting',
    title: 'ERP Consulting & Ongoing Support',
    description:
      'Independent feasibility audits, business process re-engineering, Urdu/English team training, go-live hypercare, and SLA-backed monthly maintenance.',
    icon: Shield,
  },
]

export const INDUSTRIES: Industry[] = [
  {
    id: 'manufacturing',
    name: 'Manufacturing ERP',
    description:
      'ERP systems in Manufacturing businesses brings different activities together to manage production and supply chains, NEXO 4 ERP helps businesses grow and be more productive..',
    icon: Factory,
    heroHeadline: 'ERP Built for Manufacturing Excellence',
    heroSubheadline:
      'From raw material to finished goods—fully controlled. Optimize shop-floor operations, eliminate wastage, and drive precision with NEXO 4 ERP.',
    bgImage: '/Manufacturing.jpg',
    painPoints: [
      {
        problem: 'Poor Production Visibility',
        result:
          'Operational blind spots leading to missed deadlines and machine idle time.',
      },
      {
        problem: 'Inventory Wastage & Stockouts',
        result:
          'Inflated carrying costs and production halts due to material unavailability.',
      },
      {
        problem: 'Manual Planning & Costing',
        result:
          'Inaccurate margins and delayed financial reporting across complex BOMs.',
      },
      {
        problem: 'Quality Tracking Issues',
        result:
          'High scrap rates, failed audits, and significant compliance risks.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP integrates manufacturing, inventory, finance, and quality into one cohesive ecosystem. Designed for growing and enterprise-scale manufacturers, it provides the authoritative oversight needed to manage complex multi-level BOMs and high-volume production cycles with absolute confidence.',
    packages: [
      {
        name: 'Manufacturing Edition Pro',
        price: 'Operations-First',
        features: [
          'Core Manufacturing & Work Orders',
          'Advanced Inventory Control',
          'Standard BOM Management',
          'Finance Integration',
        ],
      },
      {
        name: 'Manufacturing Edition Elite',
        price: 'Enterprise-Ready',
        features: [
          'Advanced Production Planning',
          'Quality Management Suite',
          'Fixed Asset Tracking',
          'AI-Driven Costing Dashboards',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Manufacturing',
        description:
          'Complete shop floor control from planning to work order execution.',
        icon: Settings,
      },
      {
        name: 'Stock & Inventory',
        description:
          'Real-time tracking of raw materials, WIP, and finished goods.',
        icon: Box,
      },
      {
        name: 'Accounting',
        description:
          'Automatic production costing and unified financial ledgers.',
        icon: Calculator,
      },
      {
        name: 'Buying & Selling',
        description:
          'Streamlined procurement and seamless sales order fulfillment.',
        icon: ShoppingCart,
      },
      {
        name: 'Quality Management',
        description:
          'Integrated inspection points to maintain rigorous standards.',
        icon: ShieldCheck,
      },
      {
        name: 'Assets',
        description:
          'Comprehensive maintenance and depreciation for shop machinery.',
        icon: Wrench,
      },
      {
        name: 'Dashboards',
        description: 'Real-time OEE, yield tracking, and operational KPIs.',
        icon: LayoutDashboard,
      },
    ],
    addOns: [
      {
        name: 'IIoT Integration',
        description:
          'Connect shop-floor machinery directly for automated production logging.',
      },
      {
        name: 'Maintenance App',
        description:
          'Preventive and breakdown maintenance management for your assets.',
      },
      {
        name: 'AI Demand Forecasting',
        description:
          'Predict raw material requirements based on historical trends and market data.',
      },
    ],
  },
  {
    id: 'retail',
    name: 'Retail & POS ERP',
    description:
      'Retail ERP software improves how processes are done, giving retailers the power to keep up with market changes. It makes work easier and helps stores be more flexible.',
    icon: ShoppingBag,
    heroHeadline: 'Unified ERP for Modern Retail Businesses',
    heroSubheadline:
      'POS, inventory, accounting, and HR—fully connected in one powerful system. Stop managing silos and start scaling your commerce.',
    bgImage:
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=2000',
    painPoints: [
      {
        problem: 'Stock Mismatches Across Outlets',
        result:
          'Lost sales opportunities and customer frustration due to inaccurate availability.',
      },
      {
        problem: 'Manual POS & Fragmented Reporting',
        result:
          'Hundreds of hours lost to data entry and reconciling daily sales logs.',
      },
      {
        problem: 'No Real-Time Sales Visibility',
        result:
          'Blind decision-making and inventory wastage due to delayed data insights.',
      },
      {
        problem: 'Separated HR & Payroll',
        result:
          'Inefficient staff management and high overheads across multiple locations.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP connects POS, inventory, finance, and HR in real time—giving retailers complete control across single or multi-store operations. Our unified architecture ensures that every transaction is instantly reflected in your ledger and stock levels.',
    packages: [
      {
        name: 'Retail Edition Essentials',
        price: 'Value-First',
        features: [
          'Single-store Retail ERP',
          'Cloud-Native POS',
          'Core Inventory Management',
          'Basic Financials',
        ],
      },
      {
        name: 'Retail Edition Pro',
        price: 'Growth-Focused',
        features: [
          'Multi-store Support',
          'Advanced CRM',
          'Management Dashboards',
          'Automated Reordering',
        ],
      },
      {
        name: 'Retail Edition Elite',
        price: 'Enterprise',
        features: [
          'Full Customization',
          'AI Sales Analytics',
          'Global Supply Chain Sync',
          '24/7 Dedicated Support',
        ],
      },
    ],
    coreModules: [
      {
        name: 'POS (Retail)',
        description:
          'Fast, secure checkout that works offline and syncs automatically.',
        icon: CreditCard,
      },
      {
        name: 'Stock & Inventory',
        description:
          'Real-time multi-location tracking with smart reorder levels.',
        icon: Box,
      },
      {
        name: 'Accounting',
        description: 'Automated ledger entries from every sales transaction.',
        icon: Calculator,
      },
      {
        name: 'Selling & Buying',
        description:
          'Manage vendor relationships and sales channels seamlessly.',
        icon: ShoppingCart,
      },
      {
        name: 'HR & Payroll',
        description: 'Unified employee management for your entire retail team.',
        icon: Users,
      },
      {
        name: 'Dashboards',
        description:
          'Visual data for sales trends, top-moving items, and store performance.',
        icon: LayoutDashboard,
      },
    ],
    addOns: [
      {
        name: 'BI Sales Analytics',
        description:
          'Deep-dive reports to identify growth opportunities and high-margin products.',
      },
      {
        name: 'Loyalty Integrations',
        description:
          'Reward recurring customers and manage personalized marketing campaigns.',
      },
      {
        name: 'ESS App',
        description:
          'Employee Self-Service for shift tracking, payroll access, and leave management.',
      },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    description: 'Patient-centric operations and pharmacy control.',
    icon: Stethoscope,
    heroHeadline: 'Integrated ERP for Healthcare Excellence',
    heroSubheadline:
      'Unified pharmacy inventory, staff payroll, and institutional financials. Ensure patient care is never compromised by operational silos.',
    bgImage:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000',
    painPoints: [
      {
        problem: 'Critical Drug Stockouts',
        result: 'Compromised patient care and emergency procurement overheads.',
      },
      {
        problem: 'Inaccurate Staff Billing',
        result:
          'High turnover due to payroll errors and administrative friction.',
      },
      {
        problem: 'Compliance Blind Spots',
        result:
          'Regulatory risks and audit failures in pharmacy and asset management.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP for Healthcare bridges the gap between medical care and administrative efficiency. By automating pharmacy stock management and staff scheduling, we allow your team to focus on what matters most: patient outcomes.',
    packages: [
      {
        name: 'Healthcare Edition Pro',
        price: 'Growth-Ready',
        features: [
          'Pharmacy Inventory Control',
          'Core HR & Payroll',
          'Institutional Accounting',
        ],
      },
      {
        name: 'Healthcare Edition Elite',
        price: 'Enterprise',
        features: [
          'Multi-department Dashboards',
          'Asset Maintenance (Bio-med)',
          'Advanced Compliance Suite',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Health',
        description: 'Patient records and appointment scheduling integration.',
        icon: HealthIcon,
      },
      {
        name: 'HR & Payroll',
        description:
          'Specialized healthcare shift management and allowance tracking.',
        icon: Users,
      },
      {
        name: 'Accounting',
        description:
          'Automated revenue cycle management and departmental ledgers.',
        icon: Calculator,
      },
      {
        name: 'Inventory (Pharmacy)',
        description: 'Batch-wise expiry tracking and automated reorder points.',
        icon: Box,
      },
      {
        name: 'Dashboards',
        description: 'Real-time occupancy and pharmacy throughput metrics.',
        icon: Activity,
      },
      {
        name: 'Asset Management',
        description: 'Maintenance logs for high-value medical equipment.',
        icon: Wrench,
      },
    ],
    addOns: [
      {
        name: 'Patient Portal',
        description: 'Secure self-service for records and billing history.',
      },
      {
        name: 'LIMS Integration',
        description:
          'Seamless data flow between laboratory systems and the central ERP.',
      },
    ],
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Full student lifecycle and institutional management.',
    icon: GraduationCap,
    heroHeadline: 'Connected ERP for Modern Educational Institutions',
    heroSubheadline:
      'From enrollment to graduation—manage student records, fees, and LMS in one unified ecosystem.',
    bgImage:
      'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=2000',
    painPoints: [
      {
        problem: 'Fragmented Student Data',
        result: 'Administrative chaos and errors in academic record keeping.',
      },
      {
        problem: 'Fee Collection Leaks',
        result: 'Inaccurate financial reporting and cash flow bottlenecks.',
      },
      {
        problem: 'Disconnected LMS',
        result: 'Poor student engagement and fragmented learning experiences.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP simplifies campus management. We integrate student fee collection with your central ledger and link staff HR with departmental performance, creating a transparent, growth-driven institution.',
    packages: [
      {
        name: 'Education Edition Pro',
        price: 'Operations-First',
        features: ['Student Fee Management', 'LMS Core', 'Academic Accounting'],
      },
      {
        name: 'Education Edition Elite',
        price: 'Institutional',
        features: [
          'Advanced CRM for Admissions',
          'Global Dashboards',
          'Multi-Campus Sync',
        ],
      },
    ],
    coreModules: [
      {
        name: 'LMS',
        description:
          'Course management, assessments, and learning progress tracking.',
        icon: BookOpen,
      },
      {
        name: 'Education',
        description: 'Student lifecycle management and academic scheduling.',
        icon: GraduationCap,
      },
      {
        name: 'Accounting',
        description:
          'Unified financials for tuition, grants, and operational spend.',
        icon: Calculator,
      },
      {
        name: 'HR & Payroll',
        description:
          'Staff tenure, credentials, and automated payroll processing.',
        icon: UserCheck,
      },
      {
        name: 'CRM',
        description: 'Manage admission inquiries and alumni relationships.',
        icon: Users,
      },
      {
        name: 'Dashboards',
        description:
          'Visual insights into enrollment trends and financial health.',
        icon: LayoutDashboard,
      },
      {
        name: 'Student Fee Management',
        description:
          'Automated invoicing, reminders, and online payment integration.',
        icon: Coins,
      },
    ],
    addOns: [
      {
        name: 'Alumni Portal',
        description:
          'Engage with former students and manage fundraising campaigns.',
      },
      {
        name: 'Exam Management',
        description:
          'Secure digital processing of grading and results publication.',
      },
    ],
  },
  {
    id: 'logistics',
    name: 'Transport & Logistics',
    description: 'Fleet management and route optimization.',
    icon: Truck,
    heroHeadline: 'Logistics ERP: Total Visibility from Origin to Destination',
    heroSubheadline:
      'Eliminate dead miles and paperwork. Manage fleets, track shipments, and automate billing on one integrated platform.',
    bgImage:
      'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=2000',
    painPoints: [
      {
        problem: 'Opaque Fleet Costs',
        result: 'Inability to track fuel, maintenance, and driver performance.',
      },
      {
        problem: 'Manual Routing',
        result:
          'Inefficient paths leading to delayed deliveries and high fuel costs.',
      },
      {
        problem: 'Complex Billing',
        result: 'Weeks of delay in invoicing clients due to lost PODs.',
      },
    ],
    solvesDescription:
      'Speed and transparency are the pillars of logistics. NEXO 4 ERP automates the heavy lifting of route planning and fleet maintenance, letting you focus on growth.',
    packages: [
      {
        name: 'Logistics Edition Pro',
        price: 'Fleet-Focused',
        features: [
          'Fleet Asset Tracking',
          'Core Logistics CRM',
          'Route Optimization',
        ],
      },
      {
        name: 'Logistics Edition Global',
        price: 'Enterprise',
        features: [
          'Advanced Inventory Sync',
          'Digital POD',
          'AI Fuel Prediction',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Stock',
        description: 'Real-time warehouse tracking for transit inventory.',
        icon: Box,
      },
      {
        name: 'Accounting',
        description: 'Multi-currency freight billing and expense management.',
        icon: Calculator,
      },
      {
        name: 'Fleet Assets',
        description: 'Vehicle maintenance, fuel logs, and driver assignments.',
        icon: TruckIcon,
      },
      {
        name: 'CRM',
        description:
          'Client shipment history and automated status notifications.',
        icon: Users,
      },
      {
        name: 'Dashboards',
        description: 'Real-time delivery KPIs and fleet utilization metrics.',
        icon: LayoutDashboard,
      },
    ],
    addOns: [
      {
        name: 'Driver Mobile App',
        description:
          'Real-time assignments and instant digital proof of delivery.',
      },
      {
        name: 'Customer Tracking',
        description: 'Allow clients to see their shipment status in real-time.',
      },
    ],
  },
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    description: 'High-stakes asset management and quality control.',
    icon: Droplet,
    heroHeadline: 'Precision ERP for the Energy Sector',
    heroSubheadline:
      'Maximize asset uptime, ensure stringent quality compliance, and manage inventory across remote locations.',
    bgImage: '/Oil & Gas.png',
    painPoints: [
      {
        problem: 'Unplanned Asset Downtime',
        result: 'Massive operational losses and safety risks.',
      },
      {
        problem: 'Complex Inventory Sync',
        result:
          'Material shortages at remote rigs and overstocking at central hubs.',
      },
      {
        problem: 'Compliance Failures',
        result:
          'Environmental penalties and operational halts due to quality lapses.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP provides the robust infrastructure needed for the energy sector. We centralize maintenance schedules and quality audits into a single dashboard, ensuring every rig operates at peak efficiency and safety.',
    packages: [
      {
        name: 'Energy Edition Pro',
        price: 'Reliability-First',
        features: [
          'Asset Maintenance',
          'Core Quality Control',
          'Remote Stock Sync',
        ],
      },
      {
        name: 'Energy Edition Global',
        price: 'Enterprise',
        features: [
          'Predictive Maintenance',
          'Advanced Quality Audits',
          'Multi-Entity Financials',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Asset Management',
        description:
          'Preventive and predictive maintenance for mission-critical equipment.',
        icon: Wrench,
      },
      {
        name: 'Inventory',
        description:
          'Multi-location tracking for specialized tools and consumables.',
        icon: Box,
      },
      {
        name: 'Accounting',
        description:
          'Project-based costing and high-volume transaction processing.',
        icon: Calculator,
      },
      {
        name: 'Quality',
        description:
          'Digital inspection logs and automated compliance reporting.',
        icon: ShieldCheck,
      },
      {
        name: 'Dashboards',
        description:
          'Asset performance trends and operational risk visibility.',
        icon: LayoutDashboard,
      },
    ],
    addOns: [
      {
        name: 'HSE Compliance App',
        description:
          'Health, Safety, and Environment incident reporting and tracking.',
      },
      {
        name: 'Rig Performance Sync',
        description:
          'Satellite-ready data sync for offshore or remote locations.',
      },
    ],
  },
  {
    id: 'trading',
    name: 'Trading & Distribution',
    description: 'High-speed supply chain and margin management.',
    icon: ArrowLeftRight,
    heroHeadline: 'Agile ERP for Trading & Distribution Hubs',
    heroSubheadline:
      'Accelerate turnover, protect margins, and unify your global sales channels in one real-time system.',
    bgImage:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2000',
    painPoints: [
      {
        problem: 'Slim Margin Visibility',
        result:
          'Selling at a loss due to hidden procurement and logistics costs.',
      },
      {
        problem: 'Slow Supply Chain Turnaround',
        result: 'Excessive capital tied up in slow-moving inventory.',
      },
      {
        problem: 'Fragmented Sales Channels',
        result: 'Inconsistent pricing and availability across B2B and retail.',
      },
    ],
    solvesDescription:
      'Success in trading is built on speed and data. NEXO 4 ERP unifies your buying cycles with your CRM, ensuring that your sales team always knows exactly what is in stock and at what margin.',
    packages: [
      {
        name: 'Trading Edition Pro',
        price: 'Speed-Focused',
        features: [
          'Buying & Selling Sync',
          'Core CRM',
          'Standard Stock Control',
        ],
      },
      {
        name: 'Trading Edition Global',
        price: 'Enterprise',
        features: [
          'Multi-channel Management',
          'Advanced CRM',
          'Global Supply Chain Analytics',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Buying & Selling',
        description:
          'Streamlined vendor RFQs and rapid sales order processing.',
        icon: ShoppingCart,
      },
      {
        name: 'Stock',
        description: 'Automated reordering and multi-warehouse bin management.',
        icon: Box,
      },
      {
        name: 'Accounting',
        description: 'Real-time margin analysis and automated tax handling.',
        icon: Calculator,
      },
      {
        name: 'CRM',
        description: '360° customer view with integrated communication logs.',
        icon: Users,
      },
      {
        name: 'Dashboards',
        description: 'Stock aging reports and top-performing item analysis.',
        icon: LayoutDashboard,
      },
    ],
    addOns: [
      {
        name: 'B2B Portal',
        description:
          'Let your wholesale clients place orders directly into your system.',
      },
      {
        name: 'Drop-shipping Sync',
        description:
          'Automate fulfillment for orders shipped directly from vendors.',
      },
    ],
  },
  {
    id: 'construction',
    name: 'Construction',
    description: 'Project timelines, job costing, and resource management.',
    icon: HardHat,
    heroHeadline: 'Command Your Construction Projects with NEXO 4 ERP',
    heroSubheadline:
      'Master job costing, track heavy equipment, and manage multi-site payroll in one authoritative system.',
    bgImage:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2000',
    painPoints: [
      {
        problem: 'Project Budget Overruns',
        result:
          'Eroding profit margins due to poor visibility into material and labor costs.',
      },
      {
        problem: 'Equipment Idle Time',
        result:
          'High rental costs and project delays due to inefficient asset allocation.',
      },
      {
        problem: 'Complex Site Payroll',
        result:
          'Administrative overhead and compliance risks across multiple job sites.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP for Construction is designed for the field and the office. We link project milestones directly with your financial ledger, ensuring that every expense is tracked against the correct budget line in real time.',
    packages: [
      {
        name: 'Construction Edition Pro',
        price: 'Budget-Ready',
        features: [
          'Core Project Tracking',
          'Job Costing',
          'Basic Asset Management',
        ],
      },
      {
        name: 'Construction Edition Elite',
        price: 'Enterprise',
        features: [
          'Multi-site Dashboards',
          'Advanced Resource Planning',
          'Full Site HR',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Project Management',
        description:
          'Milestone tracking, resource allocation, and Gantt charts.',
        icon: ConstructionIcon,
      },
      {
        name: 'Accounting',
        description:
          'Integrated job costing and sub-contractor billing management.',
        icon: Calculator,
      },
      {
        name: 'Assets',
        description: 'Heavy machinery maintenance and utilization tracking.',
        icon: Wrench,
      },
      {
        name: 'HR & Payroll',
        description: 'Site-based attendance and automated wage calculations.',
        icon: Users,
      },
      {
        name: 'Dashboards',
        description:
          'Real-time budget vs actual and project progress visualization.',
        icon: LayoutDashboard,
      },
    ],
    addOns: [
      {
        name: 'Site Supervisor App',
        description:
          'Mobile tool for daily logs, progress photos, and material requests.',
      },
      {
        name: 'Sub-contractor Portal',
        description: 'Secure collaboration for bidding and invoice submission.',
      },
    ],
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    description: 'Institutional-grade security and reporting.',
    icon: Landmark,
    heroHeadline: 'Secure & Compliant ERP for Financial Institutions',
    heroSubheadline:
      'Manage assets, automate regulatory reporting, and ensure zero-trust security across your entire financial operation.',
    bgImage: '/Financial.jpg',
    painPoints: [
      {
        problem: 'Compliance & Audit Risks',
        result:
          'Potential legal liabilities and heavy penalties due to evolving regulatory requirements.',
      },
      {
        problem: 'Manual & Error-Prone Reporting',
        result:
          'Inaccurate financial statements and delayed filings caused by spreadsheet reliance.',
      },
      {
        problem: 'Fragmented Finance Systems',
        result:
          'Inconsistent data across front-office client management and back-office accounting.',
      },
    ],
    solvesDescription:
      'NEXO 4 ERP provides the structural integrity and technical security that financial firms demand. By unifying loan processing, client relationship management, and institutional accounting, we create an immutable audit trail for every transaction.',
    packages: [
      {
        name: 'Finance Edition Essentials',
        price: 'Compliance-First',
        features: [
          'Core Institutional Accounting',
          'Secure CRM',
          'Standard Regulatory Reporting',
          'Audit Trail Logs',
        ],
      },
      {
        name: 'Finance Edition Pro',
        price: 'Reporting-Rich',
        features: [
          'Advanced Loan Management',
          'Real-time Risk Dashboards',
          'Consolidated Financial Statements',
          'Automated KYC Workflows',
        ],
      },
    ],
    coreModules: [
      {
        name: 'Accounting',
        description:
          'Multi-currency GL with automated tax and multi-entity consolidation.',
        icon: Calculator,
      },
      {
        name: 'CRM',
        description:
          '360-degree client views with secure document vault and KYC tracking.',
        icon: Users,
      },
      {
        name: 'Dashboards',
        description:
          'Instant visibility into liquidity, asset performance, and risk metrics.',
        icon: LayoutDashboard,
      },
      {
        name: 'HR & Payroll',
        description:
          'Highly secure employee management with automated benefits and tax handling.',
        icon: UserCheck,
      },
      {
        name: 'Loan Management',
        description:
          'End-to-end processing from application and appraisal to disbursement.',
        icon: Coins,
      },
    ],
    addOns: [
      {
        name: 'AI Risk Analysis',
        description:
          'Predictive modeling for credit risk and market volatility assessments.',
      },
      {
        name: 'Secure Client Portal',
        description:
          'Self-service dashboard for investors and loan applicants.',
      },
      {
        name: 'Blockchain Audit Trail',
        description:
          'Immutable transaction logging for high-security environments.',
      },
    ],
  },
]

export const FEATURES: Feature[] = [
  {
    title: 'Finance & Accounting',
    description: 'Real-time GL, multi-currency, audit-ready statements.',
    icon: Calculator,
  },
  {
    title: 'Sales & CRM',
    description: 'Leads to invoices, customer 360 views.',
    icon: Users,
  },
  {
    title: 'Inventory & Warehouse',
    description: 'Batch/serial tracking, smart re-order levels.',
    icon: Package,
  },
  {
    title: 'Purchasing',
    description: 'Vendors, RFQs, approvals, GRN control.',
    icon: FileText,
  },
  {
    title: 'Point of Sale (POS)',
    description: 'Fast billing, multiple payments, returns.',
    icon: CreditCard,
  },
  {
    title: 'HR & Payroll',
    description: 'Employees, attendance, allowances, deductions.',
    icon: UserCheck,
  },
]

export const FEATURE_TABS: FeatureTab[] = [
  {
    id: 'finance',
    label: 'Financial Control',
    title: 'Master Your Finances',
    description:
      'Gain complete visibility over your financial health with our comprehensive accounting suite. From automated bank reconciliation to complex tax handling, NEXO 4 ERP keeps you audit-ready.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    points: [
      'Multi-currency & Multi-company support',
      'Real-time General Ledger updates',
      'Automated tax calculations',
      'Budgeting & Cost Center analysis',
    ],
  },
  {
    id: 'ops',
    label: 'Operations & Supply',
    title: 'Streamline Operations',
    description:
      'Optimize your supply chain from procurement to fulfillment. Our intelligent inventory system predicts shortages and automates reordering to ensure you never miss a sale.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    points: [
      'Smart Inventory Management',
      'Automated Procurement Workflows',
      'Supplier Scorecards',
      'Warehouse & Bin Management',
    ],
  },
  {
    id: 'sales',
    label: 'Sales & CRM',
    title: 'Accelerate Growth',
    description:
      'Turn relationships into revenue. Manage leads, track opportunities, and support customers all from a single dashboard integrated directly with your inventory and finance.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    points: [
      '360° Customer View',
      'Opportunity & Pipeline Management',
      'Integrated Quotations & Invoicing',
      'Campaign Management',
    ],
  },
]

export const INTEGRATIONS: Integration[] = [
  {
    name: 'PayPal',
    logo: '/integration/paypal.svg',
    description:
      'Seamlessly process payments globally. Features include automatic reconciliation, refund handling, and multi-currency support directly within your ERP dashboard.',
  },
  {
    name: 'Dropbox',
    logo: '/integration/dropbox.svg',
    description:
      "Secure file storage and sharing. Automatically sync invoices, reports, and documents generated by the ERP to your team's shared folders.",
  },
  {
    name: 'Razorpay',
    logo: '/integration/razorpay.svg',
    description:
      'Empower your business with easy-to-integrate payment solutions. Supports subscriptions, payment links, and smart routing for high success rates.',
  },
  {
    name: 'Google',
    logo: '/integration/google.svg',
    description:
      'Integrate with Google Workspace. Sync calendars for meetings, export reports to Sheets, and manage user access via Google SSO.',
  },
  {
    name: 'Stripe',
    logo: '/integration/stripe.svg',
    description:
      'The standard for modern payments. Handle recurring billing, manage fraud, and issue virtual cards for expenses directly from the platform.',
  },
  {
    name: 'AWS',
    logo: '/integration/aws-2.svg',
    description:
      'Leverage the power of cloud computing. Secure data backups, scalable hosting for custom modules, and advanced analytics processing.',
  },
  {
    name: 'WooCommerce',
    logo: '/integration/woocommerce.svg',
    description:
      'Connect your WordPress store. Sync products, inventory levels, and orders in real-time to prevent stockouts and streamline fulfillment.',
  },
  {
    name: 'Shopify',
    logo: '/integration/shopify.svg',
    description:
      'Unified commerce for your Shopify store. Centralize multi-channel sales, manage shipping, and analyze customer behavior from one place.',
  },
  {
    name: 'ERPNext',
    logo: '/integration/erpnext.svg',
    description:
      'Seamlessly connect and extend ERPNext modules. Unify accounting, inventory, HRMS, and manufacturing in a single, cohesive workflow.',
  },
  {
    name: 'Odoo',
    logo: '/integration/odoo.svg',
    description:
      'Integrate with Odoo apps and ecosystem. Streamline sales, point of sale, warehouse operations, and custom business processes.',
  },
]

export const PACKAGE_TIERS: PackageTier[] = [
  {
    name: 'NEXO 4 ERP Edition: Essentials',
    category: 'ERP',
    description:
      'Empower small and medium enterprises with a robust, easy-to-implement ERP solution. Perfect for businesses looking to streamline operations without complexity.',
    target: 'Small-Medium Enterprises',
    modules: [
      'Accounting',
      'Selling',
      'Buying',
      'Stock',
      'HR & Payroll (Basic)',
      'POS (Retail)',
      'User Management',
    ],
  },
  {
    name: 'NEXO 4 ERP Edition: PRO',
    category: 'ERP',
    isPopular: true,
    description:
      'Tailored for growing businesses that require advanced functionality and greater flexibility. Includes enhanced inventory and detailed analytics.',
    target: 'Growth-Focused Mid-market',
    modules: [
      'Accounting',
      'Selling',
      'Buying',
      'Stock',
      'HR & Payroll',
      'POS (Retail)',
      'Manufacturing',
      'Dashboards',
      'Project Management',
      'CRM',
    ],
  },
  {
    name: 'NEXO 4 ERP Edition: ELITE',
    category: 'ERP',
    description:
      'The ultimate solution for large enterprises. Offers comprehensive customization, advanced AI-driven analytics, and dedicated support.',
    target: 'Large Enterprises',
    modules: [
      'Accounting',
      'Selling',
      'Buying',
      'Advance Stock',
      'HR & Payroll (Elite)',
      'POS (Retail)',
      'Manufacturing',
      'AI Dashboards & BI',
      'Project Management',
      'Loan Management',
      'Quality',
      'Assets Management',
      'CRM',
    ],
  },
  {
    name: 'NEXO 4 ERP Edition: HRMS Basic',
    category: 'HRMS',
    description:
      'The ultimate HRMS solution for Small-Medium enterprises with biometric integration. Plug n play, zero customizations required.',
    target: 'SME People Management',
    modules: [
      'Biometric Integration',
      'Attendance',
      'Core Payroll',
      'Employee Records',
    ],
  },
  {
    name: 'NEXO 4 ERP Edition: HRMS Elite',
    category: 'HRMS',
    description:
      'Comprehensive HRMS for large enterprises. Features biometric integration, ESS App, and full Loan Management with ongoing customization.',
    target: 'Enterprise People Management',
    modules: [
      'Biometric Integration',
      'ESS Mobile App',
      'Loan Management',
      'Custom Workflows',
      'Advanced Reporting',
    ],
  },
]

export const BUSINESSES_SERVED = 500
export const CLIENT_RETENTION_PERCENT = 98

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sidrah Hassan',
    role: 'Head of HR – Vital Petroleum',

    quote:
      'NEXO 4 ERP streamlined our HR and Payroll operations with an efficient, integrated system. The ESS solution has made employee self-service easier while improving accuracy and reducing manual work',
  },
  {
    name: 'Afzal Ahmad',
    role: 'CEO & Director – Lal Khan Oil Mills',

    quote:
      'NEXO 4 ERP transformed our business from manual registers to a complete digital ERP system. The implementation improved our control over accounts, inventory, sales, purchasing, and daily operations. Their team understood our requirements and delivered a smooth transition to a more efficient way of working.',
  },
  {
    name: 'Kashif',
    role: 'Director – Pak United Foods (Pvt.) Ltd.',

    quote:
      'NEXO 4 ERP helped us bring our Mart, Bakery, and Restaurant operations onto one integrated system. It has given us better control, visibility, and efficiency across all three businesses',
  },
]

export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/nexo4erp' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/nexo4erp' },
]

export const FAQS: FAQItem[] = [
  {
    question: 'How long does an ERPNext or Odoo implementation take?',
    answer:
      'It depends on your business size and complexity. A standard ERPNext implementation for a small business can be ready in 2\u20134 weeks. Larger implementations with custom modules, data migration, and multi-department rollouts typically take 3\u20136 months. We provide a dedicated implementation manager and a clear timeline from day one.',
  },
  {
    question: 'Can I migrate data from QuickBooks, Tally, or SAP?',
    answer:
      'Yes. We handle full data migration from legacy systems including QuickBooks, Tally, Microsoft Dynamics, SAP B1, and custom-built software. Our team manages schema mapping, data extraction, transformation, validation, and parallel-run testing so nothing gets lost.',
  },
  {
    question: 'Do you handle FBR tax configuration and Pakistani compliance?',
    answer:
      'Absolutely. We configure FBR sales tax, withholding tax, and income tax. We also set up EOBI and PESSI payroll deductions, Pakistani chart of accounts, and SRB (Sindh Revenue Board) compliance where applicable. Local compliance is built into every implementation.',
  },
  {
    question: 'What is the difference between ERPNext and Odoo?',
    answer:
      'Both are excellent open-source ERPs. ERPNext (Frappe) excels at manufacturing, NGO accounting, and deep customization without breaking upgrades. Odoo has a more polished UI and stronger POS and e-commerce modules. We implement both and recommend the right fit based on your industry and requirements.',
  },
  {
    question: 'What is NEXO 4 ERP?',
    answer:
      'NEXO 4 ERP is our branded ERPNext implementation \u2014 Frappe ERPNext configured, customised, and optimised for Pakistani business workflows. You get the full power of open-source ERPNext (zero licensing fees) with our layer of industry-specific customizations, local compliance configurations, and dedicated support.',
  },
  {
    question: 'Do you provide post-implementation support?',
    answer:
      'Yes. We offer monthly support retainers covering bug fixes, user queries, system updates, new module rollouts, and monthly performance reviews. You get a dedicated point of contact \u2014 not a ticket queue.',
  },
  {
    question: 'Is the system customizable?',
    answer:
      'Deeply. ERPNext\u2019s Frappe framework allows us to add custom fields, workflows, print formats, reports, and entirely new modules without modifying core code \u2014 which keeps upgrades stable. Odoo offers similar flexibility through its studio and Python customization layer.',
  },
]

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'why-erp-implementations-fail-pakistan',
    title:
      'Why Most ERP Implementations in Pakistan Fail (And How to Avoid It)',
    subtitle:
      'The 6 critical failure points, practical case studies from Pakistani enterprises, and the 5-question buyer checklist before hiring an ERP partner.',
    excerpt:
      'Discover why 70%+ of ERP rollouts fail in Pakistan. Learn the 6 key pitfalls to avoid and get our buyer checklist for seamless ERPNext adoption.',
    author: 'NEXO 4 ERP Advisory Team',
    authorRole: 'ERP Implementation Specialists',
    date: 'August 2026',
    image: '/the-most-common-failure-points.jpg',
    category: 'Implementation',
    readTime: '6 min read',
    tags: [
      'ERPNext',
      'Implementation',
      'Pakistan Business',
      'Digital Transformation',
    ],
    content:
      'Ask any business owner in Pakistan who has tried to implement an ERP system, and you will likely hear a familiar story: expensive software, months of operational disruption, a system that never fit the business, and a quiet return to Excel sheets and paper registers.\n\nThis outcome is not rare—it is the norm across local industries. The failure is rarely caused by software limitations; it stems from how implementations are executed.\n\nMost ERP vendors—and even some ERPNext implementation partners—approach rollouts backwards: install the software, run a generic demo, and expect the business to adapt to the system. A Pakistani company that has operated on paper registers, spreadsheets, and informal approvals for decades does not work like a standard silicon-valley template.',
    sections: [
      {
        heading: 'Common Implementation Pitfalls vs. The NEXO 4 ERP Approach',
        paragraphs: [
          'A side-by-side comparison of why traditional rollouts breakdown in Pakistan, and how our process protects your operational continuity.',
        ],
        table: {
          headers: ['Common Pitfall in Pakistan', 'The NEXO 4 ERP Approach'],
          rows: [
            [
              'Forcing generic, out-of-the-box templates',
              'Mapping custom purchase-to-production workflows before configuration.',
            ],
            [
              'Overlooking non-technical staff',
              'Structured, hands-on user training delivered in Urdu and English.',
            ],
            [
              'Rushed or dirty Excel data migration',
              'Pre-migration data scrubbing, validation, and parallel-run testing.',
            ],
            [
              'Treating local compliance as an add-on',
              'Native integration of biometric attendance, payroll tax, and FBR digital invoicing.',
            ],
          ],
        },
      },
      {
        heading: 'The 6 Most Common Failure Points',
        paragraphs: [
          'Through years of auditing distressed rollouts across Lahore, Karachi, and Faisalabad, we have identified 6 root causes behind ERP failures:',
        ],
        list: [
          'Treating Implementation as Software Installation, Not Business Engineering: Installing default modules without mapping the real procurement-to-production-to-sales cycle on the factory floor.',
          'Ignoring the Technology Gap: Rolling out complex software without accounting for floor managers and store staff who have limited enterprise software experience.',
          'Rushing Legacy Data Migration: Uploading unverified opening balances and messy customer ledgers from spreadsheets without parallel ledger reconciliation.',
          'Surface-Level Staff Training: Delivering single English-only walkthrough sessions rather than repetitive, role-based hands-on coaching in Urdu.',
          'Treating Integrations as Afterthoughts: Omitting biometric machine syncing, FBR Tier-1 POS integration, and batch tracking from the primary project scope.',
          'Lack of Employee Ownership: Framing the system as a surveillance tool rather than an operational assistant that makes daily work easier.',
        ],
        callout: {
          type: 'warning',
          title: 'Critical Takeaway',
          text: 'If your ERP partner does not spend time on your physical plant floor or warehouse before configuring software, your implementation carries high operational risk.',
        },
      },
      {
        heading:
          'Case Studies: Turning High-Risk Projects into Operational Success',
        paragraphs: [
          'Practical examples from Pakistani enterprises that modernized operations with tailored ERPNext implementations:',
        ],
        list: [
          'Lal Khan Oil Mills (Edible Oil & Agriculture Processing): Replaced manual registers with automated seed crushing, bulk procurement, and oil distribution workflows without operational downtime.',
          'Vital Petroleum (Oil & Gas Logistics / Energy): Digitized workforce management with automated biometric attendance syncing, custom salary structures, and an Employee Self Service (ESS) portal.',
          'Pak United Foods (Retail, Bakery & Restaurant Chain): Unified multi-branch POS, central commissary inventory, recipe management, and accounting onto a single live dashboard.',
        ],
      },
      {
        heading: 'The 5-Question Vendor Evaluation Checklist',
        paragraphs: [
          'Before signing an implementation agreement with any ERP consultant in Pakistan, ask these five questions:',
        ],
        list: [
          '1. Will you map our operational workflows on-site before configuring the software?',
          '2. How do you clean, validate, and test historical data during migration from Excel or legacy systems?',
          '3. Is user training delivered hands-on in Urdu for non-technical operations staff?',
          '4. Are FBR digital invoicing, local tax rules (PRA/SRB), and biometric attendance integrated into the primary scope?',
          '5. Can you share verifiable local case studies in our industry?',
        ],
        callout: {
          type: 'success',
          title: 'Buyer Rule of Thumb',
          text: 'If an implementor cannot provide verifiable local customer references and a detailed data migration protocol, do not risk your business operations with them.',
        },
      },
    ],
  },
  {
    id: 'erpnext-vs-odoo-pakistan',
    title:
      'ERPNext vs Odoo in Pakistan: Which ERP Is Better for Your Business?',
    subtitle:
      'An honest, side-by-side comparison of costs, compliance, customization, local support, and industry fit for Pakistani businesses.',
    excerpt:
      'Compare ERPNext and Odoo for Pakistani businesses based on cost, compliance, customization, support, and industry fit.',
    author: 'Dr. Elena Rostova',
    authorRole: 'Enterprise Software Strategist',
    date: 'May 15, 2025',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    category: 'Comparison',
    readTime: '5 min read',
    tags: ['ERPNext', 'Odoo', 'Comparison', 'Pakistan ERP', 'Open Source'],
    content:
      'If you are evaluating ERP software for your business in Pakistan, you have almost certainly come across two names: ERPNext (by Frappe) and Odoo. Both are open-source, both are free at the core, and both have active communities and local implementors in Pakistan.\n\nChoosing between them is not about finding which software is "better" in the abstract—it is about determining which platform aligns with your industry, internal tech maturity, and budget for customizations and licensing.\n\nAt NEXO 4 ERP, we implement both platforms. Here is our honest, vendor-neutral breakdown to help you make an informed decision.',
    sections: [
      {
        heading: 'Quick Comparison Matrix',
        paragraphs: [
          'Key dimensions comparing ERPNext and Odoo for Pakistani enterprises:',
        ],
        table: {
          headers: ['Factor', 'ERPNext (NEXO 4 ERP)', 'Odoo'],
          rows: [
            ['Core Platform', 'Frappe ERPNext', 'Odoo Community / Enterprise'],
            [
              'Licensing Cost',
              '100% Free (Open Source)',
              'Free Community / Paid Per-User Enterprise',
            ],
            [
              'Best Suited For',
              'Manufacturing, NGO, Contracting, Services',
              'Wholesale Trading, Retail POS, E-Commerce',
            ],
            [
              'Customization Flexibility',
              'Deep, via clean Frappe doctypes & hooks',
              'Strong, via Odoo Studio / Python modules',
            ],
            [
              'Pakistan Community',
              'Rapidly growing with strong local developers',
              'Large, mature ecosystem of local consultants',
            ],
            [
              'UI/UX Design',
              'Clean, fast, minimalist, functional',
              'Polished, app-based consumer experience',
            ],
            [
              'Local Implementors',
              'Fewer, highly specialized engineering teams',
              'Widely available across tier-1 cities',
            ],
            [
              'FBR / Local Tax Support',
              'Fully customizable for FBR & provincial rules',
              'Available via community & custom apps',
            ],
          ],
        },
      },
      {
        heading: 'Where ERPNext Excels for Pakistani Enterprises',
        paragraphs: [
          'ERPNext has become the open-source ERP of choice for businesses requiring deep manufacturing logic, job costing, or multi-currency grant accounting. Its underlying Frappe framework allows developers to add custom fields, automated workflows, and complex reports without modifying the core codebase, ensuring stable version upgrades.',
          'For Pakistani manufacturers in textiles, auto parts, pharmaceuticals, and food processing, ERPNext delivers out-of-the-box Bill of Materials (BOM), multi-level routing, work order management, and shop floor tracking at zero licensing cost.',
        ],
        callout: {
          type: 'tip',
          title: 'Licensing Advantage',
          text: 'ERPNext charges zero per-user software licensing fees. Whether you have 10 users or 500 users on the factory floor, your software licensing remains entirely free.',
        },
      },
      {
        heading: 'Where Odoo Excels',
        paragraphs: [
          'Odoo holds a strong advantage in retail, multi-outlet POS, and direct-to-consumer e-commerce. Its app-store ecosystem is massive, and its point-of-sale interface is intuitive for counter staff with minimal training.',
          'For trading companies that need an integrated web shop, omnichannel inventory, and an aesthetically polished dashboard, Odoo Community or Enterprise is often a swift rollout choice.',
        ],
      },
      {
        heading: 'Decision Guide: Which Should You Choose?',
        paragraphs: ['Use this quick rubric to guide your platform selection:'],
        list: [
          'Choose ERPNext if: You are in manufacturing, engineering, or project services; you run an NGO with strict grant tracking; you have a large workforce and need zero per-user fees; or you require deep custom workflows with local FBR compliance.',
          'Choose Odoo if: You run a retail chain, supermarket, or fashion brand requiring advanced POS; you want an out-of-the-box e-commerce web storefront; or you prefer a modular app-based interface.',
        ],
      },
      {
        heading: 'Can You Switch Later?',
        paragraphs: [
          'Migrating from ERPNext to Odoo or vice versa after a full implementation involves considerable database re-mapping, data migration, and staff retraining. We strongly recommend completing a thorough 30-day workflow discovery phase before committing to either platform.',
        ],
      },
    ],
  },
  {
    id: 'erpnext-implementation-cost-pakistan',
    title: 'ERPNext Implementation Costs in Pakistan: A 2025 Pricing Guide',
    subtitle:
      'A realistic budget guide covering software costs, custom workflows, data migration, cloud hosting, and monthly support.',
    excerpt:
      'A practical pricing guide for ERPNext implementation, migration, customization, and support for Pakistani businesses.',
    author: 'James Miller',
    authorRole: 'ERP Pricing & Solutions Architect',
    date: 'April 28, 2025',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    category: 'Pricing',
    readTime: '4 min read',
    tags: ['ERPNext Cost', 'Pricing Guide', 'ERP Budget', 'Pakistan Business'],
    content:
      'One of the most appealing aspects of ERPNext is that the software itself is 100% open-source with zero per-user license fees. However, open-source software is not free to implement. The true cost of an ERP system lies in configuration, business process engineering, legacy data scrubbing, staff training, and post-go-live technical support.\n\nIn this guide, we break down realistic budget expectations for implementing ERPNext in Pakistan so you can plan your investment accurately without surprise overages.',
    sections: [
      {
        heading: 'Cost Breakdown: Where Does Your Investment Go?',
        paragraphs: [
          'A typical ERPNext rollout budget is allocated across five core areas:',
        ],
        list: [
          '1. Discovery & Business Process Blueprinting (15-20%): On-site mapping of physical workflows, approval hierarchies, and Chart of Accounts.',
          '2. System Configuration & Custom Development (35-45%): Setting up custom doctypes, print formats, FBR tax rules, and third-party integrations.',
          '3. Data Migration & Reconciliation (15-20%): Scrubbing dirty Excel sheets, verifying opening stock balances, and testing parallel ledgers.',
          '4. Hands-On Staff Training (10-15%): Bilingual (Urdu/English) role-based training for floor managers, accountants, and executives.',
          '5. Cloud Hosting & Infrastructure (5-10%): Dedicated VPS, automated daily off-site backups, and SSL/security configuration.',
        ],
      },
      {
        heading: 'Estimated Implementation Tiers in Pakistan (2025)',
        paragraphs: [
          'Budget ranges based on business size and organizational complexity:',
        ],
        table: {
          headers: [
            'Tier',
            'Scope & Company Size',
            'Typical Duration',
            'Key Deliverables',
          ],
          rows: [
            [
              'Starter Rollout',
              'Small business, 5-15 users, standard Accounting, Stock & Sales',
              '3 to 6 Weeks',
              'Core ERPNext setup, basic Excel import, standard print templates',
            ],
            [
              'Growth / Multi-Branch',
              'Medium business, 15-50 users, Purchase, Inventory, Payroll, FBR',
              '2 to 3 Months',
              'Multi-warehouse, Biometric sync, FBR digital invoicing, custom approvals',
            ],
            [
              'Enterprise / Manufacturing',
              '50+ users, Full manufacturing, BOM, Subcontracting, Job Costing',
              '3 to 6 Months',
              'Shop floor tracking, custom Frappe modules, full parallel-run testing',
            ],
          ],
        },
      },
      {
        heading: 'How to Prevent Budget Overruns',
        paragraphs: [
          'To ensure your project stays strictly within budget, follow these three golden rules:',
        ],
        list: [
          'Freeze Core Scope Before Development: Finalize all must-have vs nice-to-have requirements during the blueprint phase.',
          'Clean Data in Excel First: Do not pay developer hours to clean misspelled item names or broken customer ledgers in the database.',
          'Appoint an Internal Project Champion: Have a dedicated manager within your company who coordinates testing and user adoption.',
        ],
        callout: {
          type: 'info',
          title: 'Retainer Support',
          text: 'Always budget for a monthly support retainer post-go-live to handle user queries, monthly tax updates, and ongoing enhancements.',
        },
      },
    ],
  },
  {
    id: 'erp-consultant-pakistan',
    title: 'How to Choose the Right ERP Consultant in Pakistan',
    subtitle:
      'A buyer-focused checklist for selecting an ERP implementation partner with local support, industry knowledge, and delivery discipline.',
    excerpt:
      'A buyer-focused checklist for selecting an ERP implementation partner with local support, industry knowledge, and delivery discipline.',
    author: 'Sarah Jenkins',
    authorRole: 'Enterprise Technology Advisory',
    date: 'April 10, 2025',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    category: 'Decision',
    readTime: '6 min read',
    tags: [
      'ERP Consultant',
      'Vendor Evaluation',
      'ERPNext Partner',
      'Pakistan',
    ],
    content:
      'Selecting an ERP implementation partner is often a more critical decision than selecting the ERP platform itself. A great consulting team can make an open-source system run like a Fortune 500 engine, while an inexperienced vendor can derail a straightforward rollout.\n\nBecause open-source platforms like ERPNext and Odoo have low barriers to entry, the market is filled with freelance developers and inexperienced agencies claiming full implementation capability. Here is how to evaluate and select the right partner for your enterprise.',
    sections: [
      {
        heading: '5 Non-Negotiable Criteria for Evaluating ERP Partners',
        paragraphs: [
          'Evaluate any potential implementation partner against these five benchmarks:',
        ],
        list: [
          '1. On-Site Process Engineering: Do they insist on spending time on your factory floor or warehouse, or do they just run Zoom demos?',
          '2. Domain Expertise in Your Vertical: Have they successfully deployed ERP systems in your specific industry (e.g. textile spinning, edible oil, retail bakery)?',
          '3. Native Pakistani Compliance Knowledge: Are they experienced in FBR sales tax rules, withholding taxes, PRA/SRB requirements, and EOBI payroll setup?',
          '4. Structured Data Migration Protocol: Do they have a clear methodology for cleaning, validating, and reconciling opening balances from Excel or legacy accounting software?',
          '5. Long-Term SLA & Dedicated Support: Do they provide ongoing monthly maintenance contracts with defined response times, or do they disappear after cutover?',
        ],
      },
      {
        heading: 'Red Flags to Avoid During Vendor Selection',
        paragraphs: [
          'Walk away from vendors who exhibit any of these warning signs:',
        ],
        list: [
          'Promising impossible timelines (e.g. "Full manufacturing rollout in 1 week").',
          'Refusing to provide direct contact details for verifiable client references in Pakistan.',
          'Quoting pricing without reviewing your current business documents and transaction volumes.',
          'Modifying core ERPNext code rather than utilizing clean custom Frappe apps (which prevents future upgrades).',
        ],
        callout: {
          type: 'warning',
          title: 'Consultant Red Flag',
          text: 'If a vendor modifies core Frappe/ERPNext code directly instead of creating custom apps or client scripts, any future system update will overwrite your customizations and break the system.',
        },
      },
      {
        heading: 'Questions to Ask During Initial Discovery',
        paragraphs: [
          'In your first meeting with a potential ERP partner, ask them directly:',
          '"What is your step-by-step parallel run strategy before our official go-live date?"',
          '"How do you train floor staff who are uncomfortable with English software interfaces?"',
          '"Can we speak directly with the project manager who will be on-site leading our implementation?"',
        ],
      },
    ],
  },
]
