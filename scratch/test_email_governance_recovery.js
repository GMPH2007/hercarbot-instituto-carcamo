const fs = require('fs');
const assert = require('assert');
const vm = require('vm');
const cryptoNative = require('crypto');

console.log('=== TEST DE GOBERNANZA DE CORREOS Y RECUPERACIÓN CONECTADA AL DASHBOARD ===\n');

const loginHtml = fs.readFileSync('login.html', 'utf8');
const registerHtml = fs.readFileSync('register.html', 'utf8');
const adminHtml = fs.readFileSync('admin.html', 'utf8');
const adminCss = fs.readFileSync('css/admin.css', 'utf8');
const adminJs = fs.readFileSync('js/admin.js', 'utf8');
const dbSqlJs = fs.readFileSync('js/db-sql.js', 'utf8');

// 1. Verificar hooks y blindajes de interfaz en login.html, register.html, admin.html y admin.js
assert(!loginHtml.includes('register.html'), 'login.html nunca debe exponer register.html');
assert(!loginHtml.includes('admin@ieshercar.edu.pe') || loginHtml.indexOf('admin@ieshercar.edu.pe') > loginHtml.indexOf('recoveryStep2'), 'login.html no debe exponer el correo del Administrador antes de validar cuenta en Paso 2');
[
  'id="recoveryGovernanceBanner"',
  'id="recoveryPolicyModeBadge"',
  'id="recoveryPolicyDetails"',
  'id="recoveryEmailHint"',
  'id="recoveryAdminConnectionBox"',
  'id="recoveryStatusBadge"',
  'id="recAccountEmailDisplay"',
  'id="recAccountRoleDisplay"',
  'id="recSupervisorAdminDisplay"',
  'id="recSqlIdDisplay"',
  'id="recoveryPendingAdminNotice"',
  'id="btnNotifyAdminRecovery"',
  'id="btnCheckDashboardApproval"',
  'id="recoveryTokenDisplayWrap"',
  'id="recoveryUserActionsWrap"'
].forEach(needle => {
  assert(loginHtml.includes(needle), `login.html debe contener ${needle}`);
});

[
  'id="emailStatusBadge"',
  'class="reg-allowed-domains-text',
  'class="reg-admin-email-text',
  'syncRegisterEmailGovernance',
  'validateRegisterEmailField',
  'currentInviteToken'
].forEach(needle => {
  assert(registerHtml.includes(needle), `register.html debe contener ${needle}`);
});
assert(!registerHtml.includes('if (inviteToken ==='), 'register.html no debe conservar la variable indefinida inviteToken');

[
  'id="dash-hero-email-badge"',
  'id="btn-dash-jump-resets"',
  'id="dash-quick-resets-count"',
  'id="sec-enforce-inst-email"',
  'id="sec-require-admin-recovery"',
  'id="cfg-email-governance-box"',
  'id="cfg-admin-email"',
  'id="cfg-institutional-inbox"',
  'id="cfg-allowed-domains"',
  'id="cfg-enforce-inst-email"',
  'id="cfg-notify-admin-cc"',
  'id="cfg-require-admin-recovery"',
  'id="cfg-test-email-input"',
  'id="cfg-test-email-result"',
  'id="btn-save-email-governance"',
  'id="sql-resets-governance-bar"',
  'id="sql-resets-governance-summary"',
  'id="btn-resets-config-jump"',
  'id="btn-purge-inactive-resets"',
  'id="new-user-email-hint"'
].forEach(needle => {
  assert(adminHtml.includes(needle), `admin.html debe contener ${needle}`);
});

// Evitar íconos inexistentes en Bootstrap Icons 1.11.3
assert(!adminHtml.includes('bi-envelope-shield') && !adminHtml.includes('bi-broom'), 'admin.html no debe usar iconos ausentes en BI 1.11.3');
assert(!adminJs.includes('bi-envelope-shield') && !adminJs.includes('bi-broom'), 'admin.js no debe usar iconos ausentes en BI 1.11.3');

