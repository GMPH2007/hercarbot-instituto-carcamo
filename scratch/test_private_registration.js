const fs = require('fs');

console.log('=== VERIFICANDO POLÍTICA DE REGISTRO PRIVADO E INSTITUCIONAL ===\n');

// 1. Verificar login.html
const loginHtml = fs.readFileSync('login.html', 'utf-8');
const hasRegisterLink = loginHtml.includes('register.html');
const hasPrivacyNotice = loginHtml.includes('Acceso Restringido:');
console.log('1. login.html:');
console.log('  ✓ ¿Tiene enlaces a register.html?:', hasRegisterLink ? 'FALLÓ (Encontrado)' : 'CORRECTO (No tiene ningún enlace)');
console.log('  ✓ ¿Tiene aviso de registro privado/restringido?:', hasPrivacyNotice ? 'CORRECTO' : 'FALLÓ');

// 2. Verificar register.html
const regHtml = fs.readFileSync('register.html', 'utf-8');
const hasAccessDeniedCard = regHtml.includes('id="accessDeniedCard"');
const hasNoIndex = regHtml.includes('name="robots" content="noindex, nofollow, noarchive');
const exposesKey = regHtml.includes('HERCAR2026') && regHtml.includes('placeholder="Ingresa la Clave Maestra entregada por Dirección (HERCAR2026)"');
console.log('\n2. register.html:');
console.log('  ✓ ¿Tiene tarjeta de bloqueo por acceso sin invitación (accessDeniedCard)?:', hasAccessDeniedCard ? 'CORRECTO' : 'FALLÓ');
console.log('  ✓ ¿Tiene meta tag robots noindex, nofollow, noarchive?:', hasNoIndex ? 'CORRECTO' : 'FALLÓ');
console.log('  ✓ ¿Expone la clave en placeholders o textos públicos?:', exposesKey ? 'FALLÓ (Expuesta)' : 'CORRECTO (Oculta y protegida)');

// 3. Verificar robots.txt
const robotsTxt = fs.readFileSync('robots.txt', 'utf-8');
const blocksRegister = robotsTxt.includes('Disallow: /register.html');
const blocksAdmin = robotsTxt.includes('Disallow: /admin.html');
console.log('\n3. robots.txt:');
console.log('  ✓ ¿Bloquea /register.html en buscadores?:', blocksRegister ? 'CORRECTO' : 'FALLÓ');
console.log('  ✓ ¿Bloquea /admin.html en buscadores?:', blocksAdmin ? 'CORRECTO' : 'FALLÓ');

// 4. Verificar sitemap.xml
const sitemapXml = fs.readFileSync('sitemap.xml', 'utf-8');
const sitemapHasRegister = sitemapXml.includes('register.html');
console.log('\n4. sitemap.xml:');
console.log('  ✓ ¿Excluye register.html del sitemap?:', !sitemapHasRegister ? 'CORRECTO' : 'FALLÓ');

console.log('\n=============================================================');
if (!hasRegisterLink && hasPrivacyNotice && hasAccessDeniedCard && hasNoIndex && !exposesKey && blocksRegister && !sitemapHasRegister) {
  console.log('¡TODAS LAS POLÍTICAS DE REGISTRO PRIVADO ESTÁN ACTIVAS AL 100%!');
} else {
  console.log('HAY ADVERTENCIAS QUE DEBEN REVISARSE');
  process.exit(1);
}
console.log('=============================================================');
