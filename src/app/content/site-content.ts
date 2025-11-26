export interface StickyCardData {
  label: string;
  targetId: string;
  caption?: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  description: string;
  missionNote: string;
  callToActions: {
    label: string;
    href: string;
    variant: 'solid' | 'ghost';
  }[];
  metrics: { label: string; value: string }[];
}

export interface StoryBlock {
  title: string;
  body: string;
}

export interface StepItem {
  title: string;
  detail: string;
}

export interface ResourceLink {
  title: string;
  description: string;
  href: string;
  tag: string;
}

export interface Milestone {
  label: string;
  timeline: string;
  detail: string;
}

export interface TeamMember {
  name: string;
  role: string;
  funNote: string;
  bio: string;
  photo: string;
  socials: { label: string; url: string }[];
}

export interface SiteContent {
  hero: HeroContent;
  stickyBoard: StickyCardData[];
  need: StoryBlock[];
  solution: StoryBlock[];
  impact: StoryBlock[];
  story: StoryBlock[];
  howItWorks: StepItem[];
  trustSignals: {
    partners: string[];
    advisors: string[];
    recognitions: string[];
  };
  team: TeamMember[];
  roadmap: Milestone[];
  updates: StoryBlock[];
  join: {
    invitation: string;
    targetAmount: string;
    bankNote: string;
    donateLink: string;
    partnerLink: string;
  };
  resources: {
    researchLibrary: ResourceLink[];
    guidelineShelf: ResourceLink[];
    communityCorner: ResourceLink[];
    mapEmbedUrl: string;
  };
  socials: {
    label: string;
    href: string;
  }[];
  contactEmail: string;
  newsletterCta: string;
  legalNote: string;
}

