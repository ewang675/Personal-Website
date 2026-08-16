// One entry per undergraduate policy research project, pulled from the
// Projects & Publications section of the resume. `institutionImage` is a
// placeholder path — drop a logo in public/images/institutions/ and point
// it there. `images` is an optional gallery shown in the popup.

// Ordered most-recent-first to match the Policy Research thread on the home
// page.
const policyResearch = [
  {
    id: 'project-innovation',
    title: 'Project Innovation',
    subtitle: '',
    institution: 'Hoover Institution',
    institutionUrl: 'https://www.hoover.org',
    institutionImage: '/images/institutions/hoover-institution.ico',
    people: [
      {
        name: 'Professor Steven Koonin',
        url: 'https://profiles.stanford.edu/steven-koonin',
      },
      {
        name: 'Professor Persis Drell',
        url: 'https://profiles.stanford.edu/persis-drell',
      },
    ],
    date: 'September 2026',
    summary:
      'This project is one of 23 projects set in motion by Director Condoleezza Rice in September 2025, which together form the "Economic and Security Commons" that Hoover aims to investigate over the next five years. This project seeks to provide recommendations to renovate the scientific innovation ecosystem in light of funding challenges, competition from China, and lack of central coordination between innovators, scientists, and engineers. I contributed research that informed one of three sets of broad recommendations for policymakers, focused on public trust in science and scientific input into policymaking. I found that public trust in science can be explained most strongly by trust in the institutions that surround science- news media, universities, and government. I also developed a framework for successful scientific input into the policymaking process by synthesizing previous theories from Roger Pielke and case study scholarship from Sheila Jasanoff, which is included in an Appendix. The draft report is forthcoming in September 2026.',
    tags: ['Hoover Institution'],
    links: [
      {
        label: 'Ecosystem of Scientific Innovation',
        url: 'https://www.hoover.org/teams/sustain-foundations-american-dream#innovation',
      },
    ],
    images: [],
  },
  {
    id: 'fourth-branch-under-pressure',
    title: 'The Fourth Branch Under Pressure',
    subtitle: '',
    institution: 'CDDRL',
    institutionUrl: 'https://cddrl.fsi.stanford.edu',
    institutionImage: '/images/institutions/cddrl.png',
    people: [
      {
        name: 'Professor Gregory Rosston',
        url: 'https://profiles.stanford.edu/gregory-rosston',
      },
    ],
    date: 'June 2026',
    summary:
      "This thesis was a 12-month effort to discover the people, decisions, and ideas that resulted in the Federal Communication Commission's passage of the 2015 Open Internet Order. It stemmed from a fascination with the administrative state, which tries to marry different theoretical conceptions of democratic government: popular representation as well as expertise, delegation as well as trusteeship, subjective factions as well as objective analysis. Finding the existing scholarship on administrative rulemaking overwhelmingly theoretical, I wished to discover how power, politics, and expertise came together to produce a decision that had the potential to impact millions of American consumers. To that end, I conducted 31 interviews with stakeholders and decision-makers to tell the political and legal history of how the 2015 Open Internet Order came to be. I ultimately discovered that even as the relevance of the issue for consumers and companies dwindled, the FCC’s decision to put net neutrality back on the agenda and the President’s decision to weigh in on the issue were motivated by the partisan significance the issue had taken on.",
    tags: ['CDDRL', 'Senior Thesis'],
    links: [{ label: 'Thesis (DOI)', url: 'https://doi.org/10.25740/tp928jq2422' }],
    images: [],
  },
  {
    id: 'great-power-competition-reports',
    title: 'Great Power Competition',
    subtitle: '',
    institution: 'FSI',
    institutionUrl: 'https://fsi.stanford.edu',
    institutionImage: '/images/institutions/freeman-spogli-institute.png',
    people: [
      {
        name: 'Professor Michael McFaul',
        url: 'https://cyber.fsi.stanford.edu/people/michael_a_mcfaul',
      },
    ],
    date: 'August 2025',
    summary:
      'Between my junior and senior year of college, I spent the summer working under Professor Michael McFaul, a former U.S. ambassador to Russia. He wished to write a book about great power competition between the U.S., Russia, and China, and was motivated by the observation that although there had been plenty written about direct competition between the three nations (such as in his own recent book, Autocrats vs. Democrats), far less had been written about their attempt to compete with each other by influencing an ascendant class of “middle power” countries who were becoming players on the international stage– including South Africa, Saudi Arabia, and Brazil. To contribute to this effort, I spent the summer delving into the history of South Africa and reporting on the security, diplomatic, economic, and ideational instruments that each of the three great powers used to influence South Africa. The most interesting thing I learned about was the long and complicated relationship between the African National Congress, South Africa\'s ruling party, and the Chinese Communist Party.',
    tags: ['Freeman Spogli Institute'],
    links: [
      {
        label: 'Reports',
        url: 'https://drive.google.com/drive/folders/1IjtMH4hbME42NfDGXCpOOstEIR49NQZD?usp=sharing',
      },
    ],
    images: [],
  },
  {
    id: 'dei-belonging-programs',
    title: 'DEI & Belonging Programs on College Campuses',
    subtitle: '',
    institution: 'Stanford Law School',
    institutionUrl: 'https://law.stanford.edu',
    institutionImage: '/images/institutions/stanford-law-school.png',
    people: [
      {
        name: 'Professor Paul Brest',
        url: 'https://law.stanford.edu/paul-brest/',
      },
    ],
    date: 'March 2025',
    summary:
      'The beginning of 2025 was a particularly apt time for universities to assess campus programs that claimed to promote belonging or DEI. I conducted research under Professor (Emeritus) Paul Brest, former Dean of SLS (1987-99), to appraise all the publicly available information about such programs, their methods, and their metrics of success. I categorized DEI and belonging programs into four distinct categories, ranging from those that wished to promote acceptance of differing viewpoints to those that wished to improve their students’ understanding of DEI concepts and definitions. In general, I found that many programs had missions that unjustly enforced institutional orthodoxy or used metrics that did not adequately measure mission success. The report made me think deeply about what it takes to craft and measure a successful program which relies immensely upon human psychology and the buy-in of many participants. And it also contributed to the curriculum of “GSBGID 503: The University (and Other Organizations) in Crisis,” a course at the Stanford Graduate School of Business.',
    tags: ['Stanford Law School'],
    links: [
      {
        label: 'Write-up',
        url: 'https://drive.google.com/file/d/1JcCaLTk0l9XL5FfMgpZ2URgF7JCjsp94/view?usp=sharing',
      },
    ],
    images: [],
  },
  {
    id: 'fossil-fuel-dissociation-report',
    title: 'Fossil Fuel Dissociation',
    institution: 'Stanford Law & Policy',
    institutionUrl: 'https://law.stanford.edu',
    institutionImage: '/images/institutions/stanford-law-and-policy-lab.png',
    people: [
      {
        name: 'Professor Paul Brest',
        url: 'https://law.stanford.edu/paul-brest/',
      },
    ],
    date: 'February 2025',
    summary:
      "In April 1985, Stanford students demanded that the University divest completely from South Africa, which at the time, was still under apartheid. Stanford responded by creating a commission to review investments on a case-by-case basis. Whether it is apartheid, human rights abuses in the Middle East, or fossil fuel companies, students always seem to have felt keenly the prominence of the Stanford brand and attach great importance to who it is associated with in public life. This project investigated whether Stanford's Doerr School of Sustainability, newly minted in 2022, should be made to disassociate, or stop taking funding from, fossil fuel companies that had knowingly denied climate change or its effects in the past. I was drawn to it because of the questions it raised around free speech, corporate responsibility, and Stanford's responsibilities to its students and its Board of Directors. Ultimately, we provided a recommendation to the Dean of the School of Sustainability to mandate preclearance of any new corporate partners by the interested labs or stakeholders. I co-authored Chapter 4.",
    tags: ['Stanford Law & Policy Lab'],
    links: [
      {
        label: 'Report',
        url: 'https://law.stanford.edu/publications/dissociation-from-companies-engaged-in-misleading-communications/',
      },
    ],
    images: [],
  },
]

export default policyResearch
