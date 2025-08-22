@echo off
echo.
echo 🚀 Configuracion de KSC Website con VendeAmigos
echo.
echo 📋 Pasos para configurar Sanity:
echo 1. Ve a https://sanity.io/manage
echo 2. Inicia sesion con tu cuenta de VendeAmigos
echo 3. Crea un nuevo proyecto o selecciona uno existente
echo 4. Copia el Project ID
echo 5. Ve a API ^> Tokens y crea un token con permisos de escritura
echo.
echo 📝 Actualiza el archivo .env.local con:
echo NEXT_PUBLIC_SANITY_PROJECT_ID="tu-project-id"
echo SANITY_API_TOKEN="tu-api-token"
echo.
echo 🌐 Para Vercel:
echo 1. Ve a https://vercel.com/dashboard
echo 2. Importa este proyecto desde GitHub
echo 3. Configura las variables de entorno
echo.
pause
