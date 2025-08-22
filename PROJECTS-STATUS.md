# 🚀 KSC Website - Proyectos Nuevos Configurados

## ✅ **PROYECTOS CREADOS EXITOSAMENTE**

### 📱 **Sanity CMS**
- **Project Name**: ksc
- **Project ID**: `t6mz9vxd`
- **Organization**: VendeAmigos
- **Dataset**: production
- **Dashboard**: https://www.sanity.io/manage/project/t6mz9vxd
- **Status**: ✅ Configurado y funcionando

### 🌐 **Vercel**
- **Account**: dnarykaze@gmail.com (VendeAmigos)
- **Project Name**: ksc-website
- **Domain**: ksc-website.vercel.app (pendiente)
- **Status**: ✅ CLI autenticado

### 📂 **GitHub**
- **Repository**: ksc-website (pendiente de crear)
- **Organization**: VendeAmigos
- **Status**: ⏳ Pendiente (requiere Git)

---

## 📋 **PASOS PENDIENTES**

### 🔑 **1. Configurar API Token de Sanity**
```bash
# Ve a: https://www.sanity.io/manage/project/t6mz9vxd/api/tokens
# Crea token: "KSC Website Token"
# Permisos: Editor
# Actualiza .env.local con el token generado
```

### 🔧 **2. Instalar Git**
```bash
# Descargar: https://git-scm.com/download/win
# Instalar con configuración por defecto
# Reiniciar VS Code
```

### 📂 **3. Crear Repositorio GitHub**

**Opción A - GitHub Desktop (Recomendado):**
```bash
# 1. Descargar: https://desktop.github.com/
# 2. Instalar y autenticarse con VendeAmigos
# 3. "Add an Existing Repository" → Esta carpeta
# 4. "Publish repository" → Nombre: "ksc-website"
# 5. Hacer público ✅
```

**Opción B - Git CLI:**
```bash
git init
git add .
git commit -m "KSC Website - Initial commit"
git branch -M main
git remote add origin https://github.com/VendeAmigos/ksc-website.git
git push -u origin main
```

### 🚀 **4. Deploy en Vercel**
```bash
# 1. Ve a: https://vercel.com/dashboard
# 2. "Import Project" → Conectar GitHub
# 3. Seleccionar "ksc-website"
# 4. Configurar variables de entorno:
#    - NEXT_PUBLIC_SANITY_PROJECT_ID = t6mz9vxd
#    - NEXT_PUBLIC_SANITY_DATASET = production
#    - SANITY_API_TOKEN = [tu-token-copiado]
# 5. Deploy! 🚀
```

---

## 🔗 **ENLACES ÚTILES**

- **Website Local**: http://localhost:3001
- **Sanity Studio**: http://localhost:3001/studio
- **Sanity Project**: https://www.sanity.io/manage/project/t6mz9vxd
- **Vercel Dashboard**: https://vercel.com/dashboard
- **GitHub Desktop**: https://desktop.github.com/
- **Git Download**: https://git-scm.com/download/win

---

## 🛠️ **COMANDOS ÚTILES**

```bash
# Desarrollo
npm run dev              # Servidor desarrollo

# Build  
npm run build            # Build producción
npm run start            # Servidor producción

# Sanity
npm run sanity:dev       # Sanity Studio local
npm run sanity:deploy    # Deploy Studio

# Verificación
node check-config.js     # Verificar configuración

# Instrucciones
new-projects-setup.bat   # Ver instrucciones completas
```

---

## 🎯 **RESULTADO FINAL**

Una vez completados todos los pasos:
- **Website**: https://ksc-website.vercel.app
- **CMS**: https://ksc-website.vercel.app/studio
- **Repository**: https://github.com/VendeAmigos/ksc-website

---

## 📞 **¿Necesitas Ayuda?**

Ejecuta: `new-projects-setup.bat` para ver instrucciones paso a paso.

¡Todo está listo para el siguiente paso! 🚀
