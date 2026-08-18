export type Project = {
    slug: string
    title: string
    tagline: string
    description: string
    stack: string[]
    category: 'web' | 'mobile' | 'backend' | 'wordpress'
    year: string
    featured: boolean
    liveUrl?: string
    githubUrl?: string
    coverImage: string
    highlights: string[]
  }
  
  export const projects: Project[] = [
    {
      slug: 'wanziesend',
      title: 'WanzieSend',
      tagline: 'WhatsApp Marketing SaaS for African Businesses',
      description: 'Production-grade multi-tenant SaaS platform enabling businesses to run WhatsApp marketing campaigns at scale. Built complete backend including campaign engine, credit billing system, template approval workflow, and webhook processing.',
      stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'Bull Queue', 'Docker'],
      category: 'backend',
      year: '2024',
      featured: true,
      coverImage: '/images/projects/wanziesend.png',
      highlights: [
        'Multi-tenant campaign management engine',
        'Credit billing and template approval workflow',
        'Meta Graph API and WhatsApp Business onboarding',
        'Docker deployment with GitHub Actions CI/CD',
      ],
    },
    {
      slug: 'egate',
      title: 'eGate',
      tagline: 'University of Buea Student Companion App',
      description: 'Full-featured Flutter student companion app covering timetable tracking, GPA calculator, 82,000+ course search, student marketplace with auction mechanics, and campus events.',
      stack: ['Flutter', 'Dart', 'Firebase', 'Supabase', 'SQLite', 'Three.js', 'Node.js'],
      category: 'mobile',
      year: '2023',
      featured: true,
      coverImage: '/images/projects/egate.png',
      highlights: [
        '82,000+ course records across 13 faculties',
        'Student marketplace with bidding mechanics',
        'Dual Firebase and Supabase auth with RLS',
        'FCM topic-based push notifications',
      ],
    },
    {
      slug: 'bitrocket',
      title: 'Bitrocket',
      tagline: 'Crypto Wallet with XAF and Mobile Money',
      description: 'Non-custodial crypto wallet targeting the Cameroonian market with XAF and mobile money integration, BIP39 wallet generation, AES-256 local encryption, and a tiered KYC system.',
      stack: ['Flutter', 'Dart', 'Riverpod', 'Moralis', 'Flutterwave', 'AES-256'],
      category: 'mobile',
      year: '2023',
      featured: true,
      coverImage: '/images/projects/bitrocket.png',
      highlights: [
        'BIP39 non-custodial wallet generation',
        'AES-256 local encryption',
        'MTN Mobile Money and Flutterwave integration',
        'Tiered KYC system with platform fee collection',
      ],
    },
    {
      slug: 'gively',
      title: 'Gively',
      tagline: 'Canadian Crowdfunding Platform Backend',
      description: 'Complete production backend rebuild for a Canadian crowdfunding platform. Resolved Stripe double-charge bugs, webhook idempotency failures, CORS misconfiguration, and rate limiting gaps.',
      stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Redis'],
      category: 'backend',
      year: '2024',
      featured: false,
      coverImage: '/images/projects/gively.png',
      highlights: [
        'Stripe double-charge race condition fix',
        'Webhook idempotency and session race condition',
        'CORS and rate limiting hardening',
        'Full Postman collection for client handoff',
      ],
    },
    {
      slug: 'njangi-saving',
      title: 'NjangiSaving',
      tagline: 'Tontine and Group Savings Platform',
      description: 'Web platform digitizing the traditional Njangi tontine model for the Cameroonian market with periodic contribution tracking, automated payout scheduling via Cron, and MTN Mobile Money integration.',
      stack: ['PHP', 'MySQL', 'MTN Mobile Money', 'Cron Jobs'],
      category: 'web',
      year: '2022',
      featured: false,
      coverImage: '/images/projects/njangi.png',
      highlights: [
        'Periodic contribution and payout tracking',
        'Automated Cron-based disbursement scheduling',
        'MTN Mobile Money integration',
        'Multi-group saving circle management',
      ],
    },
    {
      slug: 'authentic-braid',
      title: 'AuthenticBraid',
      tagline: 'Luxury Braiding Salon Website - Louisville KY',
      description: 'Cinematic editorial website for a luxury braiding salon. Dark/gold/cream design system with Framer Motion animations, styles carousel, and CTA components built to premium agency standard.',
      stack: ['Next.js', 'TypeScript', 'Framer Motion', 'TailwindCSS'],
      category: 'web',
      year: '2024',
      featured: false,
      coverImage: '/images/projects/authenticbraid.png',
      highlights: [
        'Cinematic dark/gold/cream design system',
        'Framer Motion scroll animations',
        'Styles carousel with dynamic CTA',
        'Mobile-first responsive implementation',
      ],
    },
    {
      slug: 'fotoshoot',
      title: 'fotoshoot.org',
      tagline: 'Photography Booking Platform - Minnesota',
      description: 'Photography booking platform for the Minnesota market with PHP/MySQL backend, Next.js frontend, GSAP scroll animations, 3D camera hero scene, and a full booking system.',
      stack: ['Next.js', 'PHP', 'MySQL', 'GSAP', 'Three.js'],
      category: 'web',
      year: '2023',
      featured: false,
      coverImage: '/images/projects/fotoshoot.png',
      highlights: [
        '3D camera hero scene with Three.js',
        'GSAP scroll-triggered animations',
        'PHP/MySQL booking backend',
        'Cinema-grade global loader',
      ],
    },
    {
      slug: 'rose-kukwa',
      title: 'Rose Kukwa Consulting',
      tagline: 'Professional Services and Event Center - Minnesota',
      description: 'Full WordPress website for a Minnesota-based consultant running professional services and an event center, with LatePoint booking and custom plugins for exact section requirements.',
      stack: ['WordPress', 'LatePoint', 'Custom Plugins', 'PHP'],
      category: 'wordpress',
      year: '2022',
      featured: false,
      coverImage: '/images/projects/rosekukwa.png',
      highlights: [
        'LatePoint consultation booking integration',
        'Custom plugins for site-specific sections',
        'Dual-service positioning for consulting and events',
        'Full client handoff and training',
      ],
    },
    {
      slug: 'community-connect',
      title: 'Community Connect Homecare',
      tagline: 'Homecare Services Online Presence',
      description: 'WordPress platform serving as the full online presence for an adult homecare services company, with booking tools, custom plugins, and hands-on team training for independent management.',
      stack: ['WordPress', 'Custom Plugins', 'Booking Tools', 'PHP'],
      category: 'wordpress',
      year: '2022',
      featured: false,
      coverImage: '/images/projects/communityconnect.png',
      highlights: [
        'Full online presence for homecare services',
        'Custom booking tool integration',
        'Team training for independent platform management',
        'Service-specific custom plugin development',
      ],
    },
  ]
  
  export const featuredProjects = projects.filter(p => p.featured)