const fs = require('fs');
const assert = require('assert');

async function testGoogleAndGmail() {
  console.log("=== INICIANDO PRUEBAS DE GOOGLE WORKSPACE Y RECUPERACIÓN GMAIL CONECTADA ===\n");

  // 1. Verificar archivos HTML (Cero puertas traseras Google demo + UI Gmail + conexión Dashboard)
  const loginHtml = fs.readFileSync('login.html', 'utf-8');
  console.log("1. Verificación de interfaz en login.html:");
  const noFakeGoogleBtn = !loginHtml.includes('id="btnGoogleSignIn"') && !loginHtml.includes('id="modalGoogleSignIn"');
  const hasGmailBtn = loginHtml.includes('id="btnOpenGmailNotification"');
  const hasNotifyAdminBtn = loginHtml.includes('id="btnNotifyAdminRecovery"');
  const hasAutofillBtn = loginHtml.includes('id="btnAutofillToken"');
  const hasCopyTokenBtn = loginHtml.includes('id="btnCopyRecoveryToken"');

  console.log("  ✓ Sin botón simulado de Google (Zero Backdoors):", noFakeGoogleBtn);
  console.log("  ✓ Botón Notificar / Abrir en Gmail presente:", hasGmailBtn);
  console.log("  ✓ Botón Notificar al Admin conectado presente:", hasNotifyAdminBtn);
  console.log("  ✓ Botón Autocompletar Código presente:", hasAutofillBtn);
  console.log("  ✓ Botón Copiar Token presente:", hasCopyTokenBtn);

  assert(noFakeGoogleBtn, 'login.html no debe contener modal simulado Google');
  assert(hasGmailBtn && hasNotifyAdminBtn && hasAutofillBtn && hasCopyTokenBtn, 'login.html debe contener botones de notificación Gmail y recuperación');

  // 2. Simular entorno DOM y localStorage para probar db-sql.js
  const mockStorage = {};
  global.localStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(mockStorage, k) ? mockStorage[k] : null),
    setItem: (k, v) => { mockStorage[k] = String(v); },
    removeItem: (k) => { delete mockStorage[k]; },
    clear: () => { for (const k in mockStorage) delete mockStorage[k]; }
  };
  global.sessionStorage = {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(mockStorage, 's_' + k) ? mockStorage['s_' + k] : null),
    setItem: (k, v) => { mockStorage['s_' + k] = String(v); },
    removeItem: (k) => { delete mockStorage['s_' + k]; },
    clear: () => { for (const k in mockStorage) if (k.startsWith('s_')) delete mockStorage[k]; }
  };
  global.window = global;
  global.document = {
    getElementById: () => null,
    querySelectorAll: () => []
  };

  // Polyfill WebCrypto
  const { webcrypto } = require('crypto');
  global.crypto = webcrypto;

  // Cargar db-sql.js
  const dbCode = fs.readFileSync('js/db-sql.js', 'utf-8');
  eval(dbCode);

  await HercarSQL.init();

  console.log("\n2. Pruebas de Notificación de Recuperación por Gmail Conectada al Dashboard:");
  const resetRes = await HercarSQL.requestPasswordReset('profesor@ieshercar.edu.pe');
  assert(resetRes.success === true, 'Solicitud de recuperación para correo institucional debe funcionar');
  assert(/^[0-9]{6}$/.test(resetRes.token), 'Token generado debe tener 6 dígitos');
  assert(resetRes.gmailComposeUrl.startsWith('https://mail.google.com/mail/'), 'Enlace oficial Gmail inválido');
  assert(resetRes.gmailComposeUrl.includes(resetRes.token), 'Enlace Gmail debe incluir el token OTP');
  assert(resetRes.gmailComposeUrl.includes(encodeURIComponent('profesor@ieshercar.edu.pe')), 'Enlace Gmail debe apuntar al usuario');
  assert(resetRes.gmailComposeUrl.includes(encodeURIComponent('admin@ieshercar.edu.pe')), 'Enlace Gmail debe incluir CC al Admin conectado del Dashboard');

  console.log("  ✓ Solicitud de recuperación exitosa:", resetRes.success);
  console.log("  ✓ Token generado de 6 dígitos:", /^[0-9]{6}$/.test(resetRes.token));
  console.log("  ✓ Enlace oficial Gmail generado con token + destinatario + CC Admin: true");

  console.log("\n3. Pruebas de Autenticación Federada con Google Workspace (Estricta @ieshercar.edu.pe):");
  // 3.1 Login Google para cuenta existente (Admin)
  const googleAdmin = await HercarSQL.authenticateWithGoogle({
    email: 'admin@ieshercar.edu.pe',
    name: 'Ing. Administrador General HercarBot'
  });
  assert(googleAdmin.success && googleAdmin.user.role === 'Administrador Institucional', 'Google Admin debe autenticarse preservando su rol');
  assert(googleAdmin.user.auth_provider === 'google', 'Proveedor debe ser google');
  console.log("  ✓ Login Google para Administrador existente:", googleAdmin.success);

  // 3.2 Login Google para cuenta existente (Profesor)
  const googleDocente = await HercarSQL.authenticateWithGoogle({
    email: 'profesor@ieshercar.edu.pe',
    name: 'Profesor Titular IESTP Cárcamo'
  });
  assert(googleDocente.success && googleDocente.user.auth_provider === 'google', 'Google Docente existente debe autenticarse');
  console.log("  ✓ Login Google para Docente existente:", googleDocente.success);

  // 3.3 RECHAZO ESTRICTO para correo personal cualquiera (@gmail.com)
  const googlePersonalBlocked = await HercarSQL.authenticateWithGoogle({
    email: 'maria.gonzalez@gmail.com',
    name: 'Persona Externa'
  });
  assert(googlePersonalBlocked.success === false, 'Cuenta personal @gmail.com debe ser BLOQUEADA ("no correo cualquiera")');
  console.log("  ✓ Rechazo estricto a correo personal @gmail.com:", !googlePersonalBlocked.success, "|", googlePersonalBlocked.message);

  // 3.4 Auto-registro y login con correo institucional autorizado @ieshercar.edu.pe
  const googleNuevoInst = await HercarSQL.authenticateWithGoogle({
    email: 'mflores@ieshercar.edu.pe',
    name: 'Lic. María Flores',
    picture: 'https://ui-avatars.com/api/?name=Maria+Flores'
  });
  assert(googleNuevoInst.success === true, 'Correo institucional @ieshercar.edu.pe nuevo debe registrarse vía Google Workspace');
  assert(googleNuevoInst.user.name === 'Lic. María Flores', 'Nombre asignado correctamente');
  assert(googleNuevoInst.user.role === 'Docente Evaluador', 'Rol asignado como Docente Evaluador');
  assert(googleNuevoInst.user.status === 'ACTIVO', 'Estado de cuenta ACTIVO');
  console.log("  ✓ Auto-registro Google Workspace para @ieshercar.edu.pe:", googleNuevoInst.success);

  console.log("\n=================================================================");
  console.log("¡TODAS LAS PRUEBAS DE GOOGLE WORKSPACE Y GMAIL PASARON AL 100%!");
  console.log("=================================================================");
}

testGoogleAndGmail().catch(err => {
  console.error("Error en pruebas:", err);
  process.exit(1);
});
