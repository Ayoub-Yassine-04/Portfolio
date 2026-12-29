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
      'That feedback changed how I report: the same finding, written for the person who has to use it, not the person who computed it.',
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
      'MScience sells structured datasets and reports to financial institutions and corporations, so the marketing work sat close to the data itself.',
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
      'Where does an online store actually lose its buyers? 354,970 sessions of GA4 ecommerce data, queried in BigQuery.',
    bullets: [
      'Overall conversion was 1.60%, and the two big leaks were product page to cart and checkout to purchase, each converting at roughly 15%.',
      'Compared channels on revenue per session, not just traffic: shop referral converted at 2.50%, paid search at 1.07%.',
      'Wrote the recommendation the way a marketing team would use it: fix the product page and checkout before buying more traffic.',
      'Built in phases: traffic and conversion first, then channel comparison, then the funnel, then the written recommendation.',
      'Revenue per session was the comparison metric, because traffic volume alone hides which channels bring buyers.',
    ],
  },
  {
    title: 'Review Intelligence for Women\u2019s Apparel',
    meta: 'Personal project | In progress',
    category: 'Analytics',
    stack: ['Python', 'scikit-learn', 'TF-IDF', 'Logistic regression'],
    pitch:
      'Can a model find the fit complaints hiding inside polite, positive-sounding reviews?',
    bullets: [
      'Baseline model on 22,641 clothing reviews catches 84% of unhappy customers, judged on precision and recall for that class because accuracy is misleading when 82% of reviews are positive.',
      'Error analysis found the pattern: design praise outvotes fit complaints, but fit is what decides whether a garment gets kept.',
      'Next layer tags themes such as fit, sizing, fabric, and quality, then grades them against hand-labeled reviews.',
      'The baseline is TF-IDF plus logistic regression, deliberately simple, so every later improvement has something honest to beat.',
      'Missed unhappy reviews were mostly polite and mixed: praise for the design, complaint about the fit, verdict in the second half.',
    ],
  },
  {
    title: 'Ubiq Product Analytics Dashboard',
    meta: 'Internship | May - July 2026',
    category: 'Analytics',
    stack: ['Python', 'Streamlit', 'Google Sheets', 'Google Drive API'],
    pitch:
      'A live dashboard and data pipeline for a mobile platform with 7,000+ users.',
    bullets: [
      'Defined the metrics framework first, density, content velocity, user velocity, and identity, then built the dashboard around it.',
      'Cohort views, onboarding funnel, and day-1 and day-7 retention, with school-by-school comparisons.',
      'A Google Sheets caching layer for pre-computed user metrics cut dashboard load time from minutes to under a second.',
      'The pipeline ingested daily user snapshot files automatically, so the dashboard stayed current without manual updates.',
    ],
  },
  {
    title: "Competitiveness in Europe's Top Five Leagues",
    meta: 'Personal research | SPSS',
    category: 'Research',
    stack: ['SPSS', 'Statistical analysis'],
    pitch:
      'Which of Europe’s top five soccer leagues is actually the most competitive?',
    bullets: [
      'Compared league finishes, UEFA Champions League results, and goals scored and conceded.',
      'Found the English Premier League most competitive, with the most different top-four teams, and Italy’s Serie A close behind, with many different winners.',
      'Built the dataset across ten seasons of the five leagues so the comparison was not based on one unusual year.',
    ],
  },
  {
    title: 'Comic-Book Market Research',
    meta: 'Research | Boston University | October 2025 - February 2026',
    category: 'Research',
    stack: ['Market research', 'Statistical analysis', 'Excel'],
    pitch:
      'Tracking a collectibles market over time, and explaining why prices moved.',
    bullets: [
      'Tracked comic-book prices across time periods and researched period events to explain price changes.',
      'Produced weekly market reports plus research on price drivers for the project team.',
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
