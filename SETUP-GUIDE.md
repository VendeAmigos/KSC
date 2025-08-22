📋 **GUÍA DE CONFIGURACIÓN COMPLETA**

# 🚀 KSC Website - Configuración Sanity + GitHub + Vercel

## ✅ **LO QUE YA ESTÁ CONFIGURADO:**

✅ Proyecto Next.js funcionando en http://localhost:3001
✅ Sanity CLI instalado y autenticado
✅ Project ID configurado: `uo72upjk`
✅ Estructura de archivos preparada

## 📋 **PASOS PENDIENTES:**

### **1. CONFIGURAR SANITY API TOKEN**

1. **Ve a**: https://sanity.io/manage/project/uo72upjk/api/tokens
2. **Crea un nuevo token**:
   - Name: "KSC Website Production"
   - Permissions: "Editor" o "Admin"
3. **Copia el token** y actualiza `.env.local`:
   ```env
   SANITY_API_TOKEN="tu-token-copiado-aqui"
   ```

### **2. CONFIGURAR GITHUB**

#### **Opción A: GitHub Desktop (Más fácil)**
1. Descargar: https://desktop.github.com/
2. Instalar y autenticarse con VendeAmigos
3. "Add an Existing Repository" → Seleccionar esta carpeta
4. "Publish repository" → Hacer público ✅

#### **Opción B: Git CLI**
```bash
# Instalar Git desde: https://git-scm.com/download/win
# Luego ejecutar:
git init
git add .
git commit -m "Initial commit: KSC Website"
git branch -M main
git remote add origin https://github.com/VendeAmigos/ksc-website.git
git push -u origin main
```

### **3. CONFIGURAR VERCEL**

1. **Ve a**: https://vercel.com/dashboard
2. **Autentícate** con cuenta VendeAmigos
3. **Import Project** → Conectar GitHub
4. **Seleccionar** repositorio ksc-website
5. **Configurar variables de entorno**:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID = uo72upjk
   NEXT_PUBLIC_SANITY_DATASET = production
   SANITY_API_TOKEN = [tu-token-de-sanity]
   ```
6. **Deploy** 🚀

## 🎯 **ORDEN RECOMENDADO:**

1. ✅ **Sanity Token** (5 min)
2. ✅ **GitHub Repository** (10 min)
3. ✅ **Vercel Deploy** (5 min)
4. ✅ **Verificar funcionamiento** (5 min)

## 🔗 **ENLACES ÚTILES:**

- **Sanity Project**: https://sanity.io/manage/project/uo72upjk
- **GitHub**: https://github.com/VendeAmigos
- **Vercel**: https://vercel.com/dashboard
- **Website Local**: http://localhost:3001
- **Sanity Studio**: http://localhost:3001/studio (después del token)

## 🆘 **¿NECESITAS AYUDA?**

Solo dime en qué paso estás y te ayudo específicamente:
- "Ya tengo el token de Sanity"
- "GitHub está listo"
- "Vercel configurado"
- etc.

¡Vamos paso a paso! 🚀
