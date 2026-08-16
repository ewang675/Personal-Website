// One tile per degree/program, pulled from the Education section of the
// resume. Ordered most-recent-first to match the Education thread on the
// home page. `institutionImage` is a placeholder path — drop a logo in
// public/images/institutions/ and point it there.

const education = [
  {
    id: 'incoming-law-school',
    title: '[Upcoming] Law School',
    subtitle: '',
    institution: 'Stanford Law School',
    institutionUrl: 'https://http://law.stanford.edu/',
    institutionImage: '/images/institutions/stanford-law-school.png',
    date: 'Jun 2030',
    focus: 'Matriculating Fall 2027. I started college wanting to be a software engineer. Then my college interviewer, who was a lawyer, offered me a summer internship at his firm, and a wrongful conviction case I worked on there changed that career trajectory. I loved reading and reasoning through the cases, and one wrongful conviction case in particular showed me how impactful the legal profession is, especially in America, as an avenue for change and influence across many different fields, including computer science and technology. Law is the lens through which I hope to study and influence the big problem of how to distribute the benefits and burdens of technological progress.',
    honors: '',
    images: [],
  },
  {
    id: 'classics-minor',
    title: 'Minor in Classics',
    subtitle: '',
    institution: 'Stanford University',
    institutionUrl: 'https://www.stanford.edu',
    institutionImage: '/images/institutions/stanford-university.png',
    date: 'Jan 2026',
    focus: 'In my first quarter in college, I took a class on Sophocles\' Antigone, where we closely read the original text alongside four or five modern adaptations. I fell in love with the classics and went on to explore early Christianity and Greek and Roman political thought. I designed my own directed reading in Greek and Roman legal rhetoric, hoping to understand the predecessor to the European (and, to some degree, American) systems of law. To my surprise, I discovered that famous rhetoricians such as Demosthenes (whose likeness is displayed in the Ny Carlsberg Glyptotek, pictured below) relied overwhelmingly on arguments we would today consider "extra-legal," emotional, or inappropriate in the courtroom. It made me rethink the source of the law\'s claim to legitimacy: that legitimacy rests not only on predictability and rationality, but on the law\'s capacity to resonate with the multiplicity of the human soul-- with reason as well as emotion, stability as well as sentiment.',
    honors: '',
    images: [{ src: '/images/experience/classics_minor.JPG', caption: '' }],
  },
  {
    id: 'ba-political-science',
    title: 'B.A. in Political Science',
    subtitle: '',
    institution: 'Stanford University',
    institutionUrl: 'https://www.stanford.edu',
    institutionImage: '/images/institutions/stanford-university.png',
    date: 'May 2023',
    focus: 'I was inspired to study political science by the promise that I would get to read, write, and pontificate about how the world works. I specialized in political philosophy and did a one-year directed reading program under philosophy PhD candidate William Grant Ray, focusing on Enlightenment, anti-Englightenment, and German idealism (Kant, Schiller). As a highly interdisciplinary school that was a fast mover on all things technology, Stanford also gave me the chance to take four new classes related to technological disruption and AI regulation under the political science department. These classes, particularly a seminar taught in my freshman year by a political scientist, a former Google senior researcher, and a philosopher, inspired me to find a mission and meaning within the intersection of technology and politics, a space I have been exploring ever since.',
    honors:
      'Phi Beta Kappa (elected in junior year, top 2% of class)',
    images: [],
  },
  {
    id: 'ms-computer-science',
    title: 'M.S. in Computer Science',
    subtitle: '',
    institution: 'Stanford University',
    institutionUrl: 'https://www.stanford.edu',
    institutionImage: '/images/institutions/stanford-university.png',
    date: 'Aug 2022',
    focus: 'I was inspired to study computer science by my mother, who became a software engineering manager at Google in 2019. At the time, I thought it was the coolest job in the world. In my freshman year, I took CS 107: Computer Organization and Systems, where we coded in C, learned to read x86 binary, and built a primitive heap allocator. My favorite classes in this degree were those that relied on theories and logic to reason about systems at the hardware-software interface: in CS 143, I built a compiler from the lexical analyzer to the code generator; in CS 149, I programmed a convolution on AWS’s latest Trainium architecture; in CS 144, I built a primitive model of the layers of the Internet, from Ethernet to TCP/IP, all so I could send an email to myself. Despite excessive socialization with AI founders, enthusiasts, and speculators, the only AI course I have taken at Stanford is one that I took on Coursera from Andrew Ng the summer before stepping foot on campus. Nevertheless, I received a robust education in systems thinking and a thick skin for late nights debugging code.',
    honors: '',
    images: [],
  },
]

export default education
