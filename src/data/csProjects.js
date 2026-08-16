// One entry per CS project, pulled from the Projects & Publications section
// of the resume. `institutionImage` is a placeholder path — drop a logo in
// public/images/institutions/ and point it there. `images` is an optional
// gallery shown in the popup — add photos the same way.

const csProjects = [
  {
    id: 'ai-for-legal-help',
    title: 'AI For Legal Help',
    subtitle: '',
    institution: 'Stanford Legal Design Lab',
    institutionUrl: 'https://legaltechdesign.com',
    institutionImage: './images/institutions/stanford-legal-design-lab.png',
    people: [
      {
        name: 'Margaret Hagan',
        url: 'https://law.stanford.edu/margaret-hagan/',
      },
    ],
    date: 'December 2024',
    summary:
      'At Stanford\'s Legal Design Lab, I explored how AI can help people with legal problems without practicing law? Partnering with a Los Angeles legal aid clinic  experiencing overwhelming demand, where each client intake can take anywhere from 30 minutes to two hours, often with people who have limited English or tech fluency who are waiting in person all day, I designed and prototyped a RAG-based tool to surface the legal protections a tenant might qualify for. We aimed to serve more people, faster, without lowering the bar on quality or trust. Ultimately, it inspired me to think about how thoughtful AI can widen the bottleneck of access to justice.',
    tags: ['Stanford Legal Design Lab'],
    links: [
      {
        label: 'Write-up',
        url: 'https://drive.google.com/file/d/1eZRJeBPn_A6PIOYd-s4EG2Mm7eUzqLyq/view?usp=sharing',
      },
    ],
    images: [],
  },
  {
    id: 'us-china-and-the-world',
    title: 'U.S., China, and the World',
    subtitle: '',
    institution: 'Hoover Institution',
    institutionUrl: 'https://www.hoover.org',
    institutionImage: '/images/institutions/hoover-institution.ico',
    people: [
      {
        name: 'Professor Larry Diamond',
        url: 'https://profiles.stanford.edu/larry-diamond',
      },
    ],
    date: 'Jan 2025 - Mar 2025',
    summary:
      'Working with Professor Larry Diamond\'s team at the Hoover Institution, I studied a quieter front in U.S.–China rivalry: the battle for global opinion. While America broadcasts its worldview through outlets like Voice of America, China runs its own — CGTN, Xinhua, People\'s Daily, China Daily, the Global Times — and I scraped and analyzed them to measure how they talk about the United States. Using NLP-driven sentiment analysis, I tracked how that tone rose and fell in response to real geopolitical events, so you could practically watch a trade dispute or diplomatic flare-up ripple through the coverage. It was the quantitative counterweight to a mostly qualitative team, and the findings contributed to a chapter of a 2025 Hoover edited volume that Diamond helped produce.',
    tags: ['Hoover Institution'],
    links: [
      {
        label: 'Chapter',
        url: 'https://muse-jhu-edu.stanford.idm.oclc.org/pub/1/oa_edited_volume/chapter/4174421',
      },
    ],
    images: [],
  },
  {
    id: 'llms-social-networks',
    title: 'LLMs generate structurally realistic social networks',
    subtitle: '',
    institution: 'Stanford CS',
    institutionUrl: 'https://cs.stanford.edu',
    institutionImage: './images/institutions/stanford-cs.png',
    people: [
      {
        name: 'Professor Serina Chang',
        url: 'https://serinachang5.github.io',
      },
    ],
    date: 'December 2023',
    summary:
      'This project asked whether large language models have an intuition for how human societies function, and what we can build with that intuition. We prompted LLMs to generate synthetic social networks and compared them against real ones, imagining a future where platform designers could "pressure-test" a network for risks like polarization before it ever goes live. Generated networks matched real ones on density, clustering, connectivity, and degree distribution, but the models significantly overestimated political homophily: they imagine us far more politically siloed than we really are. I presented the work at ICWSM 2025, which meant flying to Copenhagen to share it with the computational social science community (pictured below).',
    tags: ['Stanford CS', 'ICWSM 2025'],
    links: [
      { label: 'Paper (arXiv)', url: 'https://arxiv.org/abs/2408.16629' },
      { label: 'ICWSM 2025', url: 'https://www.icwsm.org/2025/' },
    ],
    images: [{ src: '/images/experience/LLMs.JPG', caption: '' }],
  },
]

export default csProjects
