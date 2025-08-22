#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔍 VERIFICANDO CONFIGURACIÓN KSC WEBSITE\n');

// Verificar Node.js
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js: ${nodeVersion}`);
} catch (error) {
  console.log('❌ Node.js: NO INSTALADO');
}

// Verificar NPM
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim();
  console.log(`✅ NPM: ${npmVersion}`);
} catch (error) {
  console.log('❌ NPM: NO INSTALADO');
}

// Verificar Sanity CLI
try {
  const sanityVersion = execSync('sanity --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Sanity CLI: ${sanityVersion}`);
} catch (error) {
  console.log('❌ Sanity CLI: NO INSTALADO');
}

// Verificar Vercel CLI
try {
  const vercelVersion = execSync('vercel --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Vercel CLI: ${vercelVersion}`);
} catch (error) {
  console.log('❌ Vercel CLI: NO INSTALADO');
}

// Verificar variables de entorno
if (fs.existsSync('.env.local')) {
  const envContent = fs.readFileSync('.env.local', 'utf8');
  
  if (envContent.includes('t6mz9vxd')) {
    console.log('✅ Sanity Project ID: t6mz9vxd (KSC Project)');
  } else {
    console.log('❌ Sanity Project ID: NO CONFIGURADO');
  }
  
  if (envContent.includes('SANITY_API_TOKEN') && !envContent.includes('your-api-token')) {
    console.log('✅ Sanity API Token: CONFIGURADO');
  } else {
    console.log('⚠️  Sanity API Token: PENDIENTE');
  }
} else {
  console.log('❌ Archivo .env.local: NO EXISTE');
}

// Verificar build
try {
  console.log('\n📦 Verificando build...');
  execSync('npm run build', { stdio: 'ignore' });
  console.log('✅ Build: EXITOSO');
} catch (error) {
  console.log('❌ Build: ERROR');
}

console.log('\n🚀 SIGUIENTE PASO:');
console.log('1. Configura tu API token de Sanity en .env.local');
console.log('2. Sube el proyecto a GitHub');
console.log('3. Conecta con Vercel para deployment');
console.log('\n📋 Ejecuta "configure.bat" para instrucciones detalladas');
