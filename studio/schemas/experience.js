export default {
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    { name: 'organization', title: 'Organization / Company', type: 'string' },
    { name: 'position', title: 'Position / Role', type: 'string' },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'startDate', title: 'Start Date', type: 'string', description: 'e.g. February 2023' },
    { name: 'endDate', title: 'End Date', type: 'string', description: 'e.g. March 2023 or Present' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'responsibilities', title: 'Responsibilities', type: 'array', of: [{ type: 'string' }] },
    { name: 'logo', title: 'Organization Logo / Image', type: 'image', options: { hotspot: true } },
    { name: 'displayOrder', title: 'Display Order', type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', name: 'displayOrderAsc', by: [{ field: 'displayOrder', direction: 'asc' }] },
  ],
}
