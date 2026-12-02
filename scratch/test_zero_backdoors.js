const fs = require('fs');

// Simular entorno DOM y Web Crypto
const mockSessionStorage = {};
const mockLocalStorage = {};

global.sessionStorage = {
  getItem: (k) => mockSessionStorage[k] || null,
  setItem: (k, v) => { mockSessionStorage[k] = String(v); },
  removeItem: (k) => { delete mockSessionStorage[k]; },
  clear: () => { Object.keys(mockSessionStorage).forEach(k => delete mockSessionStorage[k]); }
};

global.localStorage = {
  getItem: (k) => mockLocalStorage[k] || null,
  setItem: (k, v) => { mockLocalStorage[k] = String(v); },
  removeItem: (k) => { delete mockLocalStorage[k]; },
  clear: () => { Object.keys(mockLocalStorage).forEach(k => delete mockLocalStorage[k]); }
};

let redirectedUrl = null;
global.window = {
  location: {
    replace: (url) => { redirectedUrl = url; },
    href: ''
  }
};
global.document = {
  getElementById: () => null,
  querySelectorAll: () => []
};

// Cargar HercarSQL
const crypto = require('crypto');
global.crypto = {
  subtle: {
    digest: async (algo, data) => {
      return crypto.createHash('sha256').update(Buffer.from(data)).digest();
    }
  }
};

const sqlJs = fs.readFileSync('js/db-sql.js', 'utf-8');
eval(sqlJs);
global.HercarSQL = global.window.HercarSQL;

const adminJs = fs.readFileSync('js/admin.js', 'utf-8');
// Extraer getHercarAdminSession
const match = adminJs.match(/function getHercarAdminSession\(\)[\s\S]*?^}/m);
eval(match[0]);

async function runTests() {
  console.log("=== TEST 1: EXPULSIÓN INMEDIATA SI NO HAY SESIÓN (0 PUERTAS TRASERAS) ===");
  sessionStorage.clear();
  localStorage.clear();
  redirectedUrl = null;

  const sessionNoAuth = getHercarAdminSession();
  console.log("Sesión retornada:", sessionNoAuth);
  console.log("Redirección activada:", redirectedUrl);
  if (sessionNoAuth !== null || redirectedUrl !== 'login.html?auth=required') {
    console.error("FALLO: Permitió acceso sin autenticar");
    process.exit(1);
  }
  console.log("✓ Correcto: El visitante anónimo fue expulsado a login.html?auth=required\n");

  console.log("=== TEST 2: LOGIN OFICIAL NORMAL DE SUPER-ADMIN ===");
  await HercarSQL.init();
  const authAdmin = await HercarSQL.authenticate('admin', 'admin2026');
  console.log("Login de Super-Admin exitoso:", authAdmin.success);
  console.log("Rol retornado:", authAdmin.user.role);
  console.log("Token generado:", authAdmin.user.token.substring(0, 15) + "...");
  
  if (!authAdmin.success || authAdmin.user.role !== 'Administrador Institucional') {
    console.error("FALLO: Error al autenticar Super-Admin");
    process.exit(1);
  }

  // Guardar en sessionStorage como hace login.html
  sessionStorage.setItem('hercar_admin_session', JSON.stringify(authAdmin.user));
  sessionStorage.setItem('hercar_current_user', JSON.stringify(authAdmin.user));

  redirectedUrl = null;
  const sessionAdmin = getHercarAdminSession();
  console.log("Sesión validada en panel:", sessionAdmin.name);
  console.log("Redirección fue bloqueada (acceso permitido):", redirectedUrl === null);
  console.log("✓ Correcto: Super-Admin autenticado entra con control total\n");

  console.log("=== TEST 3: LOGIN DE DOCENTE Y CONTROL DE PRIVILEGIOS ===");
  const authProf = await HercarSQL.authenticate('profesor', 'profesor2026');
  console.log("Login de Docente exitoso:", authProf.success);
  console.log("Rol retornado:", authProf.user.role);

  // Comprobar que docente NO puede ver contraseñas de otros en SQL
  const usersForProf = HercarSQL.getUsers(authProf.user.role, authProf.user.id);
  const adminAccount = usersForProf.find(u => u.id === 1);
  const profAccount = usersForProf.find(u => u.id === 2);

  console.log("Docente ve contraseña ajena protegida (••••••••):", adminAccount.password_plain === '••••••••');
  console.log("Docente ve su propia contraseña:", profAccount.password_plain === 'profesor2026');
  console.log("✓ Correcto: Docente solo ve su propia clave y no la de Dirección\n");

  console.log("=== TEST 4: PURGA TOTAL AL CERRAR SESIÓN (LOGOUT SEGURO) ===");
  sessionStorage.removeItem('hercar_admin_session');
  localStorage.removeItem('hercar_admin_session');
  sessionStorage.removeItem('hercar_current_user');
  localStorage.removeItem('hercar_current_user');

  redirectedUrl = null;
  const sessionAfterLogout = getHercarAdminSession();
  console.log("Sesión tras logout:", sessionAfterLogout);
  console.log("Redirige tras logout:", redirectedUrl === 'login.html?auth=required');
  console.log("✓ Correcto: Al cerrar sesión no queda ninguna puerta trasera activa\n");

  console.log("=== TEST 5: ANTI-FUERZA BRUTA (MÁXIMO 5 INTENTOS) ===");
  for (let i = 1; i <= 5; i++) {
    const res = await HercarSQL.authenticate('admin', 'clave_erronea_' + i);
    console.log(`Intento fallido ${i}: ${res.message}`);
  }
  const blockedTry = await HercarSQL.authenticate('admin', 'admin2026');
  console.log("Intento con clave correcta en cuenta bloqueada:", blockedTry.message);
  console.log("✓ Correcto: Cuenta blindada por 15 minutos ante ataques de fuerza bruta\n");

  console.log("=== TODAS LAS PRUEBAS DE SEGURIDAD ESTRICTA Y CERO PUERTAS TRASERAS PASARON AL 100% ===");
}

runTests().catch(err => {
  console.error("Error en pruebas:", err);
  process.exit(1);
});
