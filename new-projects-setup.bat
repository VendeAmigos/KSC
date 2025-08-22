@echo off
cls
echo.
echo 🚀 NUEVOS PROYECTOS CREADOS EXITOSAMENTE
echo.
echo ✅ SANITY PROJECT:
echo    - Nombre: ksc
echo    - Project ID: t6mz9vxd  
echo    - Organization: VendeAmigos
echo    - Dashboard: https://www.sanity.io/manage/project/t6mz9vxd
echo.
echo ✅ COMPILACION: EXITOSA
echo    - Website: http://localhost:3001
echo    - Sanity Studio: http://localhost:3001/studio
echo    - Build: OK
echo.
echo 📋 PASOS SIGUIENTES:
echo.
echo 1️⃣ CREAR API TOKEN DE SANITY (2 min):
echo    → Ve a: https://www.sanity.io/manage/project/t6mz9vxd/api/tokens
echo    → Crea token: "KSC Website Token"
echo    → Permisos: Editor
echo    → Copia el token y actualiza .env.local
echo.
echo 2️⃣ INSTALAR GIT (5 min):
echo    → Descarga: https://git-scm.com/download/win
echo    → Instala con configuracion por defecto
echo    → Reinicia VS Code
echo.
echo 3️⃣ CREAR REPOSITORIO GITHUB (3 min):
echo    → Opcion A - GitHub Desktop:
echo      • https://desktop.github.com/
echo      • Add Existing Repository
echo      • Publish: "ksc-website"
echo.
echo    → Opcion B - Comando (despues de instalar Git):
echo      • git init
echo      • git add .
echo      • git commit -m "KSC Website - Initial commit"
echo      • git remote add origin https://github.com/VendeAmigos/ksc-website.git
echo      • git push -u origin main
echo.
echo 4️⃣ DEPLOY EN VERCEL (3 min):
echo    → Ve a: https://vercel.com/dashboard  
echo    → Import Project from GitHub
echo    → Selecciona: ksc-website
echo    → Variables de entorno:
echo      • NEXT_PUBLIC_SANITY_PROJECT_ID = t6mz9vxd
echo      • NEXT_PUBLIC_SANITY_DATASET = production
echo      • SANITY_API_TOKEN = [tu-token-copiado]
echo    → Deploy!
echo.
echo 🎯 URL DEL PROYECTO FINAL:
echo    → https://ksc-website.vercel.app
echo.
echo 💡 NOTA: Ejecuta este archivo cada vez que necesites las instrucciones
echo.
pause
