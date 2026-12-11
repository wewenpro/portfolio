export default {
  name: 'galleryItem',
  title: 'Data Science & Analytics Gallery',
  type: 'document',
  fields: [
    { name: 'title',            title: 'Title',             type: 'string' },
    { name: 'category',         title: 'Category',          type: 'string', description: 'e.g. Dashboard, EDA, Report' },
    { name: 'shortDescription', title: 'Short Description', type: 'text', rows: 2 },
    {
      name: 'keyInsights',
      title: 'Key Insights',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'recommendations',
      title: 'Recommendations',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'images',
      title: 'Images / Screenshots',
      type: 'array',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
      }],
    },
    {
      name: 'tools',
      title: 'Tools Used',
      type: 'array',
      of: [{ type: 'string' }],
    },
    { name: 'displayOrder', title: 'Display Order', type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', name: 'displayOrderAsc', by: [{ field: 'displayOrder', direction: 'asc' }] },
  ],
}
