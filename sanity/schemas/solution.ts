import { defineType, defineField } from 'sanity'

export const solution = defineType({
  name: 'solution',
  title: 'Soluções',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome da Solução',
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
      name: 'shortDescription',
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
      name: 'logo',
      title: 'Logo da Solução',
      type: 'image',
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: 'heroImage',
      title: 'Imagen Principal',
      type: 'image',
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: 'features',
      title: 'Funcionalidades',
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
      name: 'benefits',
      title: 'Benefícios',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', title: 'Título', type: 'string' },
          { name: 'description', title: 'Descrição', type: 'text' }
        ]
      }]
    }),
    defineField({
      name: 'screenshots',
      title: 'Capturas de Tela',
      type: 'array',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [
          { name: 'alt', title: 'Texto Alternativo', type: 'string' },
          { name: 'caption', title: 'Legenda', type: 'string' }
        ]
      }]
    }),
    defineField({
      name: 'technicalSpecs',
      title: 'Especificações Técnicas',
      type: 'array',
      of: [{ type: 'block' }]
    }),
    defineField({
      name: 'pricing',
      title: 'Informações de Preço',
      type: 'object',
      fields: [
        { name: 'startingPrice', title: 'Preço Inicial', type: 'string' },
        { name: 'pricingModel', title: 'Modelo de Preço', type: 'string' },
        { name: 'contactForPrice', title: 'Entrar em Contato para Preço', type: 'boolean' }
      ]
    }),
    defineField({
      name: 'relatedSectors',
      title: 'Setores Relacionados',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'sector' }] }]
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
      subtitle: 'shortDescription',
      media: 'logo'
    }
  }
})
