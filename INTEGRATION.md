# 🚀 Guía de Integración KSC Website

## 📋 Configuración de Sanity (Cuenta VendeAmigos)

### 1. **Configurar Proyecto de Sanity**

```bash
# Instalar Sanity CLI globalmente
npm install -g @sanity/cli

# Autenticarse con tu cuenta VendeAmigos
sanity login

# Ver proyectos disponibles
sanity projects list

# Crear nuevo proyecto (opcional)
sanity init
```

### 2. **Configurar Variables de Entorno**

Actualiza el archivo `.env.local` con tus credenciales:

```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID="tu-project-id-aqui"
NEXT_PUBLIC_SANITY_DATASET="production"
SANITY_API_TOKEN="tu-api-token-aqui"

# Vercel Configuration
VERCEL_URL="tu-dominio.vercel.app"
```

### 3. **Obtener Credenciales**

1. **Project ID**: 
   - Ve a [Sanity Manage](https://sanity.io/manage)
   - Selecciona tu proyecto
   - Copia el Project ID del dashboard

2. **API Token**:
   - Ve a API → Tokens
   - Crea un nuevo token con permisos de escritura
   - Copia el token generado

### 4. **Comandos Útiles**

```bash
# Iniciar Sanity Studio localmente
npm run sanity:dev

# Deploy del Studio a Sanity
npm run sanity:deploy

# Build del proyecto Next.js
npm run build

# Deploy a Vercel
vercel --prod
```

## 🚀 Deployment a Vercel

### 1. **Configurar Proyecto en Vercel**

```bash
# Instalar Vercel CLI
npm install -g vercel

# Autenticarse con cuenta VendeAmigos
vercel login

# Deploy inicial
vercel

# Deploy a producción
vercel --prod
```

### 2. **Variables de Entorno en Vercel**

En tu dashboard de Vercel, agrega:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_TOKEN`

### 3. **Configurar Dominio Personalizado**

1. Ve a tu proyecto en Vercel Dashboard
2. Settings → Domains
3. Agrega tu dominio personalizado

## 📱 Accesos Rápidos

- **Website Local**: http://localhost:3001
- **Sanity Studio**: http://localhost:3001/studio (después de configurar)
- **Sanity Manage**: https://sanity.io/manage
- **Vercel Dashboard**: https://vercel.com/dashboard

## 🛠️ Troubleshooting

### Error de Project ID
```bash
# Verificar configuración
sanity debug --secrets
```

### Error de Build
```bash
# Limpiar cache
npm run clean
npm install
npm run build
```

### Error de Variables de Entorno
```bash
# Verificar variables
vercel env ls
```
