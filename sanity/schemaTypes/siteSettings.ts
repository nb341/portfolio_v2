import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'navItems',
      title: 'Navigation Items',
      type: 'array',
      of: [
        defineField({
          name: 'navItem',
          title: 'Nav Item',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'sectionId',
              title: 'Section ID',
              type: 'string',
              description: 'Matches the section id on the page (e.g. "skills").',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'subhead',
          title: 'Subhead',
          type: 'string',
        }),
        defineField({
          name: 'ctaLinks',
          title: 'CTA Links',
          type: 'array',
          of: [
            defineField({
              name: 'ctaLink',
              title: 'CTA Link',
              type: 'object',
              fields: [
                defineField({
                  name: 'label',
                  title: 'Label',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'url',
                  title: 'URL',
                  type: 'url',
                  validation: (rule) => rule.required(),
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'sectionTitles',
      title: 'Section Titles',
      type: 'object',
      fields: [
        defineField({ name: 'skillsTitle', title: 'Skills Title', type: 'string' }),
        defineField({ name: 'projectsTitle', title: 'Projects Title', type: 'string' }),
        defineField({ name: 'certificatesTitle', title: 'Certificates Title', type: 'string' }),
        defineField({ name: 'gameTitle', title: 'Game Title', type: 'string' }),
        defineField({ name: 'blogTitle', title: 'Blog Title', type: 'string' }),
        defineField({ name: 'techStackTitle', title: 'Tech Stack Title', type: 'string' }),
      ],
    }),
    defineField({
      name: 'skillsHelperText',
      title: 'Skills Helper Text',
      type: 'string',
    }),
    defineField({
      name: 'gameControlsText',
      title: 'Game Controls Text',
      type: 'string',
    }),
    defineField({
      name: 'footerText',
      title: 'Footer Text',
      type: 'string',
    }),
    defineField({
      name: 'projectCategories',
      title: 'Project Categories',
      type: 'array',
      of: [
        defineField({
          name: 'projectCategory',
          title: 'Project Category',
          type: 'object',
          fields: [
            defineField({
              name: 'id',
              title: 'ID',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'blogCategories',
      title: 'Blog Categories',
      type: 'array',
      of: [
        defineField({
          name: 'blogCategory',
          title: 'Blog Category',
          type: 'object',
          fields: [
            defineField({
              name: 'id',
              title: 'ID',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'siteTitle',
      subtitle: 'siteDescription',
    },
  },
});
