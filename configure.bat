@echo off
echo.
echo 🚀 CONFIGURACION KSC WEBSITE
echo.
echo ✅ Estado actual:
echo - Proyecto Next.js: FUNCIONANDO
echo - Sanity CLI: INSTALADO Y AUTENTICADO  
echo - Project ID: uo72upjk
echo - Build: OK
echo.
echo 📋 PROXIMOS PASOS:
echo.
echo 1. CONFIGURAR SANITY API TOKEN:
echo    - Ve a: https://sanity.io/manage/project/uo72upjk/api/tokens
echo    - Crea un token con permisos de Editor
echo    - Actualiza .env.local con el token
echo.
echo 2. CONFIGURAR GITHUB:
echo    - Opcion A: GitHub Desktop (recomendado)
echo      * Descargar: https://desktop.github.com/
echo      * Add Existing Repository
echo      * Publish Repository
echo.
echo    - Opcion B: Git CLI
echo      * Instalar Git: https://git-scm.com/download/win
echo      * git init
echo      * git add .
echo      * git commit -m "Initial commit"
echo      * git remote add origin [URL]
echo      * git push
echo.
echo 3. CONFIGURAR VERCEL:
echo    - Ve a: https://vercel.com/dashboard
echo    - Import Project desde GitHub
echo    - Configurar variables de entorno
echo    - Deploy
echo.
echo 🔗 ENLACES UTILES:
echo - Website local: http://localhost:3001
echo - Sanity Studio: http://localhost:3001/studio
echo - Sanity Manage: https://sanity.io/manage/project/uo72upjk
echo.
pause
