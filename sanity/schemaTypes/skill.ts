import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Frontend', 'Backend', 'DevOps', 'Database', 'ML/AI'],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'color',
      title: 'Color (Hex)',
      type: 'string',
      description: 'Hex color like #61dafb',
      validation: (rule) =>
        rule
          .required()
          .regex(/^#([0-9a-fA-F]{6})$/, {
            name: 'hex',
            invert: false,
          }),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
    },
  },
});
