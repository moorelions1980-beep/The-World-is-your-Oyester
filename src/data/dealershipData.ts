export interface PillarItem {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export type CreditPathwayId =
  | 'prime-720'
  | 'rebuilding-600'
  | 'sub-500'
  | 'bankruptcy-ch7-13';

export interface CreditPathway {
  id: CreditPathwayId;
  label: string;
  scoreRange: string;
  headline: string;
  description: string;
  timelineNote: string;
  approvalFocus: string;
  requirements: string[];
}

export interface HistoryBulletGroup {
  era: string;
  title: string;
  bullets: string[];
}

export interface CustomerPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface TestimonialItem {
  quote: string;
  paragraphs?: string[];
  name: string;
  source: string;
  isFeaturedLong?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTACT_INFO = {
  companyFull: 'Woody Family Cars · A Local Family Dealership',
  companyShort: 'Woody Family Cars',
  advisorName: 'Manny Lopez',
  advisorTitle: 'Senior Auto & Special Finance Specialist · 43 Years Experience',
  experienceYears: 43,
  phoneDisplay: '(405) 401 7768',
  phoneRaw: '(405) 401 7768',
  phoneHref: 'tel:+14054017768',
  email: 'mlopez@woodyford.com',
  emailHref: 'mailto:mlopez@woodyford.com',
  creditAppUrl: 'https://woodyfamilycars.com/finance',
  woodyFordUrl: 'https://www.woodyford.com',
  serviceArea: 'Moore, OK & Madill, Oklahoma · Woody Family Cars & Woody Ford Network',
  hours: 'Mon – Sat, 9:00 AM – 7:00 PM (Call or Text Manny Directly)',
};

export const WOODY_FORD_HISTORY: HistoryBulletGroup[] = [
  {
    era: '1920 – 1933',
    title: '1920 Transition · Official Ford Dealership Roots',
    bullets: [
      'In 1920, John L. Woody bought out his partner’s share of the business and building in Madill, converting it into an official Ford dealership.',
      'John L. Woody ran the operation alongside his son, Leonard Woody, establishing a family reputation built on honesty and personal trust.',
      'Father and son operated the dealership together in Madill until John L. Woody’s passing in 1933.',
    ],
  },
  {
    era: '1933 – Wartime',
    title: 'Notable Moments in Madill History',
    bullets: [
      'In 1933, a brand-new Ford Coupe bought by a local doctor from the dealership was stolen at gunpoint by Bonnie and Clyde and later crashed in the Red River.',
      'Owner Leonard Woody was also called to active duty in World War, answering the call to serve while the dealership remained rooted in the community.',
      'Today, as a local family-owned dealership with Ford roots, a handshake still means something to us—continuing across Woody Ford (www.woodyford.com) and Woody Family Cars.',
    ],
  },
];

export const CUSTOMER_DELIVERY_PHOTOS: CustomerPhoto[] = [
  {
    src: '/assets/aistudio/c1_9ad1511c.jpg',
    alt: 'Happy customers standing beside their black Kia sedan at Woody Family Cars',
    title: 'Real Families Moving Forward',
    caption: 'Dependable commuter cars ready for every budget.',
  },
  {
    src: '/assets/aistudio/c2_80901337.jpg',
    alt: 'Smiling customers outside Woody Family Cars with Dodge Chargers and pickup truck',
    title: 'Woody Family Cars Showroom',
    caption: 'Cars, SUVs & trucks with warm, straight-up service.',
  },
  {
    src: '/assets/aistudio/c3_abc0f20b.webp',
    alt: 'Happy couple holding keys in front of their car under the Woody Family Cars sign',
    title: 'Welcome to the Family',
    caption: '43 years of Manny Lopez helping buyers drive home happy.',
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: '43 Years of Personal Guidance',
    summary:
      'Manny Lopez brings 43 years of automotive and financing experience to your corner—listening to your story, respecting your budget, and matching you with the right lender whether your credit is 720+ or sub-500.',
    highlights: [
      '43 years helping Oklahoma neighbors and families drive with confidence',
      'Speak directly with Manny Lopez at (405) 401 7768—no call centers',
      'Rooted in Woody Family Cars (Moore, OK) & Woody Ford (Madill, OK)',
    ],
  },
  {
    number: '02',
    title: 'All Credit Welcome: 720+ to Sub-500',
    summary:
      'Life happens, and no two buyers have the same credit report. From top-tier 720+ bank rates to bruised credit, sub-500 scores, and open bankruptcy, everyone gets treated like family.',
    highlights: [
      'Competitive prime bank & credit union rates for 720+ credit scores',
      'Warm, judgment-free second-chance approvals for 500–699 & sub-500',
      'Experienced Chapter 7 & Chapter 13 trustee support when needed',
    ],
  },
  {
    number: '03',
    title: 'Cars, SUVs & Trucks Ready to Drive',
    summary:
      'Whether you need a fuel-saving commuter car, a comfortable family SUV, or a hard-working pickup truck, every vehicle is inspected, cleanly presented, and priced honestly.',
    highlights: [
      'Quality selection of Cars, Family SUVs, and Work-Ready Trucks',
      'Full mechanical inspection and clear vehicle history upfront',
      'Written out-the-door numbers with zero surprise add-ons',
    ],
  },
  {
    number: '04',
    title: 'A Handshake That Still Means Something',
    summary:
      'Buying a vehicle shouldn’t feel cold, rushed, or stressful. We take the time to explain every option in plain English so you drive off feeling proud of your deal.',
    highlights: [
      'Payments reported to major credit bureaus to build or strengthen credit',
      'Flexible down payment and fair trade-in appraisals',
      'Friendly local family support before, during, and long after the sale',
    ],
  },
];

export const CREDIT_PATHWAYS: CreditPathway[] = [
  {
    id: 'prime-720',
    label: '720+ Strong Credit',
    scoreRange: '720+ Credit Score',
    headline: 'Low prime rates, fast approvals, and zero dealership runaround',
    description:
      'If you have worked hard to build 720+ credit, you deserve transparent pricing, competitive national bank and credit union financing, and a relaxed family experience without hours spent in a finance office.',
    timelineNote: 'Same-day funding · Competitive prime rates',
    approvalFocus: 'Best available lender rate + clean trade-in value',
    requirements: [
      'Access to major national banks and local Oklahoma credit unions',
      'Upfront, transparent out-the-door pricing with zero hidden fees',
      'Quick, low-stress paperwork handled directly with Manny',
    ],
  },
  {
    id: 'rebuilding-600',
    label: '550 – 719 Rebuilding Credit',
    scoreRange: '550 – 719 Credit Score',
    headline: 'Comfortable payments designed to lift your credit score higher',
    description:
      'Whether you have a few past bumps, high balances, or limited credit history, Manny’s 43 years of lender relationships help secure fair terms that fit your monthly paycheck and build positive momentum.',
    timelineNote: 'Flexible terms · Reports to all 3 bureaus',
    approvalFocus: 'Income stability + comfortable monthly budget',
    requirements: [
      'Recent paystubs or verifiable monthly household income',
      'Valid driver’s license and current proof of residence',
      'On-time payments reported monthly to Equifax, Experian & TransUnion',
    ],
  },
  {
    id: 'sub-500',
    label: 'Sub-500 Fresh Start',
    scoreRange: 'Sub-500 Credit Score',
    headline: 'Real approvals for sub-500 credit—no judgment, just solutions',
    description:
      'Turned down elsewhere because of a sub-500 score, past repossession, or medical bills? We look at who you are today—your job, your family’s needs, and a dependable car, SUV, or truck you can comfortably afford.',
    timelineNote: 'Same-day review · Real people, not algorithms',
    approvalFocus: 'Current paycheck + steady residence',
    requirements: [
      'Last 30 days of paystubs or verifiable steady income',
      'Driver’s license and proof of address (utility bill or lease)',
      'Flexible down payment or trade-in options structured around your budget',
    ],
  },
  {
    id: 'bankruptcy-ch7-13',
    label: 'Chapter 7 & Chapter 13',
    scoreRange: 'Open or Discharged Bankruptcy',
    headline: 'Smooth Chapter 7 & Chapter 13 trustee approvals handled with care',
    description:
      'Need a reliable vehicle during an open Chapter 7, an active Chapter 13 plan, or after discharge? With 43 years in the business, Manny prepares clean, itemized Buyer’s Orders for your attorney and pairs you with fresh-start lenders.',
    timelineNote: 'Trustee packet prepared in 1 business day',
    approvalFocus: 'Attorney/trustee packet + steady income',
    requirements: [
      'Itemized Buyer’s Order formatted for your Chapter 13 attorney & trustee',
      'Chapter 7 approvals available right after your 341 meeting or discharge',
      'Reliable Cars, SUVs & Trucks priced to satisfy lender & trustee guidelines',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "The salespeople are AWESOME! No fuss no hassle. They made our purchase of a 2022 Explorer the best experience I've ever had with a dealership, hands down. Financing went through even with my low credit score. I will definitely purchase another vehicle there. And free oil changes for life!! Go check these guys out!",
    name: 'Justin S.',
    source: 'Google Reviews',
  },
  {
    quote:
      'Woody Ford is an awesome place to go when looking for a used or a new vehicle. Their sales team members will push to make sure you have the absolute best experience and leave a happy customer. 100% would recommend to anyone looking to get a vehicle.',
    name: 'Piper L.',
    source: 'Google Reviews',
  },
  {
    quote:
      'Great people to work with. They will make your car buying experience the best you ever had. Always on top of answering all your questions and needs.',
    name: 'Don J.',
    source: 'Google Reviews',
  },
  {
    quote:
      'We had the best experience! Super quick. They handled everything while we went on about our weekend and even stayed late so we could swing by and pick up our new Explorer!!',
    name: 'Shelby B.',
    source: 'Google Reviews',
  },
  {
    quote:
      'Easiest and best car buying experience EVER!! I knew that I wanted a particular truck, and they found exactly what I wanted. Our salesperson was the best! He genuinely wanted the best for us. They were very competitive on pricing and gave a good amount for our trade in. Owner and finance department were great as well! Super friendly!',
    name: 'Lindsey C.',
    source: 'Google Reviews',
  },
  {
    quote:
      'Best customer service I have ever received. They scheduled my oil change appointment. My car was picked up exactly when scheduled by two very nice gentlemen. My oil change was completed promptly and they communicated with me throughout the process. My car was returned promptly and my day was never interrupted. Excellent customer service and attention to detail in keeping my expedition safe for driving with my family.',
    name: 'Crissy S.',
    source: 'Google Reviews',
  },
  {
    quote:
      "After numerous disappointing experiences with dealerships in Tulsa, I decided to expand my search and was willing to travel to find the right vehicle. I found exactly what I was looking for at Woody Ford. Working with my salesman was amazing. He was kind, responsive, and very accommodating to my requests for pictures, videos, and information since I wasn't local. Everything was provided with transparency, including pricing.",
    paragraphs: [
      "After numerous disappointing experiences with dealerships in Tulsa, I decided to expand my search and was willing to travel to find the right vehicle. I found exactly what I was looking for at Woody Ford. Working with my salesman was amazing. He was kind, responsive, and very accommodating to my requests for pictures, videos, and information since I wasn't local. Everything was provided with transparency, including pricing.",
      "I was confident that this was going to be a great experience prior to making the 2+ hour trip to Madill, and I was right. I traveled with some family and when I got to the dealership, the car I was interested in was ready to go right out in front. He was right there, answering any other questions we had, and he let me and my family take it for an extended test-drive and inspection with just us in the vehicle. Madill is a great area for test-driving cars, as you get the stop-and-go city feel, but the roads open up to highway speeds in just about every direction. He made purchasing the car very easy -- he was clear and explained everything in detail, and the entire purchase process took less than 30 minutes.",
      "I felt confident with my purchase, and it was hands down the best experience I've ever had buying a car. While I'm hoping the vehicle I purchased lasts me a VERY long time, I wouldn't hesitate to recommend that others make the trip to Woody Ford for any vehicles they may be interested in… five stars!",
    ],
    name: 'KAC',
    source: 'Google Reviews',
    isFeaturedLong: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you really work with all credit scores, from 720+ down to sub-500?',
    answer:
      'Yes! Because we partner with national prime banks, local credit unions, and specialized fresh-start lenders, we help 720+ buyers lock in great rates, help rebuilding buyers get comfortable payments, and help sub-500 buyers get approved without judgment.',
  },
  {
    question: 'Can I get a loan during Chapter 13?',
    answer:
      'Yes. You can finance a car, SUV, or truck while in an active Chapter 13 bankruptcy with approval from your Chapter 13 trustee or bankruptcy court. With 43 years of experience, Manny Lopez prepares an itemized, trustee-compliant Buyer’s Order and payment worksheet for your attorney so your approval goes smoothly.',
  },
  {
    question: 'What documents do I need to bring?',
    answer:
      'Please bring your valid driver’s license, your most recent 30 days of paystubs (or verifiable income documentation), and current proof of residence (such as a utility bill or lease). If you are in an active or recent bankruptcy, also bring your 341 meeting notice, case number, trustee letter, or discharge order.',
  },
  {
    question: 'How does Manny’s 43 years of experience help my approval?',
    answer:
      'Experience matters most when matching your exact credit profile—whether 720+, rebuilding, sub-500, or bankruptcy—with the right bank and vehicle. With 43 years in the car business, Manny knows how to structure an honest, comfortable approval without wasting your time.',
  },
  {
    question: 'Do you carry Cars, SUVs, and Pickup Trucks?',
    answer:
      'Yes. Across our Moore, OK and Madill, Oklahoma family network, we offer dependable commuter cars, roomy family SUVs, and work-ready pickup trucks. Call or text Manny directly at (405) 401 7768 or email mlopez@woodyford.com to find the right fit.',
  },
  {
    question: 'Will financing here help build or rebuild my credit score?',
    answer:
      'Yes. Consistent, on-time payments on your auto loan are reported monthly to Experian, Equifax, and TransUnion—helping sub-500 and rebuilding buyers strengthen their credit score over time.',
  },
];
