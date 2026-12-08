export interface PillarItem {
  number: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface BankruptcyPathway {
  id: 'ch7-open' | 'ch13-trustee' | 'post-discharge';
  label: string;
  headline: string;
  description: string;
  timelineNote: string;
  approvalFocus: string;
  requirements: string[];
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
  companyFull: 'Woody Family Cars Bankruptcy Fair Dealings',
  companyShort: 'Woody Family Cars',
  advisorName: 'Manny Lopez',
  advisorTitle: 'Senior Bankruptcy Auto & Financing Specialist · 43 Years Experience',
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

export interface HistoryBulletGroup {
  era: string;
  title: string;
  bullets: string[];
}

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

export interface CustomerPhoto {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const CUSTOMER_DELIVERY_PHOTOS: CustomerPhoto[] = [
  {
    src: '/assets/aistudio/c1_9ad1511c.jpg',
    alt: 'Happy customers standing beside their black Kia sedan at Woody Family Cars',
    title: 'Real Families Moving Forward',
    caption: 'Dependable commuter sedans ready for a fresh start.',
  },
  {
    src: '/assets/aistudio/c2_80901337.jpg',
    alt: 'Smiling customers outside Woody Family Cars with Dodge Chargers and pickup truck',
    title: 'Woody Family Cars Showroom',
    caption: 'Cars, SUVs & trucks with straight, fair dealings.',
  },
  {
    src: '/assets/aistudio/c3_abc0f20b.webp',
    alt: 'Happy couple holding keys in front of their car under the Woody Family Cars sign',
    title: 'Keys in Hand · Stress-Free Delivery',
    caption: 'Backed by Manny Lopez and 43 years of experience.',
  },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: '43 Years of Hands-On Experience',
    summary:
      'Manny Lopez brings 43 years of automotive and special-finance experience to every conversation—knowing exactly which lenders, banks, and terms work best for buyers in bankruptcy.',
    highlights: [
      '43 years guiding Oklahoma & regional families into dependable vehicles',
      'Personal, one-on-one help directly with Manny Lopez at (405) 401 7768',
      'Backed by Woody Family Cars (Moore, OK) & Woody Ford (Madill, OK)',
    ],
  },
  {
    number: '02',
    title: 'Cars, SUVs & Trucks Ready to Drive',
    summary:
      'Whether you need a fuel-saving commuter car, a roomy family SUV, or a dependable half-ton pickup truck for work, every vehicle is inspected and priced fairly.',
    highlights: [
      'Wide selection of quality Cars, SUVs, and Work-Ready Trucks',
      'Full mechanical inspection and vehicle history report before you sign',
      'Reliable daily transportation priced to satisfy lender & trustee caps',
    ],
  },
  {
    number: '03',
    title: 'Fair & Transparent Bankruptcy Dealings',
    summary:
      'No inflated sticker prices, no hidden dealer add-ons, and zero judgment. We walk you through every number upfront in plain English.',
    highlights: [
      'Same-day Chapter 13 trustee buyer’s orders prepared for your attorney',
      'Lender options for open Chapter 7, Chapter 13, and post-discharge',
      'Written out-the-door pricing before making any commitment',
    ],
  },
  {
    number: '04',
    title: 'Built to Help You Rebuild Credit',
    summary:
      'Getting a vehicle while in bankruptcy should move your life forward—not hold you back. We focus on comfortable monthly payments that rebuild your financial footing.',
    highlights: [
      'Payments reported to major credit bureaus to rebuild your score',
      'Flexible down payment and trade-in solutions',
      'Stress-free buying experience from first phone call to handing over the keys',
    ],
  },
];

export const BANKRUPTCY_PATHWAYS: BankruptcyPathway[] = [
  {
    id: 'ch7-open',
    label: 'Open or Recent Chapter 7',
    headline: 'Get approved with steady income—even right after your 341 meeting',
    description:
      'Whether your previous vehicle was surrendered in Chapter 7 or you are waiting on your discharge letter, Manny Lopez uses 43 years of lender relationships to focus on your current paycheck and stability—not your past credit score.',
    timelineNote: 'Same-day pre-review · 24–48 hr typical approval',
    approvalFocus: 'Current paystubs + proof of residence',
    requirements: [
      'Recent 30 days of paystubs or verifiable steady income',
      'Valid driver’s license and current proof of residence',
      'Copy of bankruptcy petition or 341 meeting notice (if still open)',
    ],
  },
  {
    id: 'ch13-trustee',
    label: 'Open Chapter 13 (Trustee Approval)',
    headline: 'We prepare the exact paperwork your attorney & trustee need',
    description:
      'Buying a car, SUV, or truck while in an active Chapter 13 plan requires court or trustee permission. With 43 years in the business, Manny prepares a clean, itemized Buyer’s Order, payment sheet, and inspection report tailored to trustee rules.',
    timelineNote: 'Trustee packet prepared in 1 business day',
    approvalFocus: 'Trustee authorization letter + steady plan payments',
    requirements: [
      'Clean itemized Buyer’s Order formatted for your bankruptcy attorney',
      'Cars, SUVs & Trucks priced within standard trustee payment caps',
      'Hold placed on your chosen vehicle while trustee motion is reviewed',
    ],
  },
  {
    id: 'post-discharge',
    label: 'Post-Discharge Fresh Start',
    headline: 'Rebuild your credit score with fair rates and zero predatory traps',
    description:
      'Once your bankruptcy is discharged, an affordable, on-time auto loan on a reliable car, SUV, or truck is one of the fastest ways to rebuild credit. We never inflate prices or lock you into unfair contracts.',
    timelineNote: 'Drive home same day · Credit bureau reporting',
    approvalFocus: 'Discharge papers + comfortable monthly budget',
    requirements: [
      'Copy of your Chapter 7 or Chapter 13 discharge order',
      'Payments reported monthly to Equifax, Experian & TransUnion',
      'Flexible down payment options with zero early-payoff penalties',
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
    question: 'Can I get a loan during Chapter 13?',
    answer:
      'Yes. You can finance a car, SUV, or truck while in an active Chapter 13 bankruptcy. It requires approval from your Chapter 13 trustee or bankruptcy court. With 43 years of experience, Manny Lopez prepares an itemized, trustee-compliant Buyer’s Order and payment worksheet for your attorney so you can get your motion approved smoothly without surprise markups.',
  },
  {
    question: 'What documents do I need to bring?',
    answer:
      'Please bring your valid driver’s license, your most recent 30 days of paystubs (or verifiable income documentation), current proof of residence (such as a utility bill or lease), and any bankruptcy paperwork you have on hand—such as your 341 meeting notice, bankruptcy petition/case number, Chapter 13 trustee approval letter (if applicable), or discharge order.',
  },
  {
    question: 'Can I finance a vehicle while in an open Chapter 7?',
    answer:
      'Yes. In many cases, our fresh-start auto lenders can approve financing for an open Chapter 7 right after your 341 meeting of creditors, or immediately once your discharge is entered. Lenders look primarily at your current income stability and job history rather than your past credit score.',
  },
  {
    question: 'How does Manny’s 43 years of experience help my bankruptcy approval?',
    answer:
      'Many dealerships do not understand trustee payment caps, 341 meeting timing, or special-finance underwriting rules—leading to wasted time or high-fee rejections. Manny Lopez uses 43 years of relationships and hands-on experience to match you with the right vehicle, lender, and fair structure from day one.',
  },
  {
    question: 'Do you carry Cars, SUVs, and Pickup Trucks?',
    answer:
      'Yes. Across our Moore, OK and Madill, Oklahoma network, we carry dependable commuter cars, roomy family SUVs, and work-ready pickup trucks. Call or text Manny directly at (405) 401 7768 or email mlopez@woodyford.com to discuss what fits your budget.',
  },
  {
    question: 'Will this auto loan help rebuild my credit after bankruptcy?',
    answer:
      'Yes. Consistent, on-time payments on an auto loan are one of the fastest ways to rebuild after bankruptcy. Our lending partners report monthly to Experian, Equifax, and TransUnion so your positive payment history counts.',
  },
];
