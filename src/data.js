// HOW TO ADD A PROJECT
// Copy one entry below, fill in the fields, and put it in featuredProjects
// if it should get a Featured badge, or in moreProjects otherwise.
// Category must be one of: Analytics, Research, Web.
// Then push to GitHub and Vercel redeploys automatically.

export const experience = [
  {
    role: 'Research Assistant',
    org: 'Boston University',
    place: '',
    dates: 'October 2026 - December 2026',
    bullets: [
      'Quantitative content analysis of tweets about vaccination, collected using keywords such as “vaccine,” “vaccination,” and “vax.”',
      'Adjudicating 406 tweets where two student coders agreed and an AI model disagreed, judging each case and recording the decisive reason.',
      'The work is evaluation and error analysis: where automated labels break, and why, on sarcasm, targeting, and mixed stances.',
      'Each judgment uses a fixed label set, Pro, Anti, Hesitant, or Neutral, so the disagreements can be counted and compared instead of argued case by case.',
    ],
  },
  {
    role: 'Product Analytics Intern',
    org: 'Ubiq',
    place: 'New York, NY',
    dates: 'May 2026 - July 2026',
    bullets: [
      'Built a dynamic analytics dashboard tracking engagement, retention, and growth for over 7,000 users, with cohort analysis across different time windows.',
      'Engineered a data pipeline in Python using the Google Drive and Google Sheets APIs that ingested daily user snapshots, computed metrics, and served them through a live Streamlit dashboard.',
      'Defined the metrics framework for the dashboard: density, content velocity, user velocity, and identity, plus onboarding funnel and day-1 and day-7 retention.',
      'Compared Mixpanel, Amplitude, and Firebase to benchmark retention visualization and inform the dashboard design.',
      'Worked foundation first: deciding exactly which data the team needed before building, instead of pulling everything and polishing the front end.',
      'A caching layer for pre-computed metrics cut dashboard load time from minutes to under a second.',
    ],
  },
  {
    role: 'Research Assistant',
    org: 'Boston University',
    place: 'Boston, MA',
    dates: 'October 2025 - February 2026',
    bullets: [
      'Analyzed historical comic-book market data to identify trends in pricing and media influence for a marketing research paper on industry evolution.',
      'Tracked prices across time periods and researched period events to explain price moves.',
      'Produced weekly reports and data visualizations for project collaborators, and rewrote them for non-data readers after feedback that the first versions were too technical.',
    ],
  },
  {
    role: 'Marketing Intern',
    org: 'MScience',
    place: 'New York, NY',
    dates: 'June 2024',
    bullets: [
      'Analyzed markets and consumer datasets to identify behavioral trends for client-facing marketing projects.',
      'Organized large datasets in Excel, identifying consumer behavior patterns and performance.',
      'Worked with research, engineering, and sales teams to understand how insights inform client strategies.',
    ],
  },
  {
    role: 'Preschool Teacher',
    org: 'Perry School',
    place: '',
    dates: 'Summers 2024, 2025, and 2026',
    bullets: [
      'Taught, assisted, and later led a classroom, planning activities that kept children engaged and challenged.',
      'Learned to read cues for when people need help, and to explain things in a way that fits the audience, a skill carried directly into reporting and presentations.',
    ],
  },
]

export const featuredProjects = [
  {
    title: 'GA4 Ecommerce Analysis in BigQuery',
    meta: 'Personal project | SQL',
    category: 'Analytics',
    stack: ['SQL', 'BigQuery', 'Funnel analysis'],
    pitch:
      'I wanted to see where an online store loses its buyers, so I analyzed three months of real store traffic.',
    bullets: [
      'I used SQL in BigQuery on 354,970 visits to a Google merchandise store and worked out how many ended in a purchase. The answer was 1.60%.',
      'Then I followed the buying journey step by step. Most people dropped off in two places: only about 15% of people who viewed a product put it in their cart, and only about 15% of people who started checkout finished buying.',
      'I also compared where visitors came from. People arriving through shop referrals bought at 2.50%, while paid search only converted at 1.07%, so the ads were bringing weaker traffic than the free referrals.',
      'I finished by writing up what I would fix first: the product page and checkout, before spending more on ads to bring in traffic that does not buy.',
    ],
  },
  {
    title: 'Review Intelligence for Women\u2019s Apparel',
    meta: 'Personal project | In progress',
    category: 'Analytics',
    stack: ['Python', 'scikit-learn', 'TF-IDF', 'Logistic regression'],
    pitch:
      'I am building a tool that reads clothing reviews and finds the unhappy customers hiding inside polite ones.',
    bullets: [
      'I started with 22,641 real clothing reviews. Most are positive, so a lazy model could guess "happy" every time and still look accurate. I judged mine on how many unhappy customers it actually caught.',
      'My first model catches 84% of the unhappy reviewers. When it flags someone as unhappy it is right 59% of the time, which is the trade-off I chose, because missing an unhappy customer costs more than a false alarm.',
      'Then I read the reviews it got wrong. The pattern was clear: people praise the design, then complain about the fit. The praise outvotes the complaint, but fit is what decides whether a piece of clothing gets kept or returned.',
      'Next I am adding tags for themes like fit, sizing, fabric, and quality, and checking them against reviews I label by hand.',
    ],
  },
  {
    title: 'Ubiq Product Analytics Dashboard',
    meta: 'Internship | May - July 2026',
    category: 'Analytics',
    stack: ['Python', 'Streamlit', 'Google Sheets', 'Google Drive API'],
    pitch:
      'At Ubiq the team needed one place to see how their 7,000+ users were behaving, so I built it.',
    bullets: [
      'First I decided what was worth measuring: how active each school community was, how much content people posted, how fast new users joined, and whether people came back after day one and day seven.',
      'Then I built a dashboard in Python and Streamlit showing those numbers, with views by school and by when users joined.',
      'The data updated itself every day from new user files, so nobody had to refresh it by hand.',
      'It was slow at first, taking minutes to load. I pre-computed the numbers and stored them, which brought loading down to under a second.',
    ],
  },
  {
    title: "Competitiveness in Europe's Top Five Leagues",
    meta: 'Personal research | SPSS',
    category: 'Research',
    stack: ['SPSS', 'Statistical analysis'],
    pitch:
      'I wanted to know which of Europe\u2019s top five soccer leagues is actually the most competitive, so I checked ten seasons of data.',
    bullets: [
      'I built a dataset covering ten seasons across the Premier League, La Liga, Serie A, Bundesliga, and Ligue 1.',
      'I compared how many different teams finished in the top four, how many different champions there were, and goals scored and conceded.',
      'The Premier League came out most competitive, with the most different top-four teams. Serie A was close behind, with the most different winners.',
    ],
  },
  {
    title: 'Comic-Book Market Research',
    meta: 'Research | Boston University | October 2025 - February 2026',
    category: 'Research',
    stack: ['Market research', 'Statistical analysis', 'Excel'],
    pitch:
      'For a Boston University research project, I tracked comic-book prices over time and worked out why they moved.',
    bullets: [
      'Each week I collected prices, then researched what was happening in that period, like a movie release or a character getting popular, to explain the changes.',
      'I wrote a weekly report for the team. My first versions were too technical, so I learned to write the same findings in plain language for people who are not data people.',
    ],
  },
]

