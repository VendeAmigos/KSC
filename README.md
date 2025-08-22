# 🚀 KSC Website - Katun Solution Center

Sitio web corporativo desarrollado con **Next.js 14**, **Tailwind CSS**, **Sanity CMS** y **Framer Motion**.

## ✨ **Integración con VendeAmigos**

Este proyecto está configurado para funcionar con tu cuenta de **VendeAmigos** en Sanity y Vercel.

### **🔧 Configuración Rápida**

1. **Ejecutar configuración**:
   ```bash
   npm run setup
   # O en Windows:
   setup.bat
   ```

2. **Configurar variables de entorno**:
   Actualizar `.env.local`:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID="tu-project-id"
   NEXT_PUBLIC_SANITY_DATASET="production" 
   SANITY_API_TOKEN="tu-api-token"
   ```

3. **Obtener credenciales**:
   - Ve a [Sanity Manage](https://sanity.io/manage)
   - Inicia sesión con VendeAmigos
   - Copia Project ID y crea API Token

### **🌐 Accesos**
- **Website**: http://localhost:3001
- **Sanity Studio**: http://localhost:3001/studio
- **Docs**: Ver `INTEGRATION.md` para guía completa

## 🚀 Características

- **Framework**: Next.js 14 com App Router
- **TypeScript**: Tipagem completa
- **Estilização**: Tailwind CSS com design system personalizado
- **CMS**: Sanity para edição visual de conteúdo
- **Animações**: Framer Motion
- **SEO**: Otimizado para motores de busca
- **Responsivo**: Design mobile-first
- **Performance**: Otimizado para alta performance

## 📁 Estrutura do Projeto

```
ksc-website/
├── src/
│   ├── app/                    # App Router (Next.js 14)
│   │   ├── globals.css        # Estilos globais
│   │   ├── layout.tsx         # Layout principal
│   │   └── page.tsx           # Página home
│   ├── components/
│   │   ├── blocks/            # Componentes de blocos da página
│   │   │   ├── NavBar.tsx
│   │   │   ├── WelcomeBanner.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── AboutUsSection.tsx
│   │   │   ├── SectorsCarousel.tsx
│   │   │   ├── ExperienceNumbers.tsx
│   │   │   ├── VetoresSection.tsx
│   │   │   ├── HowWeWorkSection.tsx
│   │   │   ├── PartnersCarousel.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/                # Componentes de UI reutilizáveis
│   └── lib/
│       └── sanity.ts          # Configuração do Sanity
├── sanity/
│   └── schemas/               # Schemas do Sanity CMS
│       ├── home.ts           # Schema da página home
│       ├── page.ts           # Schema de páginas genéricas
│       ├── sector.ts         # Schema de setores
│       ├── solution.ts       # Schema de soluções
│       ├── partner.ts        # Schema de parceiros
│       ├── navigation.ts     # Schema de navegação
│       └── siteSettings.ts   # Configurações globais
├── sanity.config.ts          # Configuração do Sanity Studio
└── package.json
```

## 🎨 Design System

### Cores
- **Azul Primário**: #0057B8
- **Branco**: #FFFFFF
- **Preto**: #000000

### Fontes
- **Primária**: Avenir Pro
- **Secundária**: Ariana Pro

### Componentes Reutilizáveis
- `btn-primary`: Botão azul
- `btn-secondary`: Botão branco com borda azul
- `section-padding`: Padding padrão das seções

## 📄 Páginas

### 1. Home (/)
Contém todos os bloques especificados:
- NavBar
- Banner de bienvenida
- Seção de serviços (3 apartados)
- Sobre nós (3 columnas)
- Carrossel de setores
- Números da experiência (animados)
- Vetores/Pilares (scroll horizontal)
- Como trabalhamos (2 columnas)
- Carrossel de parceiros (infinito)

### 2. Páginas de Soluções
- `/solucoes/papercut`
- `/solucoes/megaged`
- `/solucoes/kpax`
- `/solucoes/wiki-alphabet`

### 3. Páginas de Setores (scroll horizontal)
- `/setores/educacao`
- `/setores/saude`
- `/setores/juridico`
- `/setores/industria`
- `/setores/comercio`
- `/setores/governo`

### 4. Outras Páginas
- `/quem-somos`
- `/contato`
- `/provedores`

## 🎯 CMS Sanity - Edição Visual

### Funcionalidades do CMS:

1. **Página Home Completa**
   - Banner de bienvenida (texto, botón, imagen de fondo)
   - Serviços (título, descripción, ícono para cada uno)
   - Sobre nós (textos, imágenes)
   - Números da experiência (valores animados)
   - Vetores (título, descripción, imágenes de fondo)
   - Como trabalhamos (textos e imagen)

2. **Gestão de Setores**
   - Nome, descripción, imagen, color
   - Características e soluções
   - Depoimentos de clientes
   - SEO individualizado

3. **Gestão de Soluções**
   - Información completa (nome, descripción, logo, imágenes)
   - Funcionalidades e benefícios
   - Capturas de tela
   - Especificações técnicas
   - Información de preço
   - Setores relacionados

4. **Gestão de Parceiros**
   - Logo, nome, website, descripción
   - Categorias e ordem de exibição
   - Parceiros destacados

5. **Configurações Globais**
   - Cores do site
   - Información de contato
   - Redes sociais
   - Analytics (Google Ads, Facebook Pixel)
   - SEO global

### Vantagens do CMS:
- ✅ Edição visual em tempo real
- ✅ Gestão de imágenes otimizada
- ✅ SEO por página
- ✅ Versionamento de conteúdo
- ✅ Preview antes de publicar
- ✅ Colaboração entre equipes
- ✅ API de conteúdo para integração com Google Ads
- ✅ Estrutura para WhatsApp integration

## 🛠️ Configuração

### 1. Instalação
\`\`\`bash
npm install
\`\`\`

### 2. Configuração do Sanity
1. Crie uma conta no Sanity.io
2. Crie um novo projeto
3. Configure as variáveis de ambiente:

\`\`\`env
NEXT_PUBLIC_SANITY_PROJECT_ID=seu-project-id
NEXT_PUBLIC_SANITY_DATASET=production
\`\`\`

### 3. Executar o projeto
\`\`\`bash
npm run dev
\`\`\`

### 4. Acessar o Sanity Studio
\`\`\`bash
npx sanity studio
\`\`\`

## 📱 Responsividade

O site é completamente responsivo com:
- Design mobile-first
- Breakpoints otimizados
- Navegação mobile com menu hamburger
- Carrosseis adaptáveis
- Imágenes otimizadas para diferentes tamanhos

## ⚡ Performance

- **Next.js 14**: Server-side rendering e static generation
- **Otimização de imágenes**: Automática com Next.js Image
- **Lazy loading**: Componentes carregados sob demanda
- **Animações**: Otimizadas com Framer Motion
- **SEO**: Meta tags dinâmicas e estrutura semântica

## 🎯 Integração para Vendas

### Google Ads
- Pixel de conversão configurável
- Eventos de tracking personalizados
- Landing pages otimizadas

### WhatsApp
- Links diretos configuráveis
- Mensagens pré-definidas
- Botões de contato em seções estratégicas

### E-mail Marketing
- Formulários de contato integrados
- Captura de leads
- Newsletter signup

## 🔧 Próximos Passos

1. **Configurar Sanity**: Criar projeto e configurar variáveis
2. **Adicionar Conteúdo**: Popular o CMS com informações reais
3. **Imágenes**: Fazer upload das imágenes dos parceiros e setores
4. **Configurar Analytics**: Adicionar Google Analytics e Google Ads
5. **Configurar WhatsApp**: Definir números e mensagens
6. **Deploy**: Fazer deploy no Vercel
7. **Domínio**: Configurar domínio personalizado

## 🎨 Customização

O projeto foi estruturado para fácil customização:
- **Cores**: Modificar em `tailwind.config.js`
- **Fontes**: Atualizar em `globals.css`
- **Componentes**: Estrutura modular para fácil edição
- **Animações**: Configuráveis via Framer Motion
- **CMS**: Schemas extensíveis para novos campos
