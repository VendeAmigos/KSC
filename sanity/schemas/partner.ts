import { defineType, defineField } from 'sanity'

export const partner = defineType({
  name: 'partner',
  title: 'Parceiros',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome do Parceiro',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'logo',
      title: 'Logo do Parceiro',
      type: 'image',
      options: {
        hotspot: true
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url'
    }),
    defineField({
      name: 'description',
      title: 'Descrição',
      type: 'text'
    }),
    defineField({
      name: 'category',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          { title: 'Tecnologia', value: 'technology' },
          { title: 'Software', value: 'software' },
          { title: 'Hardware', value: 'hardware' },
          { title: 'Serviços', value: 'services' },
          { title: 'Consultoria', value: 'consulting' }
        ]
      }
    }),
    defineField({
      name: 'order',
      title: 'Ordem de Exibição',
      type: 'number',
      description: 'Número para ordenar a exibição dos parceiros'
    }),
    defineField({
      name: 'featured',
      title: 'Parceiro Destacado',
      type: 'boolean',
      initialValue: false
    })
  ],
  orderings: [
    {
      title: 'Ordem de Exibição',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }]
    },
    {
      title: 'Nome A-Z',
      name: 'nameAsc',
      by: [{ field: 'name', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
      media: 'logo'
    }
  }
})
