export const SERVICE_CATEGORIES = [
  {
    slug: 'branding-graphic-design',
    title: 'Branding & Graphic Design',
    shortTitle: 'Branding',
    image: '/images/branding-studio.jpg',
    imageAlt: 'Minimalist corporate stationery, visiting cards, and embossed brochure mockup',
    tagline: 'Distinctive brand marks and print stationery built for everyday recognition.',
    description:
      'We design logos, brochures, pamphlets, and visiting cards that stay crisp across storefronts, print collateral, and screens.',
    iconName: 'Palette',
    accent: '#FF5A36',
    services: [
      {
        name: 'Logo Design',
        description:
          'Scalable brand marks delivered in vector and web formats.',
      },
      {
        name: 'Brochure Design',
        description:
          'Structured multi-fold corporate and product brochures.',
      },
      {
        name: 'Pamphlet Design',
        description:
          'Focused promotional flyers for launches and local campaigns.',
      },
      {
        name: 'Visiting Card Design',
        description:
          'Clean print business cards with balanced typography.',
      },
    ],
    benefits: [
      'Consistent typography and color across print and digital files',
      'Press-ready CMYK PDFs alongside editable vector masters',
      'Layouts verified for legibility at real print sizes',
      'Responsive concept and pre-press revisions',
    ],
    examples: [
      {
        title: 'Identity & Stationery Sheet',
        type: 'Demo Specimen',
        caption: 'Logo lockup, visiting card layout, and type scale.',
      },
      {
        title: 'Product Brochure Grid',
        type: 'Demo Specimen',
        caption: 'Three-panel print layout with clean content hierarchy.',
      },
    ],
  },
  {
    slug: 'printing-signage',
    title: 'Printing & Signage',
    shortTitle: 'Print & Signage',
    image: '/images/print-signage.jpg',
    imageAlt: 'Contemporary architectural storefront fascia board and outdoor display banner',
    tagline: 'Readable storefront boards and large format prints built for street visibility.',
    description:
      'From fascia boards and flex banners to digital signage and outdoor materials, we manage artwork layout through print preparation.',
    iconName: 'Printer',
    accent: '#006DB6',
    services: [
      {
        name: 'Banner Design',
        description:
          'High contrast event and retail banners laid out for distance reading.',
      },
      {
        name: 'Boards',
        description:
          'Shopfront fascia boards, directional panels, and office nameboards.',
      },
      {
        name: 'Flex Printing',
        description:
          'Large format prints prepared for campaigns, expos, and storefronts.',
      },
      {
        name: 'Digital Signage',
        description:
          'Screen-formatted visuals for lobbies and commercial displays.',
      },
      {
        name: 'Outdoor Advertising Materials',
        description:
          'Hoardings, standees, and field collateral scaled cleanly.',
      },
    ],
    benefits: [
      'Pre-press checks for bleed, margins, and viewing distance',
      'Mindful production planning to limit material waste',
      'Single handoff from graphic artwork to finished print',
      'Materials suited for indoor lobbies and outdoor weather',
    ],
    examples: [
      {
        title: 'Storefront Fascia Board',
        type: 'Demo Specimen',
        caption: 'High contrast shopfront board tested for street legibility.',
      },
      {
        title: 'Outdoor Standee & Banner',
        type: 'Demo Specimen',
        caption: 'Large format promotional layout with clean safe zones.',
      },
    ],
  },
  {
    slug: 'digital-solutions',
    title: 'Digital Solutions',
    shortTitle: 'Digital',
    image: '/images/digital-web.jpg',
    imageAlt: 'Laptop and smartphone displaying a clean responsive business website interface',
    tagline: 'Fast websites and focused search and social campaigns.',
    description:
      'We build responsive websites and run SEO, SMO, and digital marketing campaigns that help customers find your business.',
    iconName: 'Globe',
    accent: '#0F766E',
    services: [
      {
        name: 'Website Design & Development',
        description:
          'Responsive business websites built with clean structure and speed.',
      },
      {
        name: 'SEO',
        description:
          'Technical and local search optimization for organic visibility.',
      },
      {
        name: 'SMO',
        description:
          'Coordinated social profiles and visual templates across platforms.',
      },
      {
        name: 'Digital Marketing',
        description:
          'Targeted campaigns built around inquiries and measurable reach.',
      },
    ],
    benefits: [
      'Mobile-first pages tuned for fast cellular loading',
      'Semantic HTML and structured metadata for search engines',
      'Unified visual presence across web and social feeds',
      'Clear reporting on inquiries and campaign reach',
    ],
    examples: [
      {
        title: 'Responsive Service Website',
        type: 'Demo Specimen',
        caption: 'Desktop and mobile interface pairing clear services with CTAs.',
      },
      {
        title: 'Search & Social Presence Kit',
        type: 'Demo Specimen',
        caption: 'Coordinated search snippets and social feed templates.',
      },
    ],
  },
  {
    slug: 'technology-solutions',
    title: 'Technology Solutions',
    shortTitle: 'Technology',
    image: '/images/tech-software.jpg',
    imageAlt: 'Tablet and smartphone displaying a clean software dashboard and mobile app interface',
    tagline: 'Mobile apps and custom software built around daily operations.',
    description:
      'We design and build Android apps, customer portals, and tailored business software when generic tools are not enough.',
    iconName: 'Cpu',
    accent: '#4F46E5',
    services: [
      {
        name: 'Mobile Application Development',
        description:
          'Practical mobile apps for customer booking, tracking, and field teams.',
      },
      {
        name: 'Software Development',
        description:
          'Custom web portals, workflow tools, and API integrations.',
      },
    ],
    benefits: [
      'Modular architecture built for long-term maintenance',
      'Wireframes and user flows reviewed before coding',
      'Validated APIs and reliable database storage',
      'Post-launch support and straightforward onboarding',
    ],
    examples: [
      {
        title: 'Service Mobile App UI',
        type: 'Demo Specimen',
        caption: 'Focused mobile screens for requests and status updates.',
      },
      {
        title: 'Operations Web Portal',
        type: 'Demo Specimen',
        caption: 'Structured dashboard for team workflows and records.',
      },
    ],
  },
  {
    slug: 'media-production',
    title: 'Media Production',
    shortTitle: 'Media',
    image: '/images/media-video.jpg',
    imageAlt: 'Minimalist studio cinema camera and reference monitor displaying a commercial video frame',
    tagline: 'Focused business video promos for websites and social feeds.',
    description:
      'We produce short promotional videos and explainer edits formatted for web headers, WhatsApp sharing, and social reels.',
    iconName: 'Video',
    accent: '#D97706',
    services: [
      {
        name: 'Business Video Promotions',
        description:
          'Short brand promos, explainers, and social video edits.',
      },
    ],
    benefits: [
      'Concise scripts that present your offer within seconds',
      'Delivered in widescreen and vertical social aspect ratios',
      'Readable captions and branded end cards',
      'Fast turnarounds for seasonal promotions and launches',
    ],
    examples: [
      {
        title: 'Service Explainer Cut',
        type: 'Demo Specimen',
        caption: '60 second structured storyboard with captions and end card.',
      },
      {
        title: 'Vertical Social Promo',
        type: 'Demo Specimen',
        caption: 'Mobile video cut formatted for reels and messaging.',
      },
    ],
  },
];

export const ALL_SERVICE_NAMES = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.services.map((s) => `${cat.shortTitle}: ${s.name}`)
);
