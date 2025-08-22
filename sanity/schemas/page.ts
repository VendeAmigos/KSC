import { defineType, defineField } from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Páginas',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título da Página',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'pageType',
      title: 'Tipo de Página',
      type: 'string',
      options: {
        list: [
          { title: 'Quem Somos', value: 'about' },
          { title: 'Contato', value: 'contact' },
          { title: 'Provedores', value: 'providers' },
          { title: 'Página Genérica', value: 'generic' }
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'banner',
      title: 'Banner da Página',
      type: 'object',
      fields: [
        { name: 'title', title: 'Título', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text' },
        { name: 'backgroundImage', title: 'Imagen de Fondo', type: 'image' }
      ]
    }),
    defineField({
      name: 'content',
      title: 'Conteúdo',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'alt', title: 'Texto Alternativo', type: 'string' },
            { name: 'caption', title: 'Legenda', type: 'string' }
          ]
        }
      ]
    }),
    defineField({
      name: 'contactInfo',
      title: 'Informações de Contato',
      type: 'object',
      hidden: ({ document }) => document?.pageType !== 'contact',
      fields: [
        { name: 'email', title: 'E-mail', type: 'string' },
        { name: 'phone', title: 'Telefone', type: 'string' },
        { name: 'whatsapp', title: 'WhatsApp', type: 'string' },
        { name: 'address', title: 'Endereço', type: 'text' },
        { name: 'businessHours', title: 'Horário de Funcionamento', type: 'text' }
      ]
    }),
    defineField({
      name: 'contactForm',
      title: 'Formulário de Contato',
      type: 'object',
      hidden: ({ document }) => document?.pageType !== 'contact',
      fields: [
        { name: 'title', title: 'Título do Formulário', type: 'string' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text' },
        { name: 'submitText', title: 'Texto do Botão', type: 'string' },
        { name: 'successMessage', title: 'Mensagem de Sucesso', type: 'text' }
      ]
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
      title: 'title',
      subtitle: 'pageType'
    }
  }
})
