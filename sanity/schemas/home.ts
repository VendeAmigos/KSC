import { defineType, defineField } from 'sanity'

export const home = defineType({
  name: 'home',
  title: 'Página Home',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título da Página',
      type: 'string',
      initialValue: 'Home'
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
    }),
    defineField({
      name: 'welcomeBanner',
      title: 'Banner de Bienvenida',
      type: 'object',
      fields: [
        { name: 'title', title: 'Título', type: 'string', initialValue: 'BEM VINDO À KSC!' },
        { name: 'subtitle', title: 'Subtítulo', type: 'text', initialValue: 'Expertise, tecnologia e inteligência a favor da transformação digital a favor do MPS.' },
        { name: 'buttonText', title: 'Texto do Botão', type: 'string', initialValue: 'Conheça a KSC' },
        { name: 'backgroundImage', title: 'Imagen de Fondo', type: 'image' }
      ]
    }),
    defineField({
      name: 'servicesSection',
      title: 'Seção de Serviços',
      type: 'object',
      fields: [
        {
          name: 'services',
          title: 'Serviços',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              { name: 'title', title: 'Título', type: 'string' },
              { name: 'description', title: 'Descrição', type: 'text' },
              { name: 'icon', title: 'Ícone (emoji)', type: 'string' }
            ]
          }]
        }
      ]
    }),
    defineField({
      name: 'aboutSection',
      title: 'Seção Sobre Nós',
      type: 'object',
      fields: [
        { name: 'title', title: 'Título', type: 'string', initialValue: 'Sobre Nós' },
        { name: 'subtitle', title: 'Subtítulo', type: 'string', initialValue: 'Temos a solução que você precisa' },
        { name: 'description', title: 'Descrição', type: 'text' },
        { name: 'mainImage', title: 'Imagen Principal', type: 'image' },
        { name: 'teamImage', title: 'Imagen do Time', type: 'image' },
        { name: 'teamTitle', title: 'Título do Time', type: 'string', initialValue: 'Equipe Profissional' },
        { name: 'teamDescription', title: 'Descrição do Time', type: 'text' }
      ]
    }),
    defineField({
      name: 'experienceNumbers',
      title: 'Números da Experiência',
      type: 'object',
      fields: [
        { name: 'title', title: 'Título', type: 'string', initialValue: 'Nossa Experiência' },
        { name: 'description', title: 'Descrição', type: 'text' },
        {
          name: 'stats',
          title: 'Estatísticas',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              { name: 'number', title: 'Número', type: 'number' },
              { name: 'suffix', title: 'Sufixo', type: 'string' },
              { name: 'label', title: 'Rótulo', type: 'string' },
              { name: 'color', title: 'Cor', type: 'string' }
            ]
          }]
        }
      ]
    }),
    defineField({
      name: 'vetoresSection',
      title: 'Seção Vetores',
      type: 'object',
      fields: [
        { name: 'title', title: 'Título', type: 'string', initialValue: 'Nossos Vetores' },
        { name: 'description', title: 'Descrição', type: 'text' },
        {
          name: 'vetores',
          title: 'Vetores',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              { name: 'title', title: 'Título', type: 'string' },
              { name: 'description', title: 'Descrição', type: 'text' },
              { name: 'icon', title: 'Ícone', type: 'string' },
              { name: 'backgroundImage', title: 'Imagen de Fondo', type: 'image' }
            ]
          }]
        }
      ]
    }),
    defineField({
      name: 'howWeWorkSection',
      title: 'Seção Como Trabalhamos',
      type: 'object',
      fields: [
        { name: 'title', title: 'Título', type: 'string', initialValue: 'Como trabalhamos' },
        { name: 'subtitle', title: 'Subtítulo', type: 'string', initialValue: 'A KSC Entrega soluções' },
        { name: 'image', title: 'Imagen', type: 'image' },
        {
          name: 'workItems',
          title: 'Itens de Trabalho',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              { name: 'title', title: 'Título', type: 'string' },
              { name: 'description', title: 'Descrição', type: 'text' }
            ]
          }]
        }
      ]
    })
  ]
})
