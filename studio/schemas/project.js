export default {
  name: 'project',
  title: 'Featured Academic & Research Project',
  type: 'document',
  fields: [
    { name: 'title',            title: 'Project Title',        type: 'string' },
    { name: 'category',         title: 'Category',             type: 'string' },
    { name: 'date',             title: 'Date',                 type: 'string', description: 'e.g. July 2026' },
    { name: 'shortDescription', title: 'Short Description',    type: 'text', rows: 2 },
    { name: 'problemStatement', title: 'Problem Statement',    type: 'text', rows: 3 },
    { name: 'proposedSolution', title: 'Proposed Solution',    type: 'text', rows: 3 },
    {
      name: 'keyFeatures',
      title: 'Key Features',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'contributions',
      title: 'Contributions',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'name',    title: 'Technology Name', type: 'string' },
          { name: 'iconUrl', title: 'Icon URL',        type: 'url' },
        ],
      }],
    },
    { name: 'outcomes',      title: 'Outcomes',           type: 'text', rows: 2 },
    { name: 'coverImage',    title: 'Cover Image',        type: 'image', options: { hotspot: true } },
    {
      name: 'projectImages',
      title: 'Project Images',
      type: 'array',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
      }],
    },
    { name: 'url',          title: 'Project URL (website or repo)', type: 'url' },
    { name: 'displayOrder', title: 'Display Order', type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', name: 'displayOrderAsc', by: [{ field: 'displayOrder', direction: 'asc' }] },
  ],
}
