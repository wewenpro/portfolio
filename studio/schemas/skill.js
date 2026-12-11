export default {
  name: 'skill',
  title: 'Technical Skill',
  type: 'document',
  fields: [
    { name: 'name', title: 'Skill Name', type: 'string' },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Programming Languages', value: 'programming' },
          { title: 'Data Science & Analytics', value: 'datascience' },
          { title: 'Machine Learning & AI', value: 'ml' },
          { title: 'Databases', value: 'databases' },
          { title: 'Web Development', value: 'webdev' },
          { title: 'Development Tools', value: 'tools' },
        ],
      },
    },
    { name: 'icon', title: 'Icon Image', type: 'image', options: { hotspot: true } },
    { name: 'iconUrl', title: 'Icon URL (alternative)', type: 'url', description: 'Use a CDN icon URL if not uploading an image' },
    { name: 'displayOrder', title: 'Display Order', type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', name: 'displayOrderAsc', by: [{ field: 'displayOrder', direction: 'asc' }] },
  ],
}
