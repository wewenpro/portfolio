// Fallback data used when Sanity is not yet configured or while loading.
// Replace with real Sanity content via Studio.

export const fallbackPortfolioInfo = {
  fullName: 'Floreine Santos',
  professionalTitle: 'Aspiring Data Scientist',
  greeting: "Hello, I'm",
  shortIntroduction:
    'I explore data through analytics and machine learning to uncover meaningful patterns, generate insights, and support smarter decisions.',
  email: 'floreine.santos.work@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/floreine-santos-724215394/',
  githubUrl: 'https://github.com/loavv',
  education: 'Bachelor of Science in Computer Science, Major in Data Science',
  university: 'Adamson University',
  yearLevel: 'Fourth Year',
  expectedGraduation: 'July 2027',
  achievements: [
    { title: "Consistent Dean's Lister", icon: 'trophy' },
    { title: 'Academic Scholar', icon: 'star' },
  ],
  footerText: 'Designed and developed with love by Floreine Santos ♡',
  interests: ['Data Science', 'Data Analytics', 'Machine Learning', 'Artificial Intelligence', 'Data Visualization'],
  aboutMeDescription: null,
  heroPhoto: null,
  aboutPhoto: null,
  resumePdf: null,
}

export const fallbackSkills = [
  // Data Science & Analytics
  { _id: 's1',  name: 'Python',   category: 'datascience', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', displayOrder: 1 },
  { _id: 's14', name: 'SQL',      category: 'datascience', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg', displayOrder: 2 },
  { _id: 's9',  name: 'Power BI', category: 'datascience', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', displayOrder: 3 },
  { _id: 's10', name: 'Excel',    category: 'datascience', iconUrl: 'https://img.icons8.com/color/96/microsoft-excel-2019.png', displayOrder: 4 },
  // Web & Software Development
  { _id: 's2',  name: 'Java',       category: 'software', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', displayOrder: 1 },
  { _id: 's3',  name: 'C#',         category: 'software', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg', displayOrder: 2 },
  { _id: 's5',  name: 'JavaScript', category: 'software', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', displayOrder: 3 },
  { _id: 's18', name: 'CSS',        category: 'software', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', displayOrder: 4 },
  { _id: 's19', name: 'React',      category: 'software', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', displayOrder: 5 },
  // Tools & Environment
  { _id: 's20', name: 'VS Code',      category: 'tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', displayOrder: 1 },
  { _id: 's21', name: 'Google Colab', category: 'tools', iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg', displayOrder: 2 },
  { _id: 's22', name: 'GitHub',       category: 'tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', displayOrder: 3 },
  { _id: 's23', name: 'Claude', category: 'tools', iconUrl: 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/claude-ai.svg', displayOrder: 4 },
]

// No fallback projects — add yours through Sanity Studio
export const fallbackProjects = []

export const fallbackExperiences = [
  {
    _id: 'e1',
    organization: 'Adamson University, Office of the Dean – Architecture Department',
    position: 'Work Immersion Trainee',
    location: 'Manila, Philippines',
    startDate: 'February 2023',
    endDate: 'March 2023',
    description: 'Completed a work immersion placement supporting administrative operations in the Architecture Department.',
    responsibilities: [
      'Assisted with daily administrative operations',
      'Helped manage physical and digital records',
      'Provided support to faculty and staff',
    ],
    logo: null,
    displayOrder: 1,
  },
  {
    _id: 'e2',
    organization: 'HARAYA Organization',
    position: 'Photographer',
    location: 'Adamson University, Manila, Philippines',
    startDate: 'February 2024',
    endDate: 'May 2024',
    description: 'Served as photographer for HARAYA, an umbrella organization of the Adamson University Computer Science Society.',
    responsibilities: [
      'Documented organizational activities and events through photography',
      'Managed and organized photo archives for publication and social media',
    ],
    logo: null,
    displayOrder: 2,
  },
]
