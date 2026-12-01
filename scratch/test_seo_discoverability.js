const fs = require('fs');
const assert = require('assert');

console.log('=== TEST DE SEO, DISCOVERABILITY, SCHEMA.ORG Y CRAWLERS GLOBALES (v23) ===\n');

// 1. Index.html - Meta, Canónico, Hreflang y Robots
const indexHtml = fs.readFileSync('index.html', 'utf8');

assert(
  indexHtml.includes('<link rel="canonical" href="https://gmph2007.github.io/hercarbot-instituto-carcamo/">'),
  'index.html debe tener link canónico oficial exacto'
);
assert(
  indexHtml.includes('hreflang="es-PE"') && indexHtml.includes('hreflang="x-default"'),
  'index.html debe declarar hreflang es-PE y x-default'
);
assert(
  indexHtml.includes('<meta name="robots" content="index, follow'),
  'index.html debe permitir indexación con index, follow'
);
assert(
  indexHtml.includes('<meta name="googlebot" content="index, follow'),
  'index.html debe tener directivas para Googlebot'
);
assert(
  indexHtml.includes('<meta name="bingbot" content="index, follow'),
  'index.html debe tener directivas para Bingbot'
);
assert(
  indexHtml.includes('<meta name="yeti" content="index, follow">'),
  'index.html debe tener directiva específica para Naver Yeti Bot'
);
assert(
  indexHtml.includes('<meta name="naverbot" content="index, follow">'),
  'index.html debe tener directiva específica para NaverBot'
);
assert(
  indexHtml.includes('property="og:image" content="https://gmph2007.github.io/hercarbot-instituto-carcamo/assets/img/fachada-2026.webp"'),
  'Open Graph debe enlazar la fachada oficial 2026'
);
assert(
  indexHtml.includes('name="twitter:card" content="summary_large_image"'),
  'Twitter Card debe ser summary_large_image'
);
console.log('✓ Meta tags, Canónico, Hreflang, Robots y Open Graph verificados.');

// 2. Schema.org JSON-LD Validation
const jsonLdMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert(jsonLdMatch, 'index.html debe contener bloque script application/ld+json');

let schema;
try {
  schema = JSON.parse(jsonLdMatch[1]);
} catch (e) {
  assert.fail('El bloque JSON-LD no es un JSON válido: ' + e.message);
}

assert.strictEqual(schema['@context'], 'https://schema.org', 'Contexto debe ser https://schema.org');
assert(Array.isArray(schema['@graph']), 'Debe ser un @graph organizado');

const webSite = schema['@graph'].find(x => x['@type'] === 'WebSite');
assert(webSite && webSite.url === 'https://gmph2007.github.io/hercarbot-instituto-carcamo/', 'WebSite debe estar en @graph con URL canónica');
assert(webSite.potentialAction && webSite.potentialAction['@type'] === 'SearchAction', 'WebSite debe tener SearchAction');

const eduOrg = schema['@graph'].find(x => Array.isArray(x['@type']) ? x['@type'].includes('EducationalOrganization') : x['@type'] === 'EducationalOrganization');
assert(eduOrg, 'Debe incluir EducationalOrganization');
assert.strictEqual(eduOrg.name, 'IESTP Hermanos Cárcamo', 'Organización debe llamarse IESTP Hermanos Cárcamo');
assert.strictEqual(eduOrg.telephone, '+51-073-640152', 'Teléfono actual de la organización verificado');

const courses = schema['@graph'].filter(x => x['@type'] === 'Course');
assert.strictEqual(courses.length, 4, 'Debe haber exactamente 4 entidades Course para las carreras técnicas');
const courseNames = courses.map(c => c.name);
assert(courseNames.includes('Computación e Informática'), 'Course Computación e Informática debe existir');
assert(courseNames.includes('Administración de Negocios Internacionales'), 'Course ANI debe existir');
assert(courseNames.includes('Contabilidad'), 'Course Contabilidad debe existir');
assert(courseNames.includes('Desarrollo Pesquero y Acuícola'), 'Course DPA debe existir');

const webApp = schema['@graph'].find(x => x['@type'] === 'WebApplication');
assert(webApp && webApp.applicationCategory === 'EducationalApplication', 'WebApplication debe ser EducationalApplication');

const faqPage = schema['@graph'].find(x => x['@type'] === 'FAQPage');
assert(faqPage && Array.isArray(faqPage.mainEntity) && faqPage.mainEntity.length >= 7, 'FAQPage debe tener al menos 7 preguntas y respuestas institucionales');
const allFaqText = JSON.stringify(faqPage);
assert(allFaqText.includes('00-638-002361'), 'FAQPage debe incluir cuenta BN 00-638-002361');
assert(allFaqText.includes('00-638-025736'), 'FAQPage debe incluir cuenta BN 00-638-025736');
assert(allFaqText.includes('Computación e Informática'), 'FAQPage debe nombrar Computación e Informática');
assert(!allFaqText.includes('APSTI'), 'FAQPage no debe contener APSTI');
assert(!allFaqText.includes('Arquitectura de Plataformas'), 'FAQPage no debe contener Arquitectura de Plataformas');
console.log('✓ Schema.org JSON-LD validado sintácticamente y con 4 Courses + WebSite + WebApp + FAQPage.');

