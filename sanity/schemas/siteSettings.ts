import { defineType, defineField } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configurações do Site',
  type: 'document',
  fields: [
    defineField({
      name: 'siteName',
      title: 'Nome do Site',
      type: 'string',
      initialValue: 'KSC - Katun Solution Center'
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image'
    }),
    defineField({
      name: 'colors',
      title: 'Cores do Site',
      type: 'object',
      fields: [
        { name: 'primaryBlue', title: 'Azul Primário', type: 'string', initialValue: '#0057B8' },
        { name: 'primaryWhite', title: 'Branco Primário', type: 'string', initialValue: '#FFFFFF' },
        { name: 'primaryBlack', title: 'Preto Primário', type: 'string', initialValue: '#000000' }
      ]
    }),
    defineField({
      name: 'fonts',
      title: 'Fontes',
      type: 'object',
      fields: [
        { name: 'primary', title: 'Fonte Primária', type: 'string', initialValue: 'Avenir Pro' },
        { name: 'secondary', title: 'Fonte Secundária', type: 'string', initialValue: 'Ariana Pro' }
      ]
    }),
    defineField({
      name: 'contact',
      title: 'Informações de Contato',
      type: 'object',
      fields: [
        { name: 'email', title: 'E-mail', type: 'string' },
        { name: 'phone', title: 'Telefone', type: 'string' },
        { name: 'whatsapp', title: 'WhatsApp', type: 'string' },
        { name: 'address', title: 'Endereço', type: 'text' }
      ]
    }),
    defineField({
      name: 'social',
      title: 'Redes Sociais',
      type: 'object',
      fields: [
        { name: 'facebook', title: 'Facebook', type: 'url' },
        { name: 'instagram', title: 'Instagram', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn', type: 'url' },
        { name: 'twitter', title: 'Twitter', type: 'url' }
      ]
    }),
    defineField({
      name: 'analytics',
      title: 'Analytics',
      type: 'object',
      fields: [
        { name: 'googleAnalyticsId', title: 'Google Analytics ID', type: 'string' },
        { name: 'googleAdsId', title: 'Google Ads ID', type: 'string' },
        { name: 'facebookPixelId', title: 'Facebook Pixel ID', type: 'string' }
      ]
    }),
    defineField({
      name: 'seo',
      title: 'SEO Global',
      type: 'object',
      fields: [
        { name: 'defaultTitle', title: 'Título Padrão', type: 'string' },
        { name: 'defaultDescription', title: 'Descrição Padrão', type: 'text' },
        { name: 'defaultKeywords', title: 'Palavras-chave Padrão', type: 'array', of: [{ type: 'string' }] },
        { name: 'ogImage', title: 'Imagen Open Graph', type: 'image' }
      ]
    })
  ]
})
