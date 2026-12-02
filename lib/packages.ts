/** Package prices and features, copied from the live webdesignspectrum.com packages page (Dec 2026), used by the Pricing section. */
export type Plan = { name: string; price: string; per: string; popular: boolean; features: string[] };
export type PackageTab = { id: string; label: string; title: string; blurb: string; plans: Plan[] };

export const PACKAGE_TABS: PackageTab[] = [
  {
    "id": "web",
    "label": "Website Design",
    "title": "Website Design",
    "blurb": "Custom, mobile-friendly websites for small businesses.",
    "plans": [
      {
        "name": "Starter",
        "price": "$299",
        "per": "",
        "popular": false,
        "features": [
          "Up to 3 Pages",
          "Custom Responsive Web Design",
          "Mobile & Tablet Friendly",
          "Contact Form",
          "Social Media Links",
          "1 Round of Revisions"
        ]
      },
      {
        "name": "Business",
        "price": "$399",
        "per": "",
        "popular": true,
        "features": [
          "Everything in the Starter Package",
          "Up to 7 Pages",
          "Custom UI Design",
          "Additional Contact/Inquiry Forms",
          "Image Gallery",
          "Basic Animations & Hover Effects",
          "Enhanced Performance Optimization",
          "3 Rounds of Revisions"
        ]
      },
      {
        "name": "Premium",
        "price": "$599",
        "per": "",
        "popular": false,
        "features": [
          "Everything in the Business Package",
          "Up to 12 Pages",
          "Premium Custom Design",
          "Advanced UI/UX Enhancements",
          "Interactive Sections",
          "Advanced Forms",
          "Cross-Browser Compatibility Testing",
          "Priority Support During Development",
          "5 Rounds of Revisions"
        ]
      }
    ]
  },
  {
    "id": "cms",
    "label": "CMS Websites",
    "title": "CMS Development",
    "blurb": "Easy-to-manage CMS websites you can update yourself.",
    "plans": [
      {
        "name": "Starter CMS",
        "price": "$299",
        "per": "",
        "popular": false,
        "features": [
          "CMS Installation & Setup",
          "Theme Configuration",
          "Up to 5 Pages",
          "Contact Form Setup",
          "Basic Plugin Installation",
          "Mobile Responsive Configuration",
          "Basic Security Setup",
          "Speed Optimization",
          "1 Round of Revisions"
        ]
      },
      {
        "name": "Business CMS",
        "price": "$599",
        "per": "",
        "popular": true,
        "features": [
          "Everything in Starter CMS",
          "Up to 10 Pages",
          "Custom Theme Customization",
          "Blog Setup",
          "User-Friendly Admin Dashboard",
          "Essential Plugin Configuration",
          "Backup & Security Setup",
          "Basic SEO Plugin Configuration",
          "Performance Optimization",
          "3 Rounds of Revisions"
        ]
      },
      {
        "name": "Premium CMS",
        "price": "$999",
        "per": "",
        "popular": false,
        "features": [
          "Everything in Business CMS",
          "Up to 20 Pages",
          "Fully Customized CMS",
          "E-Commerce Integration",
          "Payment Gateway Integration",
          "Booking or Appointment System",
          "Membership or User Registration",
          "Advanced Forms & Dynamic Content",
          "Advanced Security & Performance Optimization",
          "5 Rounds of Revisions"
        ]
      }
    ]
  },
  {
    "id": "webapp",
    "label": "Web Apps",
    "title": "Web Application Development",
    "blurb": "Custom web applications with logins, dashboards and databases.",
    "plans": [
      {
        "name": "Starter Web App",
        "price": "$999",
        "per": "",
        "popular": false,
        "features": [
          "Custom Web Application",
          "Up to 5 Core Screens",
          "User Authentication (Login & Registration)",
          "Responsive Design",
          "Basic Dashboard",
          "Contact/Inquiry Forms",
          "Database Integration",
          "Basic Security",
          "Testing & Bug Fixes",
          "2 Rounds of Revisions",
          "Delivery in 2–3 Weeks"
        ]
      },
      {
        "name": "Business Web App",
        "price": "$2,499",
        "per": "",
        "popular": true,
        "features": [
          "Everything in Starter Web App",
          "Up to 10 Core Screens",
          "Admin Dashboard",
          "User Roles & Permissions",
          "Advanced Database Design",
          "REST API Integration",
          "File Upload Functionality",
          "Email Notifications",
          "Reports & Analytics",
          "Performance Optimization",
          "4 Rounds of Revisions",
          "Delivery in 4–6 Weeks"
        ]
      },
      {
        "name": "Enterprise Web App",
        "price": "$4,999+",
        "per": "",
        "popular": false,
        "features": [
          "Everything in Business Web App",
          "Unlimited Core Screens",
          "Custom Admin Panel",
          "Advanced User Management",
          "Third-Party API Integrations",
          "Payment Gateway Integration",
          "Real-Time Features",
          "Advanced Security & Data Protection",
          "Scalable Architecture",
          "Deployment Assistance",
          "Documentation",
          "Priority Support During Development",
          "6 Rounds of Revisions",
          "Delivery Timeline Based on Project Scope"
        ]
      }
    ]
  },
  {
    "id": "mobile",
    "label": "Mobile Apps",
    "title": "Mobile App Development",
    "blurb": "Android and iOS apps built around your idea.",
    "plans": [
      {
        "name": "Starter",
        "price": "$1,499",
        "per": "",
        "popular": false,
        "features": [
          "Android or iOS App",
          "Up to 5 Screens",
          "Custom UI Design",
          "User Registration & Login",
          "Basic Database Integration",
          "Push Notifications",
          "API Integration",
          "Testing & Bug Fixes",
          "2 Rounds of Revisions"
        ]
      },
      {
        "name": "Business",
        "price": "$3,499",
        "per": "",
        "popular": true,
        "features": [
          "Everything in Starter App",
          "Android & iOS Apps",
          "Up to 10 Screens",
          "Admin Dashboard",
          "User Roles & Permissions",
          "Advanced API Integrations",
          "In-App Search & Filters",
          "File Upload Functionality",
          "Analytics Integration",
          "Performance Optimization",
          "4 Rounds of Revisions"
        ]
      },
      {
        "name": "Enterprise",
        "price": "$6,999+",
        "per": "",
        "popular": false,
        "features": [
          "Everything in Business App",
          "Unlimited Screens",
          "Custom UI/UX Design",
          "Payment Gateway Integration",
          "Real-Time Chat & Notifications",
          "Location & Maps Integration",
          "Subscription & Membership Features",
          "Advanced Security & Data Encryption",
          "Backend Integration",
          "Documentation & Training",
          "Priority Support",
          "6 Rounds of Revisions",
          "Timeline Based on Project Scope"
        ]
      }
    ]
  },
  {
    "id": "logo",
    "label": "Logo Design",
    "title": "Logo Design",
    "blurb": "Logo concepts, revisions and brand files, with options up to full stationery.",
    "plans": [
      {
        "name": "Logo Basic",
        "price": "$29",
        "per": "",
        "popular": false,
        "features": [
          "4 Original Logo Concepts",
          "2 Dedicated Logo Designer",
          "4 Revisions",
          "With Grey Scale Format",
          "Free Icon Design",
          "Formats: JPEG Only",
          "24 - 48 Hours Turn Around Time",
          "100% Satisfaction",
          "100% Ownership Rights",
          "Money Back Guarantee",
          "Dedicated Account Manager"
        ]
      },
      {
        "name": "Logo Silver",
        "price": "$89",
        "per": "",
        "popular": false,
        "features": [
          "6 Custom Logo Design Concepts",
          "By 2 Designers",
          "UNLIMITED Revisions",
          "All Final Files Format (AI, PSD, EPS, PNG, GIF, JPG, PDF)",
          "48 to 72 hours TAT",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee",
          "100% Ownership Rights *",
          "100% Money Back Guarantee *"
        ]
      },
      {
        "name": "Logo Gold",
        "price": "$129",
        "per": "",
        "popular": true,
        "features": [
          "12 Logo Design Concepts",
          "By 4 Designers",
          "UNLIMITED Revisions",
          "Stationery Design (Business Card, Letterhead, Envelope)",
          "FREE MS Word Letterhead",
          "48 to 72 hours TAT",
          "All Final Files Format (AI, PSD, EPS, PNG, GIF, JPG, PDF)",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee",
          "100% Ownership Rights *",
          "100% Money Back Guarantee *"
        ]
      },
      {
        "name": "Logo Platinum",
        "price": "$179",
        "per": "",
        "popular": false,
        "features": [
          "UNLIMITED Logo Design Concepts",
          "By 5 Award Winning Designers",
          "Stationary Design (Business Card, Letterhead, Envelope)",
          "FREE Social Media Banners (Any 2)",
          "UNLIMITED Revisions",
          "FREE MS Word Letterhead",
          "Free Email Signature",
          "All Final Files Format (AI, PSD, EPS, PNG, GIF, JPG, PDF)",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee",
          "100% Ownership Rights *",
          "100% Money Back Guarantee *",
          "48 to 72 hours TAT"
        ]
      },
      {
        "name": "Logo Elite",
        "price": "$299",
        "per": "",
        "popular": false,
        "features": [
          "You will get unlimited concepts by 10 designers",
          "Unlimited Rounds of Changes",
          "100% ownership rights",
          "Turn Around time will be 24-48 hours",
          "Icon design (Free)",
          "500 Business Cards",
          "You will get all the formats in HI-RES",
          "You will be getting vector file",
          "The Editable Vector Version (resizable)",
          "You will be getting the Greyscale file (to be placed at any colored back ground)",
          "You will be getting the Solid Black and Solid White version of the Logo (can be used for T-Shirts and Merchandise)",
          "You will be getting the Colored Version with transparent background (can be used for stationery, merchandise, car wraps, sign boards, labelling, ETC)",
          "You will be getting stationery designs (Business Cards, Letterheads, Envelops)",
          "Formats: JPEG, PSD, EPS, AI, PNG, TIFF, SVG"
        ]
      },
      {
        "name": "The Boss",
        "price": "$599",
        "per": "",
        "popular": false,
        "features": [
          "3D/Mascot/Animated Logo",
          "Unlimited Original Logo Concepts",
          "8 Dedicated Logo Designers (Industry-specific)",
          "Unlimited Rounds Of Revisions",
          "Stationery Design (Business Card, Letterhead, Envelope)",
          "500 Business Cards",
          "Email Signature Design",
          "Free Icon Design",
          "Grey Scale Format Attached",
          "JPEG, PSD, EPS, AI, PNG, TIFF, SVG Formats",
          "Turnaround Time Of 24-48 Hours",
          "100% Satisfaction Guaranteed",
          "100% Ownership Rights",
          "Money-back Guarantee",
          "Dedicated Account Manager"
        ]
      }
    ]
  },
  {
    "id": "illustration",
    "label": "Illustration",
    "title": "Illustration",
    "blurb": "Custom design concepts delivered in every file format.",
    "plans": [
      {
        "name": "Basic",
        "price": "$284",
        "per": "",
        "popular": false,
        "features": [
          "3 Custom Logo Design Concepts",
          "By 2 Designers",
          "UNLIMITED Revisions",
          "48 to 72 hours TAT",
          "All Final Files Format (AI, PSD, EPS, PNG, GIF, JPG, PDF)",
          "100% Ownership Rights",
          "100% Satisfaction Guarantee",
          "100% Money Back Guarantee *"
        ]
      },
      {
        "name": "Start Up",
        "price": "$394",
        "per": "",
        "popular": true,
        "features": [
          "4 Custom Design Concepts",
          "By 3 Designers",
          "UNLIMITED Revisions",
          "48 to 72 hours TAT",
          "All Final Files Format (AI, PSD, EPS, PNG, GIF, JPG, PDF)",
          "100% Ownership Rights",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee",
          "100% Money Back Guarantee *"
        ]
      },
      {
        "name": "Professional",
        "price": "$594",
        "per": "",
        "popular": false,
        "features": [
          "UNLIMITED Design Concepts",
          "By 4 Designers",
          "UNLIMITED Revisions",
          "24 to 48 hours TAT",
          "All Final Files Format (AI, PSD, EPS, PNG, GIF, JPG, PDF)",
          "Dedicated Project Manager",
          "100% Ownership Rights",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee",
          "100% Money Back Guarantee *"
        ]
      }
    ]
  },
  {
    "id": "combo",
    "label": "Combo",
    "title": "Combo Packages",
    "blurb": "Website, logo and branding bundled together.",
    "plans": [
      {
        "name": "Startup",
        "price": "$799",
        "per": "",
        "popular": false,
        "features": [
          "4 Logo Design Concepts",
          "4 Dedicated Designers",
          "Icon Design",
          "Website Pages",
          "Conceptual and Dynamic Website",
          "Content Management System (CMS)",
          "Custom Forms",
          "Lead Capturing Forms (Optional)",
          "Newsfeed Integration",
          "Social Media Integration",
          "Search Engine Submission",
          "6 Unique Banner Designs",
          "jQuery Slider",
          "Free Google Friendly Sitemap",
          "All Final File Formats",
          "Dedicated Account Manager",
          "100% Ownership",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee"
        ]
      },
      {
        "name": "Economy",
        "price": "$1,119",
        "per": "",
        "popular": true,
        "features": [
          "6 Logo Design Concepts",
          "+ Social Media Design",
          "Mobile Responsive",
          "6 Dedicated Designers",
          "Icon Design",
          "Business Card, Letterhead, Envelope",
          "MS Word Letterhead",
          "Website Pages",
          "Content Management System (CMS)",
          "5 Stock Photos + 3 Banner Designs",
          "Complete W3C Certified HTML",
          "Complete Deployment",
          "Facebook Page Design",
          "All Final File Formats",
          "Dedicated Account Manager",
          "100% Ownership",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee"
        ]
      },
      {
        "name": "Corporate",
        "price": "$1,594",
        "per": "",
        "popular": false,
        "features": [
          "Complete Custom Design & Development",
          "Unique, User Friendly, Interactive, Dynamic, High End UI Design",
          "Banner Designs",
          "JQuery Slider",
          "Special Hoover Effects",
          "Stock Images",
          "Client/User Dashboard Area",
          "Online Payment Integration (Optional)",
          "Custom Dynamic Forms (Optional)",
          "User Signup Area",
          "User Login Area",
          "User Dashboard Area",
          "Complete Database Creation",
          "Signup Automated Email Authentication",
          "Web Traffic Analytics Integration",
          "Signup Area (For Newsletters, Offers etc.)",
          "Search Bar for Easy Search",
          "Search Engine Submission",
          "Module-wise Architecture",
          "Extensive Admin Panel",
          "Award Winning Team of Expert Designers and Developers",
          "Complete Deployment",
          "100% Satisfaction Guarantee",
          "100% Unique Design Guarantee"
        ]
      }
    ]
  },
  {
    "id": "collateral",
    "label": "Marketing Collateral",
    "title": "Marketing Collateral",
    "blurb": "Stationery, flyers, brochures and print-ready designs.",
    "plans": [
      {
        "name": "Startup",
        "price": "$99",
        "per": "",
        "popular": false,
        "features": [
          "2 Stationery Design Set",
          "FREE Fax Template",
          "Print Ready Formats",
          "UNLIMITED Revisions",
          "100% Satisfaction Guarantee",
          "100% Money Back Guarantee *"
        ]
      },
      {
        "name": "Classic",
        "price": "$199",
        "per": "",
        "popular": true,
        "features": [
          "2 Stationery Design Set",
          "UNLIMITED Revisions",
          "Flyer Design",
          "Brochure Design (Bi-fold/Tri-fold)",
          "100% Satisfaction Guarantee",
          "100% Money Back Guarantee *"
        ]
      },
      {
        "name": "Premium",
        "price": "$399",
        "per": "",
        "popular": false,
        "features": [
          "2 Stationery Design Set",
          "Packaging Design",
          "UNLIMITED Revisions",
          "T-Shirt Design",
          "100% Satisfaction Guarantee",
          "100% Money Back Guarantee *"
        ]
      }
    ]
  },
  {
    "id": "seo",
    "label": "SEO",
    "title": "SEO",
    "blurb": "Monthly SEO plans to help you get found on Google.",
    "plans": [
      {
        "name": "Starter",
        "price": "$199",
        "per": "/month",
        "popular": false,
        "features": [
          "Website SEO Audit",
          "Keyword Research (Up to 10 Keywords)",
          "On-Page SEO Optimization",
          "Meta Titles & Descriptions",
          "Image Optimization",
          "XML Sitemap & Robots.txt Review",
          "Google Search Console Setup",
          "Monthly Performance Report"
        ]
      },
      {
        "name": "Business",
        "price": "$499",
        "per": "/month",
        "popular": true,
        "features": [
          "Everything in Starter SEO",
          "Keyword Research (Up to 30 Keywords)",
          "Technical SEO Optimization",
          "Internal Linking Strategy",
          "Content Optimization",
          "Local SEO",
          "Competitor Analysis",
          "Basic Link Building",
          "Monthly SEO Strategy Updates",
          "Detailed Monthly Reporting"
        ]
      },
      {
        "name": "Premium",
        "price": "$999",
        "per": "/month",
        "popular": false,
        "features": [
          "Everything in Business SEO",
          "Keyword Research (Up to 50 Keywords)",
          "Advanced Technical SEO",
          "SEO Strategy & Competitor Monitoring",
          "High-Quality Link Building",
          "SEO-Optimized Internal Blog Writing",
          "SEO Optimization for Service & Product Pages",
          "Content Strategy & On-Page Content Optimization",
          "Priority Support",
          "Ongoing SEO Consultation"
        ]
      }
    ]
  },
  {
    "id": "copy",
    "label": "Copywriting",
    "title": "Creative Copywriting",
    "blurb": "Professional website copy, blog posts and articles.",
    "plans": [
      {
        "name": "Basic",
        "price": "$129",
        "per": "",
        "popular": false,
        "features": [
          "1 Page Professional Copywriting Service",
          "Creative & Well-Written by 1 Professional Copywriter",
          "Industry Specified Expert Copywriter",
          "300 Words Per Page",
          "5 Revisions",
          "3 to 4 Business Days Rotation",
          "According To Your Exact Requirements",
          "Proofing by our in-house experts",
          "100% Ownership Rights",
          "100% Original Content",
          "100% Approval Assurance",
          "30 Days Refund Warranty *"
        ]
      },
      {
        "name": "Blog Writing",
        "price": "$129",
        "per": "",
        "popular": true,
        "features": [
          "1 Creative, Fresh & Well-Written Blog",
          "By 1 Professional Blogwriter",
          "Industry Specified Expert Blogwriter",
          "300-500 Words Per Page",
          "3 to 5 Business Days Rotation",
          "5 Revisions",
          "According To Your Exact Requirements",
          "Written on Your Specified Topic/Keyword",
          "Proofing by our in-house experts",
          "Free Submission on any article marketing directories /blog (If required)",
          "SEO friendly – Your keyword(s) will be placed in the title, the first & last paragraphs and throughout the web copy in a natural and fluent manner",
          "100% Ownership Rights",
          "100% Original Content",
          "100% Approval Assurance",
          "30 Days Refund Warranty *"
        ]
      },
      {
        "name": "Article",
        "price": "$149",
        "per": "",
        "popular": false,
        "features": [
          "1 Creative, Fresh & Well-Written Article",
          "By 1 Professional Copywriter",
          "Industry Specified Expert Copywriter",
          "400 Words Per Page",
          "3 to 5 Business Days Rotation",
          "5 Revisions",
          "According To Your Exact Requirements",
          "Written on Your Specified Topic/Keyword",
          "Proofing by our in-house experts",
          "Free Submission on any article marketing directories /blog (If required)",
          "SEO friendly – Your keyword(s) will be placed in the title, the first & last paragraphs and throughout the web copy in a natural and fluent manner",
          "100% Ownership Rights",
          "100% Original Content",
          "100% Approval Assurance",
          "30 Days Refund Warranty *"
        ]
      }
    ]
  }
];