export const moreProjects = [
  {
    title: 'Football Leagues Site',
    meta: 'Class | November 2026',
    category: 'Web',
    stack: ['Next.js', 'React', 'RapidAPI'],
    link: 'https://mp-4-xi-opal.vercel.app/',
    linkLabel: 'Visit the site',
    pitch:
      'Live league standings and teams from the Football Leagues API, presented cleanly.',
    bullets: [
      'Server-side API calls, so the API key is never exposed to the client.',
      'A clear error state when the API is down or over its daily limit, instead of infinite loading.',
    ],
  },
  {
    title: 'Beauty Standards and Gen-Z Mental Health',
    meta: 'Research | Group paper',
    category: 'Research',
    stack: ['Interviews', 'Quantitative and qualitative analysis'],
    link: '/beauty-standards-paper.pdf',
    linkLabel: 'Read the paper',
    pitch:
      'A 12-page group research paper on how beauty standards affect Gen-Z mental health.',
    bullets: [
      'Collected data through interviews and analyzed findings across age and gender demographics.',
      'Concluded that social media significantly influenced beauty perception in the studied demographic.',
    ],
  },
]

export const coursework = [
  {
    code: 'CS 111',
    title: 'Introduction to Computer Science 1',
    status: 'Completed',
    skills: 'Python, programming fundamentals, problem-solving',
  },
  {
    code: 'CS 112',
    title: 'Introduction to Computer Science 2',
    status: 'Completed',
    skills: 'Java, data structures, object-oriented programming',
  },
  {
    code: 'CS 131',
    title: 'Combinatoric Structures',
    status: 'Completed',
    skills: 'Discrete math, logic, combinatorics, proofs',
  },
  {
    code: 'CS 132',
    title: 'Geometrical Algorithms',
    status: 'Completed',
    skills: 'Algorithmic thinking, computational geometry',
  },
  {
    code: 'CS 460',
    title: 'Introduction to Databases',
    status: 'Completed',
    skills: 'SQL, relational database design, XML, transactions',
  },
  {
    code: 'CS 303',
    title: 'Web App Development',
    status: 'Completed',
    skills: 'React, Next.js, JavaScript, APIs, full-stack web apps',
  },
  {
    code: 'CM 321',
    title: 'Communication Research Methods',
    status: 'Completed',
    skills: 'Research design, quantitative and qualitative methods',
  },
  {
    code: 'CM 434',
    title: 'Media Analytics',
    status: 'Completed',
    skills: 'Media measurement, audience and campaign analytics',
  },
]

export const toolkit = [
  {
    heading: 'Languages',
    items: ['Python', 'SQL', 'JavaScript', 'HTML/CSS', 'Java'],
  },
  {
    heading: 'Tools',
    items: ['Excel', 'Google Sheets', 'Streamlit', 'SPSS', 'WordPress', 'React'],
  },
  {
    heading: 'Focus areas',
    items: [
      'Dashboards and reporting',
      'Cohort analysis',
      'Retention',
      'Market research',
      'Statistical analysis',
      'Database design',
      'Data structures & algorithms',
    ],
  },
  {
    heading: 'Spoken',
    items: [
      'English, native',
      'French, native',
      'Spanish, intermediate',
      'Arabic, intermediate',
    ],
  },
  {
    heading: 'Certifications',
    items: [
      'HubSpot Digital Marketing',
    ],
  },
]
