const fs = require('fs');
const assert = require('assert');
const vm = require('vm');

const loginHtml = fs.readFileSync('login.html', 'utf8');
const registerHtml = fs.readFileSync('register.html', 'utf8');
const adminHtml = fs.readFileSync('admin.html', 'utf8');
const adminCss = fs.readFileSync('css/admin.css', 'utf8');
const adminJs = fs.readFileSync('js/admin.js', 'utf8');
const dbSqlJs = fs.readFileSync('js/db-sql.js', 'utf8');

// 1. Login split-screen UI without demo credential boxes/hints or exposed Admin Panel labels
assert(loginHtml.includes('class="auth-shell"') && loginHtml.includes('class="auth-showcase"'), 'login.html must use split-screen .auth-shell layout');
assert(!/contraseña:\s*admin|demo\s*credentials|fillDemoCredentials/i.test(loginHtml), 'login.html must contain zero demo credential hints');
assert(!loginHtml.includes('Entrar al Panel de Control') && !loginHtml.includes('Administración General'), 'login.html must not advertise Admin Panel labels publicly before authentication');
assert(!loginHtml.includes('ej: docente@ieshercar.edu.pe, admin o DNI'), 'login.html recovery placeholder must not hint admin username');

// 2. Register split-screen UI, SQL counter tiles, dark mode support, and null-safe counter updates
assert(registerHtml.includes('class="auth-shell"') && registerHtml.includes('class="auth-showcase"'), 'register.html must use split-screen .auth-shell layout');
['cntTotalUsers', 'cntAdmins', 'cntTeachers', 'cntAuditLogs'].forEach(id => {
  assert(registerHtml.includes(`id="${id}"`), `register.html must render counter tile #${id}`);
});
assert(registerHtml.includes('access-denied-box') && !registerHtml.includes('id="accessDeniedCard" class="text-center p-4 my-2 rounded-4 border shadow-sm" style="display: none; background: #ffffff;"'), 'register.html #accessDeniedCard must not hardcode light background');
assert(registerHtml.includes('if (el) el.textContent = value'), 'register.html refreshCountersAndState must null-guard counter updates');

// 3. Admin Dashboard, Single-View Navigation, SQL Quick Invite & Profile Modal
assert(adminHtml.includes('id="btn-admin-view-mode"') && adminHtml.includes('id="metricas-charts"'), 'admin.html must support focused view toggle and metricas-charts section');
assert(!adminHtml.includes('col-6 col-md-4 col-xl-2'), 'admin.html #metricas KPI cards should no longer be cramped into col-xl-2');
['sql-quick-invite-card', 'quickInviteCareer', 'quickInviteRole', 'quickInviteLink', 'btnCopyQuickInvite', 'btnQuickInviteWhatsApp'].forEach(id => {
  assert(adminHtml.includes(`id="${id}"`), `admin.html #database-sql must include inline invite element #${id}`);
});
assert(adminHtml.includes('class="profile-modal-grid"') && adminHtml.includes('class="profile-modal-aside"') && adminHtml.includes('class="profile-modal-main"'), 'admin.html #modalUserProfile must use wide 2-column floating card');
assert(!adminHtml.includes('id="modalUserProfile" tabindex="-1" aria-labelledby="modalUserProfileLabel" aria-hidden="true">\n    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable"'), 'admin.html #modalUserProfile must not use modal-dialog-scrollable that clips avatar');
assert(adminHtml.includes('id="btn-sidebar-profile"') && adminJs.includes('btn-sidebar-profile'), 'Sidebar must link Mi Perfil Institucional to openCurrentProfile');
assert(adminHtml.includes('class="sidebar-category"') && adminHtml.includes('PANEL PRINCIPAL') && adminHtml.includes('GESTIÓN INSTITUCIONAL'), 'admin.html sidebar must organize entries into clear categories');
assert(adminHtml.includes('id="mi-perfil"') && adminJs.includes('renderMiPerfilSection'), 'admin.html must include dedicated #mi-perfil section and render logic');
assert(adminHtml.includes('id="tab-sql-resets-btn"') && adminHtml.includes('id="sql-resets-table-body"'), 'admin.html #database-sql must include dedicated password_resets table tab');
assert(adminCss.includes('body.admin-single-view .admin-main > section:not(.admin-section-active)'), 'css/admin.css must hide inactive sections cleanly without breaking .row flex grids');
assert(adminCss.includes('#database-sql .btn-view-profile') && adminCss.includes('white-space: nowrap !important'), 'css/admin.css must keep table Perfil button on one line');
assert(adminJs.includes('window.refreshSQLData = refreshSQLData;'), 'js/admin.js must expose window.refreshSQLData globally');
assert(adminJs.includes('updateQuickInviteCard') && adminJs.includes('buildInvitePayload'), 'js/admin.js must wire shared quick invite card controls');

