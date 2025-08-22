import { defineType, defineField } from 'sanity'

export const navigation = defineType({
  name: 'navigation',
  title: 'Navegação',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título da Navegação',
      type: 'string',
      initialValue: 'Menu Principal'
    }),
    defineField({
      name: 'menuItems',
      title: 'Itens do Menu',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Rótulo', type: 'string' },
          { name: 'href', title: 'Link', type: 'string' },
          { name: 'order', title: 'Ordem', type: 'number' },
          {
            name: 'submenu',
            title: 'Submenu',
            type: 'array',
            of: [{
              type: 'object',
              fields: [
                { name: 'label', title: 'Rótulo', type: 'string' },
                { name: 'href', title: 'Link', type: 'string' }
              ]
            }]
          }
        ]
      }]
    }),
    defineField({
      name: 'ctaButton',
      title: 'Botão de Ação',
      type: 'object',
      fields: [
        { name: 'text', title: 'Texto', type: 'string', initialValue: 'Fale Conosco' },
        { name: 'href', title: 'Link', type: 'string', initialValue: '/contato' },
        { name: 'style', title: 'Estilo', type: 'string', options: {
          list: [
            { title: 'Primary', value: 'primary' },
            { title: 'Secondary', value: 'secondary' }
          ]
        }}
      ]
    })
  ]
})