/** The all-in-one bundle shown under every tab on the live site. */
export const COMBO_BUNDLE = {
  name: 'All In One Combo Package',
  tagline: 'Ultimate value for start-ups and brands',
  price: '$5,999',
  was: '$10,200',
  groups: [
    { title: 'Website Design', items: ['Unlimited pages, 100% custom design', 'Custom made, interactive, dynamic & high-end design', 'Customized WordPress & PHP development', 'Interactive sliding banners', 'Up to 15 custom made banner designs', '15 stock images', 'Unlimited revisions', 'Special hover effects', 'Content Management System', 'Online appointment / booking / scheduling', 'Online payment integration', 'Multi-lingual', 'Custom dynamic forms', 'Signup area', 'Search bar', 'Live social feed integration', 'Mobile responsive', 'FREE 12 months domain name', 'FREE 12 months hosting', 'Up to 5 professional email IDs', 'Google friendly sitemap', 'Search engine submission', 'Complete W3C certified HTML', 'Award winning designers & developers', 'Complete deployment'] },
    { title: 'Logo Design', items: ['Unlimited logo design ideas', 'By 6 award winning designers', 'Free icon design', 'Unlimited revisions', '2 to 3 business days TAT'] },
    { title: 'Social Media Page Design', items: ['Facebook banner', 'Twitter banner', 'Google+ banner', 'YouTube banner', 'LinkedIn banner'] },
    { title: 'Stationery Design', items: ['Letterhead design', 'Business card design', 'Envelope design', 'Email signature', 'Electronic letterhead', 'Invoice design', 'Flyer / brochure', 'Company profile', 'T-shirt design', 'Signage design'] },
    { title: '60 Seconds 2D Video', items: ['Script writing', 'Storyboard', 'Voice over', 'Animation with sound'] },
    { title: 'SEO (3 Months)', items: ['10 keywords', 'Off-site optimization', 'Link building', 'Social bookmarking', 'Basic analytics', 'Competition analysis', 'Keyword research'] },
    { title: 'Also included', items: ['Logo source files', 'Website source files', 'Dedicated project manager', '100% ownership rights', '100% satisfaction', '100% money back guarantee'] },
  ],
};
