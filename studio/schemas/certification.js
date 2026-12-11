export default {
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    { name: 'title',           title: 'Certificate Title',       type: 'string' },
    { name: 'description',     title: 'Description (1 sentence)', type: 'string' },
    { name: 'image',           title: 'Certificate Preview',      type: 'image', options: { hotspot: true } },
    { name: 'verificationUrl', title: 'Verification Link',        type: 'url' },
    { name: 'displayOrder',    title: 'Display Order',            type: 'number' },
  ],
  orderings: [
    { title: 'Display Order', name: 'displayOrderAsc', by: [{ field: 'displayOrder', direction: 'asc' }] },
  ],
}