// 3b. v26 Login UX & Admin Header/Dashboard/Governance Upgrade Verification
assert(loginHtml.includes('id="activeSessionBanner"') && loginHtml.includes('id="capsLockWarning"'), 'login.html must include active session quick banner and caps lock detector');
assert(loginHtml.includes('id="recoveryGovernanceBanner"') && loginHtml.includes('id="recoveryAdminConnectionBox"'), 'login.html recovery modal must connect with Dashboard Email Governance');
assert(loginHtml.includes('class="auth-mobile-banner"') && registerHtml.includes('class="auth-mobile-banner"'), 'login.html and register.html must show responsive institutional banner on mobile');
assert(registerHtml.includes('id="emailStatusBadge"') && registerHtml.includes('syncRegisterEmailGovernance'), 'register.html must validate institutional emails strictly');
assert(adminHtml.includes('id="admin-dashboard-hero"') && adminHtml.includes('id="dash-pending-list"') && adminHtml.includes('id="dash-audit-feed"'), 'admin.html dashboard must include executive hero, pending list, and SQL audit feed');
assert(adminHtml.includes('id="dash-hero-email-badge"') && adminHtml.includes('id="cfg-email-governance-box"') && adminHtml.includes('id="sql-resets-governance-bar"'), 'admin.html must integrate email governance across Dashboard hero, Config, and SQL Resets');
assert(adminHtml.includes('id="dash-docente-card"') && adminHtml.includes('id="adminPrivateLoginLink"') && adminCss.includes('role-docente'), 'admin.html and admin.css must enforce strict Admin vs Docente isolation and provide Admin-only private login link');
assert(adminCss.includes('.admin-hdr-btn') && adminCss.includes('.admin-dashboard-hero') && adminCss.includes('.cfg-gov-card'), 'css/admin.css must style frosted header buttons, executive dashboard hero, and governance cards');
assert(adminJs.includes('formatShortAdminName(') && adminJs.includes('window.activateAdminSection = activateAdminSection;') && adminJs.includes('renderDashboardExecutiveOverview(') && adminJs.includes('renderEmailGovernanceCard') && adminJs.includes('applyRolePrivacyLayout(') && adminJs.includes('isHercarSuperAdmin('), 'js/admin.js must fix short admin display name, expose activateAdminSection, and wire dashboard + email governance + role isolation');

// Verify role isolation helpers in admin.js
const roleFnMatch = adminJs.match(/const ADMIN_ONLY_SECTIONS = \[[\s\S]*?\];\s*function isHercarSuperAdmin\([\s\S]*?^}/m);
assert(roleFnMatch, 'ADMIN_ONLY_SECTIONS and isHercarSuperAdmin must exist in admin.js');
const roleBox = {};
vm.runInNewContext(roleFnMatch[0] + '\n;this.__RES = { ADMIN_ONLY_SECTIONS, isHercarSuperAdmin };', roleBox);
assert.strictEqual(roleBox.__RES.isHercarSuperAdmin({ role: 'Administrador Institucional' }), true);
assert.strictEqual(roleBox.__RES.isHercarSuperAdmin({ role: 'Director General IESTP Cárcamo' }), true);
assert.strictEqual(roleBox.__RES.isHercarSuperAdmin({ role: 'Docente Evaluador' }), false);
assert(roleBox.__RES.ADMIN_ONLY_SECTIONS.includes('database-sql') && roleBox.__RES.ADMIN_ONLY_SECTIONS.includes('seguridad') && roleBox.__RES.ADMIN_ONLY_SECTIONS.includes('configuracion'), 'ADMIN_ONLY_SECTIONS must lock down SQL, Seguridad, and Configuracion');

// Verify formatShortAdminName strips honorifics cleanly instead of returning "Ing."
const fnMatch = adminJs.match(/function formatShortAdminName\([\s\S]*?^}/m);
assert(fnMatch, 'formatShortAdminName helper must exist in admin.js');
const fnBox = {};
vm.runInNewContext(fnMatch[0], fnBox);
assert.strictEqual(fnBox.formatShortAdminName('Ing. Administrador General HercarBot'), 'Administrador');
assert.strictEqual(fnBox.formatShortAdminName('Lic. Juan García Reto'), 'Juan');
assert(!adminJs.includes('Lic. Carlos Ramos Chunga'), 'admin.js executive PDF should use current Unidad Académica authority Lic. Juan García Reto');

// 4. Inline <script> syntax verification for login.html & register.html
function checkInlineScripts(html, label) {
  const regex = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  let count = 0;
  while ((match = regex.exec(html)) !== null) {
    count++;
    new vm.Script(match[1], { filename: `${label}#inline${count}.js` });
  }
  assert(count >= 1, `${label} should have inline scripts checked`);
}
checkInlineScripts(loginHtml, 'login.html');
checkInlineScripts(registerHtml, 'register.html');

// 5. DB career migration test: APSTI -> Computacion e Informatica on init
const store = {
  hercarsql_table_users: JSON.stringify([
    { id: 2, username: 'profesor', career: 'APSTI - Desarrollo de Software', role: 'Docente Evaluador', status: 'ACTIVO' }
  ])
};
const sandbox = {
  localStorage: {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; }
  },
  sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  crypto: { subtle: { digest: async () => new Uint8Array(32).buffer } },
  window: { location: { href: 'https://ieshercar.edu.pe/admin.html' } },
  navigator: { userAgent: 'NodeTest' },
  document: {},
  TextEncoder,
  Uint8Array,
  Array,
  Promise,
  Date,
  JSON,
  console
};
vm.runInNewContext(dbSqlJs, sandbox);
const sqlEngine = sandbox.window.HercarSQL || sandbox.HercarSQL;
Promise.resolve(sqlEngine.init()).then(() => {
  const migratedUsers = JSON.parse(store.hercarsql_table_users);
  assert.strictEqual(migratedUsers[0].career, 'Computación e Informática', 'HercarSQL.init() must migrate legacy APSTI user career');
  console.log('ALL PANEL / SQL / AUTH UI CHECKS PASSED');
}).catch(err => {
  console.error(err);
  process.exit(1);
});