// Verificar sincronización correcta de clave localStorage entre páginas
assert(dbSqlJs.includes("const SECURITY_POLICY_KEY = 'hercar_security_policy_v1'"), 'db-sql.js debe definir hercar_security_policy_v1');
assert(loginHtml.includes("'hercar_security_policy_v1'"), 'login.html debe escuchar cambios en hercar_security_policy_v1');
assert(registerHtml.includes("'hercar_security_policy_v1'"), 'register.html debe escuchar cambios en hercar_security_policy_v1');
assert(adminJs.includes("'hercar_security_policy_v1'"), 'admin.js debe escuchar cambios en hercar_security_policy_v1');
assert(adminCss.includes('.cfg-gov-card') && adminCss.includes('#sql-resets-governance-bar'), 'admin.css debe dar estilo claro/oscuro a Gobernanza de Correos');

// Verificar scripts inline con vm.Script
function checkInlineScripts(html, label) {
  const regex = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  let i = 0;
  while ((m = regex.exec(html)) !== null) {
    i++;
    new vm.Script(m[1], { filename: `${label}#inline${i}.js` });
  }
  assert(i >= 1, `${label} debe tener scripts inline válidos`);
}
checkInlineScripts(loginHtml, 'login.html');
checkInlineScripts(registerHtml, 'register.html');
checkInlineScripts(adminHtml, 'admin.html');
console.log('✓ Validaciones UI, claves de sincronización, iconos y sintaxis VM inline aprobadas');

// 2. Simular HercarSQL en sandbox Node para probar reglas de correo y flujo Admin-Dashboard
class MockStorage {
  constructor() { this.map = {}; }
  getItem(k) { return Object.prototype.hasOwnProperty.call(this.map, k) ? this.map[k] : null; }
  setItem(k, v) { this.map[k] = String(v); }
  removeItem(k) { delete this.map[k]; }
  clear() { this.map = {}; }
  get length() { return Object.keys(this.map).length; }
  key(i) { return Object.keys(this.map)[i] || null; }
}

const localStore = new MockStorage();
const sessionStore = new MockStorage();