export const siteContent: SiteContent = {
  hero: {
    title: 'INNOHEZA',
    subtitle: 'Making the world a healthy, gentle space for mothers.',
    description:
      'INNOHEZA is a Rwanda-born, women-led medtech studio building compassionate tools that stop postpartum hemorrhage before it steals another life. We began life inside the University of Global Health Equity (UGHE) during the East Africa Biodesign Fellowship, and we continue as a community of doers focused on need-driven innovation.',
    missionNote: 'Need ➜ Insight ➜ Tech ➜ Scale',
    callToActions: [
      {
        label: 'Donate to the INHZ Bank Account',
        href: 'mailto:finance@inhz.org?subject=INHZ%20Donation%20Support',
        variant: 'solid',
      },
      {
        label: 'Join the Build Circle',
        href: '#join',
        variant: 'ghost',
      },
    ],
    metrics: [
      { label: 'Mothers we fight for each year', value: '100k' },
      { label: 'Families kept whole', value: '500k+' },
      { label: 'Health costs avoided', value: '$825M' },
    ],
  },
  stickyBoard: [
    { label: 'Team', targetId: 'team', caption: 'Puzzle pieces of doers' },
    { label: 'About us', targetId: 'story', caption: 'Spin-out from UGHE' },
    { label: 'Need', targetId: 'need', caption: 'Bleeding must stop' },
    { label: 'Solution', targetId: 'solution', caption: 'Gentle suction kit' },
    { label: 'Roadmap', targetId: 'roadmap', caption: 'Milestones & partners' },
    { label: 'Updates', targetId: 'updates', caption: 'What is fresh' },
    { label: 'Join us', targetId: 'join', caption: 'Invest • donate • collab' },
    { label: 'Impact', targetId: 'impact', caption: 'Lives, systems, trust' },
    { label: 'Resources', targetId: 'resources', caption: 'Guides & research' },
    { label: 'Community', targetId: 'resources', caption: 'Stories & map' },
  ],
  need: [
    {
      title: 'Mothers are still bleeding out after birth.',
      body: 'In Sub-Saharan Africa a mother can lose her whole blood volume in 10 minutes during postpartum hemorrhage. When the uterus fails to contract (uterine atony) the bleeding simply will not stop.',
    },
    {
      title: 'Care teams lack calm tools.',
      body: 'Rural maternity wards get improvised kits or nothing at all. Without simple suction-and-compression devices, nurses rely on manual massage, prayers, and luck.',
    },
  ],
  solution: [
    {
      title: 'Think of the uterus as a balloon full of water.',
      body: 'Our uterine suction tamponade (UST) kit pairs a soft balloon catheter with a one-way straw that gently removes blood while pressing the uterus from within.',
    },
    {
      title: 'Designed for the realities of district hospitals.',
      body: 'No electricity, no fancy monitors—just a sterile kit, an illustrated quick guide, and a reusable hand pump that can be cleaned in minutes.',
    },
  ],
  impact: [
    {
      title: 'By 2030 we aim to save 100k mothers every single year in Africa.',
      body: 'Each life saved keeps grandparents, partners, and children together, and keeps health systems from collapsing under emergency referrals.',
    },
    {
      title: '$825M in health-system savings.',
      body: 'Avoided surgeries, shorter admissions, and a medtech ecosystem that is proudly African-led.',
    },
    {
      title: 'Maternal mortality rates drop because respectful tech earns trust.',
      body: 'When clinicians trust the kit, communities trust the facility, and policy makers invest in scale.',
    },
  ],
  story: [
    {
      title: 'Origin story',
      body: 'Three fellows—Bert, Banti, and Salcia—kept sketching sticky notes late into the UGHE Biodesign nights. Their question: “How do we make the world a safer space for mothers?”',
    },
    {
      title: 'Values',
      body: 'Need-driven innovation, African creativity without stereotypes, and mother-first decision making. We prototype with midwives, not in closed labs.',
    },
  ],
  howItWorks: [
    {
      title: '1. Assess & insert',
      detail: 'Midwife inserts the soft balloon into the uterus while a colleague primes the suction straw.',
    },
    {
      title: '2. Gentle suction',
      detail: 'Blood exits through the straw, reducing pressure while signaling how much fluid is lost.',
    },
    {
      title: '3. Tactile feedback',
      detail: 'As the balloon collapses, the uterus responds by contracting and clamping its vessels.',
    },
    {
      title: '4. Monitor & celebrate',
      detail: 'Illustrated cue cards keep the team in sync, and once bleeding stops the balloon is removed.',
    },
  ],
  trustSignals: {
    partners: [
      'UGHE East Africa Biodesign',
      'Rwanda Biomedical Center',
      'Partners In Health',
      'WHO PPH Network',
    ],
    advisors: [
      'Dr. Claudine Uwera – OBGYN, Kigali',
      'Dr. James Booker – Maternal Health Policy',
      'Imani Karekezi – Health Systems Financing',
    ],
    recognitions: [
      'Africa Innovates for SDGs finalist',
      'Grand Challenges Women in Tech cohort',
      'IFC Health Impact Circle member',
    ],
  },
  team: [
    {
      name: 'Bert',
      role: 'Design Engineer',
      funNote: 'turns napkin sketches into manufacturable kits.',
      bio: 'Bert leads rapid prototyping at INNOHEZA, translating doodles into production-ready uterine suction kits that can be made locally.',
      photo: 'assets/team/bert.svg',
      socials: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/bert-creates' },
        { label: 'Twitter', url: 'https://twitter.com/inhz' },
      ],
    },
    {
      name: 'Banti',
      role: 'Clinical Lead',
      funNote: 'midwife whisperer & simulation coach.',
      bio: 'Banti co-designs every step with midwives and runs tactile simulations that keep moms safe during postpartum emergencies.',
      photo: 'assets/team/banti.svg',
      socials: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/banti-clinical' },
        { label: 'Instagram', url: 'https://www.instagram.com/inhz.studio' },
      ],
    },
    {
      name: 'Salcia',
      role: 'Ops & Partnerships',
      funNote: 'hunts for bold collaborators.',
      bio: 'Salcia builds the ecosystem around the tech—banking partners, ministries, and community storytellers who carry INNOHEZA forward.',
      photo: 'assets/team/salcia.svg',
      socials: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/salcia-builds' },
        { label: 'Email', url: 'mailto:hello@inhz.org' },
      ],
    },
    {
      name: 'Many more',
      role: 'Community of builders',
      funNote: 'regulators, moms, fellows, and believers.',
      bio: 'Advisors, regulators, district champions, and mothers themselves shape how we listen and improve.',
      photo: 'assets/team/community.svg',
      socials: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/company/inhz' },
      ],
    },
  ],
  roadmap: [
    {
      label: 'Pilot 01',
      timeline: 'Q1–Q2 2026',
      detail: 'Regulatory greenlight in Rwanda + five district hospital pilots with 200 kits.',
    },
    {
      label: 'Pilot 02',
      timeline: 'Q3–Q4 2026',
      detail: 'Cross-border validation with Ugandan and Kenyan referral sites; submit WHO PQ dossier.',
    },
    {
      label: 'Scale Sprint',
      timeline: '2027',
      detail: 'Build pay-partnerships with ministries, pooled procurement funds, and private maternity chains.',
    },
    {
      label: 'Impact Flywheel',
      timeline: '2028+',
      detail: 'Localized manufacturing + training academy so every postpartum ward has a calm toolkit.',
    },
  ],
  updates: [
    {
      title: 'Standards sprint',
      body: 'Clinical protocols aligned with Rwanda OBGYN society; checklist taped above every simulation bed.',
    },
    {
      title: 'TAMCIT demo day',
      body: 'Shared early suction data with the Tanzania Maternal & Child Innovation Tank—thumbs up emoji included.',
    },
    {
      title: 'AHTS showcase',
      body: 'African Health Tech Summit invited us to co-design a “bleeding dashboard” with district data teams.',
    },
    {
      title: 'Biz dev doodles',
      body: 'Donor conversations with Gates Foundation Africa Office and an angel syndicate aiming for $200k bridge.',
    },
  ],
  join: {
    invitation:
      'Partners, investors, clinicians, storytellers—help us co-create respectful maternal care.',
    targetAmount: '$1.5M raise (equipment + market entry)',
    bankNote: 'Wire ready: INHZ Maternal Innovation Account 045-001-987 at Equity Bank Rwanda.',
    donateLink: 'mailto:finance@inhz.org?subject=Donation%20Inquiry',
    partnerLink: 'mailto:hello@inhz.org?subject=Partnership%20with%20INHZ',
  },
  resources: {
    researchLibrary: [
      {
        title: 'WHO PPH Roadmap 2030',
        description: 'Global guidance on postpartum hemorrhage prevention and response.',
        href: 'https://www.who.int/publications/i/item/9789240067786',
        tag: 'Research',
      },
      {
        title: 'FIGO recommendations on uterine balloon tamponade',
        description: 'Clinical evidence behind suction + compression approaches.',
        href: 'https://www.figo.org',
        tag: 'Guideline',
      },
    ],
    guidelineShelf: [
      {
        title: 'Rwanda OBGYN PPH Protocol',
        description: 'Step-by-step actions for district hospitals.',
        href: 'https://www.rbc.gov.rw',
        tag: 'Protocol',
      },
      {
        title: 'Community Health Companion',
        description: 'Illustrated guide for postpartum danger signs.',
        href: 'https://www.moh.gov.rw',
        tag: 'Community',
      },
    ],
    communityCorner: [
      {
        title: 'Mama Esperance',
        description: 'Shared her story on how a calm midwife team saved her during delivery in Nyamagabe.',
        href: '#stories',
        tag: 'Story',
      },
      {
        title: 'Clinician voice note',
        description: '“The doodle manual made the ward feel like a studio.”',
        href: '#stories',
        tag: 'Voice note',
      },
    ],
    mapEmbedUrl:
      'https://ourworldindata.org/grapher/maternal-mortality?tab=map&stackMode=absolute',
  },
  socials: [
    { label: 'Twitter/X', href: 'https://twitter.com/inhz' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/inhz' },
    { label: 'YouTube', href: 'https://www.youtube.com/@inhz' },
    { label: 'Instagram', href: 'https://www.instagram.com/inhz.studio' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@inhz' },
  ],
  contactEmail: 'hello@inhz.org',
  newsletterCta: 'Receive sticky-note style progress letters every other month.',
  legalNote: '© 2025 INNOHEZA. All rights reserved. Registered in Kigali, Rwanda.',
};

