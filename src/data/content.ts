// All copy sourced directly from /content — no invented accomplishments or metrics.

import { asset } from '../lib/asset'

export const profile = {
  name: 'Kevin Askren',
  tagline: 'Sales and marketing professional focused on building relationships, solving problems, and creating solutions.',
  summary:
    "Recent graduate of The University of Mississippi with a degree in Integrated Marketing Communications. I care about understanding people first — what they need, what's getting in their way, and how to actually help. That shows up in customer-facing sales, agency marketing work, and leading teams toward a finished result.",
  aboutNarrative: [
    "I grew up in St. Louis, Missouri, and I've always enjoyed experiencing new places, meeting new people, and learning how others live. Some of my favorite memories have come from traveling with my family, and I've been fortunate enough to visit 14 destinations outside the continental United States across Europe, Asia, and South America.",
    "Travel has given me an appreciation for different cultures, perspectives, and ways of life. It has also made me a pretty adventurous eater. Whether it's a local restaurant in St. Louis or a small café halfway around the world, I'm always excited to try something new and learn a little more about the place I'm visiting.",
    "When I'm not traveling, you'll usually find me on a golf course, at a concert with friends, or keeping up with college football, Formula 1, and golf. I enjoy being around people, exploring new experiences, and finding reasons to get out and do something interesting rather than staying in the same routine.",
    "At my core, I'm a curious person. I like asking questions, learning new things, and understanding what makes people and places unique. Whether that's through travel, food, sports, music, or simply a good conversation, I'm always looking for opportunities to broaden my perspective and enjoy the experiences that come with it.",
  ],
  email: 'kjaskren04@gmail.com',
  phone: '314-541-0841',
  linkedin: 'https://www.linkedin.com/in/kevin-askren-241aa0258',
  resume: asset('/assets/Resume.pdf'),
  location: 'St. Louis, MO',
}

// Sequenced to mirror the About narrative: professional → travel/culture → lifestyle.
export const aboutGallery = [
  { src: asset('/assets/Headshot.jpeg'), alt: 'Kevin Askren', caption: 'Kevin Askren' },
  { src: asset('/assets/Personal/KevinTravel3.jpeg'), alt: 'Kevin at the Colosseum in Rome', caption: 'Rome, Italy' },
  { src: asset('/assets/Personal/KevinTravel4.jpeg'), alt: 'Kevin at the Trevi Fountain', caption: 'Trevi Fountain' },
  { src: asset('/assets/Personal/KevinTravel1.jpeg'), alt: 'Kevin on a family fishing trip', caption: 'Family Trip' },
  { src: asset('/assets/Personal/Golf.jpeg'), alt: 'Kevin playing golf', caption: 'On the Course' },
  { src: asset('/assets/Personal/GradPic.jpeg'), alt: 'Kevin at University of Mississippi graduation', caption: 'Ole Miss Graduate' },
]

export const pillars = [
  {
    title: 'Build Trust',
    body: 'Customers come back when they believe you have their actual interest in mind, not just the sale in front of you.',
    proof: 'Consistently strong customer satisfaction and average sale value at Best Buy, built on understanding what a customer actually needs before recommending anything.',
  },
  {
    title: 'Solve Problems',
    body: "Most people don't need more options — they need someone to find the one that fits.",
    proof: 'Led full website audits and redesign concepts for two Magnolia Blues Agency clients, turning usability gaps into concrete recommendations.',
  },
  {
    title: 'Communicate Clearly',
    body: 'A good idea that nobody understands is a wasted idea. I try to make the complicated feel simple.',
    proof: 'Delivered client-facing strategy presentations at Magnolia Blues Agency and sold advertising space that helped generate class revenue on the Ole Miss Rebel Guide.',
  },
]

export const experience = [
  {
    org: 'Best Buy',
    role: 'Sales Advisor',
    dates: '2020 — Present',
    bullets: [
      'Work across multiple departments, including home theater consultations and appliance and kitchen renovation projects.',
      'Consistently strong performance in average sale value and customer satisfaction metrics.',
      'Focus on understanding customer needs first, then recommending long-term solutions rather than the quickest sale.',
    ],
  },
  {
    org: 'Real Document Solutions',
    role: 'Sales Intern',
    dates: 'June 2025 — August 2025',
    bullets: [
      'Ran outbound prospecting to identify and reach new business leads in a SaaS sales environment.',
      'Maintained consistent CRM follow-up to keep prospects warm and track where each one stood in the pipeline.',
      'Managed a longer, more deliberate sales cycle, where deals took weeks of follow-up rather than a single conversation.',
      'Practiced business-to-business communication, adjusting tone and approach for organizational buyers instead of individual customers.',
      'Learned the difference between transactional retail sales and consultative software sales — at Best Buy, trust is built in one visit; here, it had to be built and maintained over weeks before a deal would close.',
    ],
  },
]

