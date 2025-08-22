#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Configurando integración con Sanity (Cuenta VendeAmigos)...\n');

// Verificar si Sanity CLI está instalado
try {
  execSync('sanity --version', { stdio: 'ignore' });
  console.log('✅ Sanity CLI encontrado');
} catch (error) {
  console.log('📦 Instalando Sanity CLI...');
  execSync('npm install -g @sanity/cli', { stdio: 'inherit' });
}

// Función para configurar el proyecto
function setupSanityProject() {
  console.log('\n📋 Para configurar tu proyecto de Sanity:');
  console.log('1. Ve a https://sanity.io/manage');
  console.log('2. Inicia sesión con tu cuenta de VendeAmigos');
  console.log('3. Crea un nuevo proyecto o selecciona uno existente');
  console.log('4. Copia el Project ID');
  console.log('5. Ve a API -> Tokens y crea un token con permisos de escritura');
  
  console.log('\n🔧 Comandos útiles:');
  console.log('- sanity login (para autenticarte)');
  console.log('- sanity projects list (para ver tus proyectos)');
  console.log('- sanity manage (para abrir el dashboard)');
  
  console.log('\n📝 Actualiza el archivo .env.local con:');
  console.log('- NEXT_PUBLIC_SANITY_PROJECT_ID="tu-project-id"');
  console.log('- SANITY_API_TOKEN="tu-api-token"');
}

setupSanityProject();
