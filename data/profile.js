// All text on the site lives here. Edit this file to update the portfolio.

// Set these in .env.local, or in your host's environment variables. See .env.example.
export const email = process.env.NEXT_PUBLIC_EMAIL || '';
export const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL || '';

export const github = 'https://github.com/datawith-debaditya';
// Repos that still live in the earlier GitHub account.
const oldGithub = 'https://github.com/debadityasingh8972';
export const linkedin = 'https://www.linkedin.com/in/debaditya-singh-402846198/';

export const socials = [
  ['GitHub', github],
  ['LinkedIn', linkedin],
  ['X', 'https://twitter.com/debaditya5972'],
  ['Instagram', 'https://www.instagram.com/debaditya_singh_5972/'],
];

export const intro = {
  name: 'Debaditya Singh',
  kana: 'デバディティヤ・シン',
  role: 'Data Engineer',
  text: 'I build and optimize cloud ETL and ELT pipelines, orchestration workflows and analytics on Google Cloud and Microsoft Azure, with 2+ years of professional experience in Python, SQL and Apache Airflow.',
};

export const skills = [
  {
    icon: 'pipeline',
    title: 'Data pipelines',
    points: [
      'Building ETL and ELT pipelines in Python and PySpark',
      'Developing and orchestrating Apache Airflow DAGs',
      'Validating and reconciling data, and tracing pipeline failures to their root cause',
    ],
    tools: ['Python', 'SQL', 'PySpark', 'Apache Airflow', 'Batch processing', 'Data quality'],
  },
  {
    icon: 'warehouse',
    title: 'Cloud and data modeling',
    points: [
      'Designing BigQuery data models on Google Cloud',
      'Tuning SQL through partitioning, clustering and refactoring',
      'Layering data on Azure with the Medallion architecture',
    ],
    tools: [
      'BigQuery',
      'Cloud Storage',
      'Azure Data Factory',
      'ADLS Gen2',
      'Azure Databricks',
      'Unity Catalog',
      'Oracle SQL',
      'MySQL',
    ],
  },
  {
    icon: 'dashboard',
    title: 'Business intelligence',
    points: [
      'Building dashboards in Looker and Looker Studio on BigQuery models',
      'Setting up self-serve reporting for business teams',
      'Delivering through Agile and Scrum, with work tracked in Jira',
    ],
    tools: ['Looker', 'Looker Studio', 'Data visualization', 'Jira', 'Git', 'GitHub'],
  },
];

export const fullStack = {
  title: 'Full stack background',
  text: 'Before data engineering I built web apps end to end, from interface design to back end and deployment.',
  tools: [
    'JavaScript',
    'React',
    'Redux',
    'Next.js',
    'Node.js',
    'Express',
    'Tailwind CSS',
    'MongoDB',
    'PostgreSQL',
    'Docker',
    'Figma',
    'C++',
    'C',
  ],
};

export const currentJob = {
  dates: 'April 2024 to present',
  title: 'Data Engineer Analyst',
  company: 'Accenture, Pune',
  promotion: 'Promoted from Associate Software Engineer',
  points: [
    'Design and maintain complex BigQuery SQL for enterprise-scale reporting for a US healthcare client',
    'Build Python-based Airflow DAGs that schedule ETL pipelines and data exports',
    'Own root cause analysis, debugging and incident resolution for production pipelines',
    'Build Looker and Looker Studio dashboards for 5+ stakeholder teams',
    'Work with onshore and offshore teams under Agile to ship enhancements and deployments on schedule',
  ],
  stats: [
    ['40%', 'less average BigQuery query time'],
    ['50%', 'less manual processing, with 7+ Airflow DAGs'],
    ['50%', 'fewer downstream data discrepancies'],
    ['99%', 'uptime across 24x7 reporting systems'],
    ['40 hours', 'of manual work saved each month'],
  ],
};

export const earlier = [
  {
    title: 'Internships',
    jobs: [
      {
        title: 'SDE Backend',
        at: 'O(1) Coding Club, Aug to Nov 2023',
        text: 'Developed and deployed a URL shortener with Django, React and Python. Built its RESTful API endpoints for integration with external services, custom URL aliases and analytics tracking.',
      },
      {
        title: 'Blockchain UI Developer Intern',
        at: 'RadicalX, Sep to Dec 2022',
        text: 'Modified UI components and revised Solidity smart contracts on a team project, and helped build its documents page from scratch. Used web3 plugins and worked in an Agile process.',
      },
    ],
  },
  {
    title: 'Volunteering',
    jobs: [
      {
        title: 'Gaudmire Member',
        at: 'Buildspace, Aug to Sep 2023',
        text: 'Helped create and deploy a new chat application across development, operations and DevOps tasks.',
      },
      {
        title: 'Open Source Contributor',
        at: 'GirlScript Summer of Code, May to Jul 2023',
        text: 'Shipped UI updates and new features across multiple open source projects.',
      },
      {
        title: 'Program Developer',
        at: 'Forage, Jun to Aug 2022',
        text: 'Identified sensitive personal data, ran a security maturity assessment, set access policies and secured the development lifecycle.',
      },
    ],
  },
];

