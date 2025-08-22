import { defineType, defineField } from 'sanity'

export const sector = defineType({
  name: 'sector',
  title: 'Setores',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome do Setor',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Descrição Breve',
      type: 'text'
    }),
    defineField({
      name: 'detailedDescription',
      title: 'Descrição Detalhada',
      type: 'array',
      of: [{ type: 'block' }]
    }),
    defineField({
      name: 'icon',
      title: 'Ícone (emoji ou SVG)',
      type: 'string'
    }),
    defineField({
      name: 'image',
      title: 'Imagen Principal',
      type: 'image',
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: 'color',
      title: 'Cor do Setor',
      type: 'string',
      description: 'Cor em hexadecimal (ex: #0057B8)'
    }),
    defineField({
      name: 'features',
      title: 'Características/Soluções',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', title: 'Título', type: 'string' },
          { name: 'description', title: 'Descrição', type: 'text' },
          { name: 'icon', title: 'Ícone', type: 'string' }
        ]
      }]
    }),
    defineField({
      name: 'testimonials',
      title: 'Depoimentos',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'clientName', title: 'Nome do Cliente', type: 'string' },
          { name: 'clientRole', title: 'Cargo', type: 'string' },
          { name: 'testimonial', title: 'Depoimento', type: 'text' },
          { name: 'clientImage', title: 'Foto do Cliente', type: 'image' }
        ]
      }]
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'metaTitle', title: 'Meta Título', type: 'string' },
        { name: 'metaDescription', title: 'Meta Descrição', type: 'text' },
        { name: 'keywords', title: 'Palavras-chave', type: 'array', of: [{ type: 'string' }] }
      ]
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'description',
      media: 'image'
    }
  }
})