export type ProjectCaseStudy = {
  slug: string
  client: string
  org: string
  role: string
  thumbnail: string
  thumbnailFit?: 'cover' | 'contain'
  overview: string
  challenge: string
  contribution: string[]
  teamContribution?: string
  outcome: string
  skills: string[]
  document?: { label: string; href: string }
  gallery?: { src: string; alt: string }[]
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'vox-press',
    client: 'Vox Press',
    org: 'Magnolia Blues Agency',
    role: 'Student Consultant',
    thumbnail: asset('/assets/Projects/VoxPress/VoxPress-cover.png'),
    thumbnailFit: 'contain',
    overview:
      "As part of my capstone course at Magnolia Blues Agency — a student-led marketing agency at Ole Miss — our team worked with Vox Press, a publisher built around prison writing, on a full marketing strategy engagement. My piece of that engagement was the website audit and redesign.",
    challenge:
      "Vox Press needed more than a new look — they needed to grow. The agency's broader mandate was to help increase awareness, grow book sales, support an expansion into the Kindle market, attract additional authors, and do all of it in a way that stayed true to Vox Press's mission around prison writing. The website was one piece of that larger picture, and it hadn't been formally evaluated for how well it was supporting any of those goals.",
    contribution: [
      'Conducted a comprehensive manual audit of the existing website as my contribution to the team\'s broader strategy.',
      'Evaluated website structure, content presentation, navigation, and user experience against the goals of awareness and growth.',
      'Identified opportunities to improve usability and overall effectiveness.',
      "Designed a refreshed website experience aligned with the client's objectives and audience needs.",
    ],
    teamContribution:
      "The broader team built out the rest of the marketing strategy — addressing awareness, book sales growth, the Kindle market expansion, attracting additional authors, and how to support Vox Press's mission around prison writing.",
    outcome:
      'Delivered a final marketing strategy presentation that placed the website audit findings and redesign concepts within Vox Press\'s larger growth strategy.',
    skills: ['Website Analysis', 'User Experience Evaluation', 'Web Design', 'Marketing Strategy', 'Team Collaboration'],
    document: { label: 'View Vox Press Materials (PDF)', href: asset('/assets/Projects/VoxPress/VoxPress-Materials.pdf') },
  },
  {
    slug: 'mighty-roots',
    client: 'Mighty Roots Music Festival',
    org: 'Magnolia Blues Agency',
    role: 'Student Consultant',
    thumbnail: asset('/assets/Projects/MightyRoots/MightyRoots-cover.png'),
    thumbnailFit: 'contain',
    overview:
      'For this Magnolia Blues Agency client engagement, our team worked with Mighty Roots Music Festival on a broader strategy to grow the festival. My piece of that engagement was the website audit and redesign.',
    challenge:
      "Mighty Roots' real challenge wasn't the website — it was growth. The agency's mandate was to help the festival increase attendance among younger audiences, build awareness in the Oxford, Mississippi market, attract roughly 300-400 students and young community members, and put the festival on a path toward long-term growth. The website was one piece of that picture, and it hadn't been formally evaluated for how well it was supporting any of those goals.",
    contribution: [
      'Conducted a comprehensive manual audit of the existing website as my contribution to the team\'s broader strategy.',
      'Evaluated user experience, navigation structure, content organization, and design consistency against the goal of reaching a younger audience.',
      'Identified opportunities to improve usability and visitor engagement.',
      "Designed a complete website refresh to improve the user experience and better support the festival's growth goals.",
    ],
    teamContribution:
      'The broader team built out the rest of the marketing strategy — addressing how to increase attendance among younger audiences, build awareness in the Oxford market, attract roughly 300-400 students and young community members, and support the festival\'s long-term growth.',
    outcome:
      'Delivered a final marketing strategy presentation that placed the website audit findings and redesign concepts within Mighty Roots\' larger growth strategy.',
    skills: ['Website Analysis', 'User Experience Evaluation', 'Web Design', 'Marketing Strategy', 'Team Collaboration'],
    document: { label: 'View Mighty Roots Materials (PDF)', href: asset('/assets/Projects/MightyRoots/MightyRoots-Materials.pdf') },
  },
  {
    slug: 'rebel-guide',
    client: 'Ole Miss Rebel Guide',
    org: 'Class Project',
    role: 'Advertising Sales',
    thumbnail: asset('/assets/Projects/RebelGuide/RebelGuide-cover.png'),
    thumbnailFit: 'contain',
    overview:
      'A class-run advertising sales project producing the Ole Miss Rebel Guide, where I sold advertising space to local and regional businesses.',
    challenge:
      'The Rebel Guide depended entirely on ad sales to fund production — meaning real conversations with real businesses, not a simulated sales exercise.',
    contribution: [
      'Sold advertising space directly to prospective business clients.',
      'Contributed to a team effort that secured three ads worth $650 each.',
    ],
    teamContribution: 'As a class, we generated nearly $15,000 in total advertising revenue for the publication.',
    outcome: 'Helped fund and produce the Rebel Guide through direct, consultative ad sales conversations.',
    skills: ['Consultative Sales', 'Client Communication', 'Negotiation'],
    document: { label: 'View Rebel Guide (PDF)', href: asset('/assets/Projects/RebelGuide/Rebel-Guide-FINAL.pdf') },
  },
  {
    slug: 'eagle-scout',
    client: 'Eagle Scout Leadership Project',
    org: 'Chaminade College Preparatory School',
    role: 'Project Leader',
    thumbnail: asset('/assets/Projects/EagleScout/EagleScoutProjectFinal.jpeg'),
    overview:
      'A community improvement project to design, fund, construct, and install six outdoor benches across the Chaminade College Preparatory campus, giving students more places to gather outside the classroom.',
    challenge:
      'The school had no dedicated funding for new outdoor seating — the entire project depended on me raising the money and organizing the people to build it myself.',
    contribution: [
      'Organized fundraising through my Boy Scout troop and church community to fund materials.',
      'Planned and coordinated every phase of the project, from materials to installation locations.',
      'Led a team of 15 volunteers and delegated responsibilities during construction and installation.',
      'Worked with school stakeholders to determine bench locations and oversaw execution and quality control.',
    ],
    outcome:
      'Successfully raised the necessary funding and built and installed six outdoor benches across campus — a lasting improvement still used by the school community.',
    skills: ['Leadership', 'Project Management', 'Fundraising', 'Team Coordination', 'Resource Management'],
    gallery: [
      { src: asset('/assets/Projects/EagleScout/EagleScoutProjectPrep1.jpeg'), alt: 'Cutting lumber for the bench frames' },
      { src: asset('/assets/Projects/EagleScout/EagleScoutProjectPrep2.jpeg'), alt: 'Assembling a bench frame on site' },
      { src: asset('/assets/Projects/EagleScout/EagleScoutProjectPrep3.jpeg'), alt: 'Volunteer team at the build site' },
      { src: asset('/assets/Projects/EagleScout/EagleScoutProjectFinal.jpeg'), alt: 'Finished benches loaded for delivery' },
    ],
  },
]

export const personalPhotos = [
  { src: asset('/assets/Personal/Golf.jpeg'), alt: 'Kevin playing golf', caption: 'Golf' },
  { src: asset('/assets/Personal/KevinTravel3.jpeg'), alt: 'Kevin at the Colosseum in Rome', caption: 'Rome' },
  { src: asset('/assets/Personal/KevinTravel4.jpeg'), alt: 'Kevin at the Trevi Fountain', caption: 'Travel' },
  { src: asset('/assets/Personal/KevinTravel1.jpeg'), alt: 'Deep sea fishing trip', caption: 'Outdoors' },
  { src: asset('/assets/Personal/KevinTravel2.jpeg'), alt: 'St. Patrick\'s Cathedral, New York City', caption: 'New York' },
  { src: asset('/assets/Personal/GradPic.jpeg'), alt: 'Kevin at University of Mississippi graduation', caption: 'Ole Miss Graduate' },
]