// The first project gets the full-width panel. `art` names a drawing in lib/art.js.
export const projects = [
  {
    art: 'pipe',
    wideArt: 'pipeWide',
    title: 'Azure data pipeline for Spotify',
    date: 'Sept 2025',
    url: 'https://github.com/datawith-debaditya/spotify-azureProject',
    text: 'End-to-end pipeline that ingests, stores and transforms Spotify streaming data. PySpark jobs clean and deduplicate it through bronze, silver and gold layers, orchestrated in Data Factory, with access governed by Unity Catalog.',
    tools: ['Azure Data Factory', 'ADLS Gen2', 'Databricks', 'PySpark', 'Unity Catalog'],
  },
  {
    art: 'ai',
    title: 'Genius AI Platform',
    date: 'June to Sept 2023',
    url: `${oldGithub}/Genius-ai-saas`,
    text: 'Full stack web app to generate images, videos and code snippets and chat with AI, with secure sign-in through Clerk.',
    tools: ['Next.js 13', 'Node.js', 'OpenAI API', 'Tailwind CSS', 'Shadcn UI'],
  },
  {
    art: 'nft',
    title: 'NFT Marketplace',
    date: '2023',
    url: `${oldGithub}/nft-marketplace-demo`,
    text: 'Full stack marketplace on the Ethereum blockchain to list, buy and sell NFTs.',
    tools: ['Solidity', 'React', 'Next.js', 'Hardhat'],
  },
  {
    art: 'cyber',
    title: 'Cyber-Fiction',
    date: '2023',
    url: `${oldGithub}/Cyber-fiction`,
    text: 'Scroll-driven animation drawn on canvas with Locomotive Scroll and GSAP.',
    tools: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
  },
  {
    art: 'sky',
    title: 'Weather App',
    date: '2023',
    url: `${oldGithub}/weather-forecast`,
    text: 'Single-page forecast with current conditions and the next 5 days for any city in the world, from a public API.',
    tools: ['React', 'JavaScript', 'CSS'],
  },
  {
    art: 'tiles',
    title: '2048 Game',
    date: '2023',
    url: `${oldGithub}/2048-game-animated`,
    text: 'Animated puzzle game: combine matching numbers until the board shows 2048.',
    tools: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    art: 'drop',
    title: 'Sherry-animation',
    date: '2023',
    url: `${oldGithub}/Animated-webPage`,
    text: 'Smooth liquid click animation that moves between components.',
    tools: ['JavaScript', 'CSS'],
  },
];

export const degree = {
  title: 'B.Tech. in Computer Science & Engineering',
  school: 'Neotia Institute of Technology Management and Science (MAKAUT)',
  url: 'https://www.tnu.in/',
  dates: 'Aug 2019 to May 2023',
  cgpa: '8.87',
  points: [
    'Data structures, algorithms, DBMS, operating systems, computer architecture and networks',
    'Selected for the Merit cum Means Scholarship',
    'Organised tech hackathons and a skill development bootcamp on campus',
  ],
};

export const school = {
  title: 'Class 5 to 10 and 12',
  school: 'Berhampore J.N. Academy',
  url: 'https://school.banglarshiksha.gov.in/ws/website/index/19073101607',
  dates: '2011 to 2019',
  text: 'Passed the 10th boards with 90% and the 12th with 82%, studying pure science, mathematics, physics and biology.',
};

export const certificates = [
  ['Machine Learning', 'Stanford, Andrew Ng', 'https://coursera.org/share/f7c1f06669017d5065802523679c7fc7'],
  [
    'AWS Machine Learning',
    'AWS, Blaine Sundrud',
    'https://www.coursera.org/account/accomplishments/verify/ZD97WXS8CDQ9',
  ],
  [
    'Introduction to Computer Vision and Image Processing',
    'IBM, Joseph Santarcangelo',
    'https://coursera.org/share/8cd3b84022c203ef5d9ca571ba64b975',
  ],
  ['Introduction to Cloud Identity', 'Google Cloud', 'https://coursera.org/share/e789daf6d4e9bc8a83aa45aa61d7d534'],
  [
    'Version Control with Git',
    'Atlassian, Steve Byrnes',
    'https://coursera.org/share/3b0c11703a8b4d71acfcd7e45d6fefc9',
  ],
  [
    'Java Programming: Solving Problems with Software',
    'Coursera',
    'https://coursera.org/share/fc69e48bdcaa796396e79311eca3be14',
  ],
];

export const codingProfiles = [
  ['LeetCode, 200+ solved', 'https://leetcode.com/debaditya_007/'],
  ['CodeSandbox', 'https://codesandbox.io/u/debadityasingh8972'],
  ['Coding Ninjas', 'https://www.codingninjas.com/studio/profile/dev_debaditya'],
  ['Upwork', 'https://www.upwork.com/freelancers/~0161891d7c1e235507'],
];

export const contact = {
  text: 'Message me and I will reply within 24 hours. I can help you with data pipelines, BigQuery, Airflow, Looker and cloud data engineering.',
  place: 'Pune, India',
};
