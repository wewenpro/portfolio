export default {
  name: 'portfolioInfo',
  title: 'Portfolio Information',
  type: 'document',
  fields: [
    { name: 'fullName', title: 'Full Name', type: 'string' },
    { name: 'professionalTitle', title: 'Professional Title', type: 'string' },
    { name: 'greeting', title: 'Greeting Text', type: 'string', description: 'e.g. Hello, I\'m' },
    { name: 'shortIntroduction', title: 'Short Introduction', type: 'text', rows: 3 },
    { name: 'aboutMeDescription', title: 'About Me Description', type: 'array', of: [{ type: 'block' }] },
    { name: 'heroPhoto', title: 'Hero Photo', type: 'image', options: { hotspot: true } },
    { name: 'aboutPhoto', title: 'About Me Photo', type: 'image', options: { hotspot: true } },
    { name: 'resumePdf', title: 'Resume PDF', type: 'file', options: { accept: '.pdf' } },
    { name: 'email', title: 'Email Address', type: 'string' },
    { name: 'linkedinUrl', title: 'LinkedIn URL', type: 'url' },
    { name: 'githubUrl', title: 'GitHub URL', type: 'url' },
    { name: 'education', title: 'Education / Degree', type: 'string' },
    { name: 'university', title: 'University', type: 'string' },
    { name: 'yearLevel', title: 'Year Level', type: 'string' },
    { name: 'expectedGraduation', title: 'Expected Graduation', type: 'string' },
    {
      name: 'achievements',
      title: 'Achievements',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Achievement Title', type: 'string' },
            { name: 'icon', title: 'Icon Emoji', type: 'string', description: 'e.g. 🏆 or ⭐' },
          ],
        },
      ],
    },
    { name: 'footerText', title: 'Footer Text', type: 'string' },
    { name: 'interests', title: 'Interests', type: 'array', of: [{ type: 'string' }] },
  ],
}