// 3. Semantic Crawlable Directory in index.html
assert(indexHtml.includes('class="seo-crawlable-index"'), 'index.html debe tener bloque .seo-crawlable-index para rastreadores');
assert(indexHtml.includes('Computación e Informática (Código CI)'), 'Bloque SEO debe incluir Computación e Informática (Código CI)');
assert(indexHtml.includes('00-638-002361') && indexHtml.includes('00-638-025736'), 'Bloque SEO debe incluir las dos cuentas oficiales del BN');
assert(indexHtml.includes('(073) 640152') && !indexHtml.includes('251013'), 'index.html debe usar el teléfono oficial actual (073) 640152 sin el anterior');
assert(!indexHtml.includes('apsti hercar'), 'index.html keywords no debe contener "apsti hercar"');
console.log('✓ Bloque semántico SEO para buscadores verificado.');

// 4. robots.txt
const robotsTxt = fs.readFileSync('robots.txt', 'utf8');
assert(robotsTxt.includes('Sitemap: https://gmph2007.github.io/hercarbot-instituto-carcamo/sitemap.xml'), 'robots.txt debe declarar sitemap oficial');
assert(robotsTxt.includes('User-agent: Yeti'), 'robots.txt debe incluir regla explícita para Yeti (Naver)');
assert(robotsTxt.includes('User-agent: NaverBot'), 'robots.txt debe incluir regla para NaverBot');
assert(robotsTxt.includes('User-agent: Googlebot'), 'robots.txt debe incluir regla para Googlebot');
assert(robotsTxt.includes('User-agent: Bingbot'), 'robots.txt debe incluir regla para Bingbot');
assert(robotsTxt.includes('User-agent: GPTBot'), 'robots.txt debe permitir GPTBot (ChatGPT Search)');
assert(robotsTxt.includes('User-agent: PerplexityBot'), 'robots.txt debe permitir PerplexityBot');
assert(robotsTxt.includes('Disallow: /admin.html'), 'robots.txt debe bloquear admin.html');
assert(robotsTxt.includes('Disallow: /login.html'), 'robots.txt debe bloquear login.html');
assert(robotsTxt.includes('Disallow: /register.html'), 'robots.txt debe bloquear register.html');
assert(robotsTxt.includes('Disallow: /scratch/'), 'robots.txt debe bloquear scratch/');
console.log('✓ robots.txt verificado (Naver, Google, Bing, AI bots y seguridad).');

// 5. sitemap.xml
const sitemapXml = fs.readFileSync('sitemap.xml', 'utf8');
assert(sitemapXml.includes('<loc>https://gmph2007.github.io/hercarbot-instituto-carcamo/</loc>'), 'sitemap.xml debe tener URL canónica');
assert(sitemapXml.includes('<priority>1.0</priority>'), 'Prioridad debe ser 1.0');
assert(!sitemapXml.includes('login.html'), 'sitemap.xml NO debe contener login.html (privado)');
assert(!sitemapXml.includes('admin.html'), 'sitemap.xml NO debe contener admin.html (privado)');
console.log('✓ sitemap.xml verificado (estándar limpio Sitemaps 0.9 sin páginas privadas).');

// 6. llms.txt
assert(fs.existsSync('llms.txt'), 'llms.txt debe existir en la raíz');
const llmsTxt = fs.readFileSync('llms.txt', 'utf8');
assert(llmsTxt.includes('https://gmph2007.github.io/hercarbot-instituto-carcamo/'), 'llms.txt debe tener URL canónica');
assert(llmsTxt.includes('(073) 640152') && !llmsTxt.includes('251013'), 'llms.txt debe reflejar el teléfono actual (073) 640152');
assert(llmsTxt.includes('00-638-002361') && llmsTxt.includes('00-638-025736'), 'llms.txt debe tener ambas cuentas BN');
assert(llmsTxt.includes('Computación e Informática'), 'llms.txt debe tener Computación e Informática');
console.log('✓ llms.txt verificado para motores de IA.');

// 7. Páginas privadas bloqueadas con noindex
for (const f of ['admin.html', 'login.html', 'register.html']) {
  const content = fs.readFileSync(f, 'utf8');
  assert(content.includes('content="noindex, nofollow'), `${f} debe tener noindex, nofollow`);
  if (f === 'login.html') {
    assert(!content.includes('content="index, follow"'), 'login.html no debe tener index, follow');
  }
  console.log(`✓ ${f} protegido con noindex, nofollow.`);
}

// 8. manifest.json
const manifestJson = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
assert(manifestJson.name && manifestJson.short_name, 'manifest.json debe tener name y short_name');
assert.strictEqual(manifestJson.lang, 'es-PE', 'manifest.json debe declarar lang es-PE');
assert.strictEqual(manifestJson.dir, 'ltr', 'manifest.json debe declarar dir ltr');
console.log('✓ manifest.json verificado.');

// 9. README.md enlace superior
const readme = fs.readFileSync('README.md', 'utf8');
assert(readme.includes('https://gmph2007.github.io/hercarbot-instituto-carcamo/'), 'README.md debe contener enlace oficial');
console.log('✓ README.md verificado.');

// 10. js/chatbot.js initUrlRouting
const chatbotJs = fs.readFileSync('js/chatbot.js', 'utf8');
assert(chatbotJs.includes('initUrlRouting()'), 'chatbot.js debe implementar initUrlRouting');
assert(chatbotJs.includes('this.initUrlRouting()'), 'chatbot.js constructor debe invocar initUrlRouting()');
console.log('✓ URL Routing en js/chatbot.js verificado.');

console.log('\n======================================================');
console.log('TODAS LAS PRUEBAS DE SEO, INDEXACIÓN Y CRAWLERS PASARON AL 100%');
console.log('======================================================');