const sandbox = {
  console,
  Date,
  Math,
  JSON,
  Array,
  Promise,
  Buffer,
  TextEncoder,
  Uint8Array,
  encodeURIComponent,
  decodeURIComponent,
  localStorage: localStore,
  sessionStorage: sessionStore,
  crypto: {
    subtle: {
      digest: async (algo, data) => {
        const hash = cryptoNative.createHash('sha256').update(Buffer.from(data)).digest();
        return hash.buffer.slice(hash.byteOffset, hash.byteOffset + hash.byteLength);
      }
    }
  },
  navigator: { userAgent: 'NodeGovernanceTest' },
  document: { getElementById: () => null, querySelectorAll: () => [] },
  window: { location: { href: 'https://ieshercar.edu.pe/login.html' } }
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(dbSqlJs, sandbox);
const SQL = sandbox.HercarSQL || sandbox.window.HercarSQL;

(async () => {
  await SQL.init();

  // 2A. Validación estricta ("no correo cualquiera")
  ['', 'sin-arroba', 'algo@', 'a@ieshercar.edu.pe', 'persona@gmail.com', 'alguien@hotmail.com', 'test@outlook.com', 'spam@yopmail.com', 'tmp@mailinator.com'].forEach(bad => {
    const chk = SQL.validateInstitutionalEmail(bad);
    assert(chk.valid === false, `Debe rechazar correo no institucional o inválido: ${bad}`);
  });
  const okPadron = SQL.validateInstitutionalEmail('jhernandez@ieshercar.edu.pe');
  assert(okPadron.valid === true && okPadron.isPadronOfficial === true && okPadron.isOfficialDomain === true, 'Debe aceptar docente oficial del Padrón @ieshercar.edu.pe');
  console.log('✓ Motor validateInstitutionalEmail bloquea correos personales/temporales y valida Padrón');

  // 2B. Registro bloquea correo personal cualquiera y audita evento
  const regPersonal = await SQL.registerUser({
    fullName: 'Usuario Cualquiera',
    dni: '99887766',
    email: 'cualquiera@gmail.com',
    username: 'cualquiera',
    password: 'ClaveFuerte2026',
    career: 'Computación e Informática',
    role: 'Docente Evaluador',
    masterKey: 'HERCAR2026'
  });
  assert(regPersonal.success === false, 'registerUser debe rechazar correo personal @gmail.com');
  assert(SQL.getAuditLogs(10).some(l => l.action === 'REGISTER_REJECTED_EMAIL'), 'Debe registrar auditoría REGISTER_REJECTED_EMAIL');

  const regInst = await SQL.registerUser({
    fullName: 'Docente Institucional Prueba',
    dni: '77665544',
    email: 'dprueba@ieshercar.edu.pe',
    username: 'dprueba',
    password: 'ClaveFuerte2026',
    career: 'Computación e Informática',
    role: 'Docente Evaluador',
    masterKey: 'HERCAR2026'
  });
  assert(regInst.success === true, 'registerUser debe aceptar correo @ieshercar.edu.pe con clave oficial');
  console.log('✓ Registro SQL rechaza @gmail.com y registra auditoría + alta @ieshercar.edu.pe');

  // 2C. Recuperación rechaza correos personales cualquiera y enlaza al Administrador en modo estándar
  const recBad = await SQL.requestPasswordReset('intruso@gmail.com');
  assert(recBad.success === false, 'requestPasswordReset debe rechazar correos @gmail.com');
  assert(SQL.getAuditLogs(10).some(l => l.action === 'PASSWORD_RESET_REJECTED_EMAIL'), 'Debe auditar intento de recuperación con correo ajeno');

  const recDirect = await SQL.requestPasswordReset('dprueba');
  assert(recDirect.success === true, 'Debe permitir recuperación para usuario registrado');
  assert(recDirect.status === 'PENDIENTE', 'En modo estándar debe iniciar en PENDIENTE');
  assert(/^[0-9]{6}$/.test(recDirect.token), 'Debe generar código OTP de 6 dígitos');
  assert(recDirect.adminEmail === 'admin@ieshercar.edu.pe', 'Debe enlazar al Administrador por defecto');
  assert(recDirect.gmailComposeUrl.includes('cc=admin%40ieshercar.edu.pe'), 'Enlace Gmail debe copiar al Admin conectado del Dashboard');
  console.log('✓ Recuperación estándar conectada al Admin (CC en Gmail + rechazo @gmail.com)');

  // 2D. Configuración de Gobernanza desde Dashboard + Aprobación Obligatoria por Admin
  const badGov = SQL.saveEmailGovernanceConfig({
    adminNotificationEmail: 'intruso@gmail.com',
    allowedEmailDomains: ['ieshercar.edu.pe'],
    enforceInstitutionalEmail: true
  });
  assert(badGov.success === false, 'Dashboard debe impedir poner un @gmail.com como correo supervisor cuando rige dominio institucional');

  const savedGov = SQL.saveEmailGovernanceConfig({
    adminNotificationEmail: 'superadmin@ieshercar.edu.pe',
    institutionalInboxEmail: 'mesadepartes@ieshercar.edu.pe',
    allowedEmailDomains: ['ieshercar.edu.pe', 'minedu.gob.pe'],
    enforceInstitutionalEmail: true,
    notifyAdminOnRecovery: true,
    requireAdminRecoveryApproval: true
  }, 'admin@ieshercar.edu.pe');
  assert(savedGov.success === true, 'Debe guardar configuración de gobernanza válida');
  assert(savedGov.config.adminEmail === 'superadmin@ieshercar.edu.pe', 'Admin email actualizado en config');
  const rootUserAfter = SQL.getUserById(1);
  assert(rootUserAfter.email === 'superadmin@ieshercar.edu.pe', 'Debe sincronizar el correo del Administrador raíz (#1) en tabla SQL users');
  assert(SQL.validateInstitutionalEmail('directivo@minedu.gob.pe').valid === true, 'Debe aceptar nuevo dominio autorizado en Dashboard (@minedu.gob.pe)');
  assert(SQL.validateInstitutionalEmail('cualquiera@gmail.com').valid === false, 'Debe seguir bloqueando @gmail.com');

  // Flujo con Aprobación Obligatoria en Dashboard (ESPERANDO_ADMIN -> AUTORIZADO -> UTILIZADO)
  const recWait = await SQL.requestPasswordReset('dprueba@ieshercar.edu.pe');
  assert(recWait.success === true, 'Solicitud en modo Aprobación Admin debe registrarse');
  assert(recWait.status === 'ESPERANDO_ADMIN' && recWait.requiresAdminApproval === true, 'Estado inicial debe ser ESPERANDO_ADMIN');
  assert(recWait.token === null, 'No debe exponer el token antes de que el Admin apruebe en el Dashboard');
  assert(recWait.adminEmail === 'superadmin@ieshercar.edu.pe', 'Debe supervisar el nuevo correo Admin configurado en Dashboard');

  const storedTicket = SQL._readTable('password_resets').find(r => Number(r.id) === Number(recWait.resetId));
  assert(storedTicket && /^[0-9]{6}$/.test(storedTicket.token), 'El ticket SQL interno debe resguardar el token de 6 dígitos');

  // Intentar confirmar ANTES de la aprobación debe fallar
  const prematureConfirm = await SQL.confirmPasswordReset('dprueba@ieshercar.edu.pe', storedTicket.token, 'NuevaClave2026!');
  assert(prematureConfirm.success === false && prematureConfirm.awaitingAdmin === true, 'No debe permitir restablecer clave sin autorización previa del Admin');

  // Autorizar desde Dashboard
  const authTicket = SQL.authorizePasswordReset(recWait.resetId, 'superadmin@ieshercar.edu.pe');
  assert(authTicket.success === true && authTicket.entry.status === 'AUTORIZADO', 'Admin en Dashboard debe autorizar la solicitud');
  assert(authTicket.gmailComposeUrl.includes('cc=superadmin%40ieshercar.edu.pe'), 'Enlace Gmail tras aprobar debe copiar al correo Admin actualizado');

  const statusAfterAuth = SQL.checkPasswordResetStatus('dprueba@ieshercar.edu.pe', recWait.resetId);
  assert(statusAfterAuth.found && statusAfterAuth.status === 'AUTORIZADO', 'checkPasswordResetStatus debe reflejar AUTORIZADO para el modal del login');

  // Confirmar cambio de contraseña tras aprobación
  const finalConfirm = await SQL.confirmPasswordReset('dprueba@ieshercar.edu.pe', storedTicket.token, 'NuevaClave2026!');
  assert(finalConfirm.success === true, 'Tras autorización Admin debe permitir restablecer contraseña');
  const loginWithNewPwd = await SQL.authenticate('dprueba@ieshercar.edu.pe', 'NuevaClave2026!');
  assert(loginWithNewPwd.success === true, 'Login debe funcionar inmediatamente con la nueva contraseña');
  console.log('✓ Flujo completo Dashboard <-> Login (ESPERANDO_ADMIN → Autorizar → Gmail CC → Confirmar → Login) verificado');

  // 2E. Revocación y Depuración (purgeInactivePasswordResets)
  const recRev = await SQL.requestPasswordReset('dprueba@ieshercar.edu.pe');
  const revTicket = SQL._readTable('password_resets').find(r => Number(r.id) === Number(recRev.resetId));
  const revAction = SQL.revokePasswordReset(recRev.resetId, 'superadmin@ieshercar.edu.pe');
  assert(revAction.success === true && revAction.entry.status === 'REVOCADO', 'Admin debe poder revocar tickets activos');
  const revConfirm = await SQL.confirmPasswordReset('dprueba@ieshercar.edu.pe', revTicket.token, 'OtraClave2026');
  assert(revConfirm.success === false, 'Ticket revocado no debe permitir cambiar contraseña');

  const purgedCount = SQL.purgeInactivePasswordResets('superadmin@ieshercar.edu.pe');
  assert(purgedCount >= 2, `purgeInactivePasswordResets debe limpiar tickets inactivos (depurados: ${purgedCount})`);
  console.log(`✓ Revocación y limpieza de tokens inactivos verificadas (depurados: ${purgedCount})`);

  console.log('\n=== ALL EMAIL GOVERNANCE & DASHBOARD-CONNECTED RECOVERY TESTS PASSED 100% ===');
})().catch(err => {
  console.error('FALLO EN TEST DE GOBERNANZA:', err);
  process.exit(1);
});
