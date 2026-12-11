export const portfolioInfoQuery = `*[_type == "portfolioInfo"][0]{
  fullName,
  professionalTitle,
  greeting,
  shortIntroduction,
  aboutMeDescription,
  heroPhoto,
  aboutPhoto,
  resumePdf{ asset->{ url } },
  email,
  linkedinUrl,
  githubUrl,
  education,
  university,
  yearLevel,
  expectedGraduation,
  achievements,
  footerText,
  interests
}`

export const skillsQuery = `*[_type == "skill"] | order(displayOrder asc) {
  _id,
  name,
  category,
  icon,
  iconUrl,
  displayOrder
}`

export const projectsQuery = `*[_type == "project"] | order(displayOrder asc) {
  _id,
  title,
  category,
  date,
  shortDescription,
  problemStatement,
  proposedSolution,
  keyFeatures,
  contributions,
  technologies[]{
    name,
    iconUrl
  },
  outcomes,
  coverImage,
  projectImages[]{
    ...,
    asset->,
    caption
  },
  url,
  displayOrder
}`

export const galleryQuery = `*[_type == "galleryItem"] | order(displayOrder asc) {
  _id,
  title,
  category,
  shortDescription,
  keyInsights,
  recommendations,
  images[]{
    ...,
    asset->,
    caption
  },
  tools,
  displayOrder
}`

export const certificationsQuery = `*[_type == "certification"] | order(displayOrder asc) {
  _id,
  title,
  description,
  image,
  verificationUrl,
  displayOrder
}`

export const experienceQuery = `*[_type == "experience"] | order(displayOrder asc) {
  _id,
  organization,
  position,
  location,
  startDate,
  endDate,
  description,
  responsibilities,
  logo,
  displayOrder
}`
