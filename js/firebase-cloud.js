/**
 * ============================================================================
 * HERCARBOT IA — CLIENTE CLOUD FIRESTORE & FIREBASE AUTHENTIFICATION (v38)
 * IESTP "Hermanos Cárcamo" - Paita, Piura
 * Proyecto Firebase: hc-student-hub (https://hc-student-hub.web.app)
 * Sincroniza datos reales en la nube (FUTs, comunicados, FAQs, métricas,
 * consultas no resueltas, auditoría y cuentas docentes/admin verificadas).
 * ============================================================================
 */
(function (globalScope) {
  'use strict';

  const FIREBASE_CONFIG = {
    projectId: 'hc-student-hub',
    appId: '1:135288825863:web:b482a47254ce521302a2a2',
    storageBucket: 'hc-student-hub.firebasestorage.app',
    apiKey: 'AIzaSyCvetEipaE4DLUsOJzjGSYwck6Ww6pZ7Cc',
    authDomain: 'hc-student-hub.firebaseapp.com',
    messagingSenderId: '135288825863'
  };

  const DEFAULT_INSTITUTIONAL_DOMAIN = '@ieshercar.edu.pe';
  const ALIAS_EMAIL_MAP = {
    admin: 'admin@ieshercar.edu.pe',
    profesor: 'profesor@ieshercar.edu.pe'
  };

  let app = null;
  let auth = null;
  let db = null;
  let status = 'initializing'; // 'connected' | 'api_disabled' | 'offline' | 'unavailable'
  let lastError = '';
  let initialized = false;
  let initPromise = null;
  const activeUnsubs = [];

  function hasFirebaseSdk() {
    return typeof globalScope.firebase !== 'undefined' &&
      typeof globalScope.firebase.initializeApp === 'function';
  }

  function isInstitutionalEmail(email) {
    const clean = String(email || '').trim().toLowerCase();
    return clean.endsWith(DEFAULT_INSTITUTIONAL_DOMAIN) && clean.indexOf('@') > 0;
  }

  function resolveEmailIdentifier(rawIdentifier) {
    const clean = String(rawIdentifier || '').trim().toLowerCase();
    if (!clean) return '';
    if (ALIAS_EMAIL_MAP[clean]) return ALIAS_EMAIL_MAP[clean];
    if (clean.includes('@')) return clean;
    return '';
  }

  function isFirestoreDisabledError(err) {
    const code = String(err && (err.code || '')).toLowerCase();
    const msg = String(err && (err.message || err || '')).toLowerCase();
    return code === 'failed-precondition' ||
      code === 'permission-denied' && msg.includes('api has not been used') ||
      msg.includes('cloud firestore api has not been used') ||
      msg.includes('firestore.googleapis.com') ||
      msg.includes('database (default) does not exist');
  }

  function updateCloudStatusFromError(err) {
    if (!err) return;
    lastError = String(err.message || err.code || err);
    if (isFirestoreDisabledError(err)) {
      status = 'api_disabled';
    } else if (String(err.code || '').includes('unavailable')) {
      status = 'offline';
    }
  }

  function buildSessionObject(firebaseUser, profileDoc = {}) {
    const email = String(profileDoc.email || firebaseUser.email || '').trim().toLowerCase();
    const role = String(profileDoc.role || 'Docente Evaluador');
    return {
      id: firebaseUser.uid,
      uid: firebaseUser.uid,
      email,
      username: profileDoc.username || email.split('@')[0],
      full_name: profileDoc.full_name || firebaseUser.displayName || 'Personal Institucional',
      role,
      dni: profileDoc.dni || '',
      phone: profileDoc.phone || '',
      career: profileDoc.career || 'Computación e Informática',
      avatar: profileDoc.avatar || firebaseUser.photoURL || 'assets/img/logo-hercar.png',
      status: profileDoc.status || 'ACTIVO',
      auth_provider: profileDoc.auth_provider || 'firebase',
      emailVerified: Boolean(firebaseUser.emailVerified),
      token: `HC_FB_${firebaseUser.uid}`,
      cloudBacked: true
    };
  }

  function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      if (!hasFirebaseSdk()) {
        status = 'unavailable';
        return { ready: false, status };
      }
      try {
        if (!globalScope.firebase.apps || globalScope.firebase.apps.length === 0) {
          app = globalScope.firebase.initializeApp(FIREBASE_CONFIG);
        } else {
          app = globalScope.firebase.app();
        }
        auth = typeof globalScope.firebase.auth === 'function' ? globalScope.firebase.auth(app) : null;
        db = typeof globalScope.firebase.firestore === 'function' ? globalScope.firebase.firestore(app) : null;
        initialized = Boolean(app && db);
        if (db) {
          try {
            await db.collection('custom_faqs').limit(1).get();
            status = 'connected';
          } catch (probeErr) {
            if (isFirestoreDisabledError(probeErr)) {
              status = 'api_disabled';
              lastError = String(probeErr.message || probeErr.code || '');
            } else {
              // Permission or empty probe while Firestore backend exists counts as reachable
              status = 'connected';
            }
          }
        }
        return { ready: initialized, status, lastError };
      } catch (e) {
        updateCloudStatusFromError(e);
        return { ready: false, status, error: lastError };
      }
    })();
    return initPromise;
  }

  async function ensureReady() {
    const res = await init();
    return Boolean(res && db);
  }

  function getStatusInfo() {
    return {
      initialized,
      hasSdk: hasFirebaseSdk(),
      status,
      lastError,
      projectId: FIREBASE_CONFIG.projectId,
      hostingUrl: 'https://hc-student-hub.web.app',
      currentUser: auth && auth.currentUser ? {
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        emailVerified: auth.currentUser.emailVerified
      } : null
    };
  }

  // ==========================================================================
  // PORTAL PÚBLICO: LECTURA DE AVISOS/FAQS Y ESCRITURA SEGURA DE FUT/MÉTRICAS
  // ==========================================================================
  async function loadPublicContent() {
    if (!(await ensureReady())) return { ok: false, status };
    try {
      const [annSnap, faqSnap] = await Promise.all([
        db.collection('announcements').where('status', '==', 'ACTIVO').limit(30).get(),
        db.collection('custom_faqs').limit(80).get()
      ]);
      const announcements = annSnap.docs
        .map(d => ({ ...d.data(), cloudId: d.id, id: d.data().id || d.id }))
        .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0));
      const faqs = faqSnap.docs
        .map(d => ({ ...d.data(), cloudId: d.id, id: d.data().id || d.id }))
        .sort((a, b) => Number(b.createdAtMs || 0) - Number(a.createdAtMs || 0));

      try {
        localStorage.setItem('hercarbot_custom_announcements', JSON.stringify(announcements));
        localStorage.setItem('hercarbot_custom_faqs', JSON.stringify(faqs));
      } catch (e) {}

      status = 'connected';
      return { ok: true, announcements, faqs };
    } catch (err) {
      updateCloudStatusFromError(err);
      return { ok: false, status, error: String(err.message || err) };
    }
  }

  async function submitFutRequest(futRecord) {
    if (!(await ensureReady()) || !futRecord) return { ok: false, status };
    try {
      const payload = {
        id: Number(futRecord.id || Date.now()),
        expNum: String(futRecord.expNum || '').slice(0, 60),
        nombre: String(futRecord.nombre || '').slice(0, 120),
        dni: String(futRecord.dni || '').replace(/\D/g, '').slice(0, 8),
        carrera: String(futRecord.carrera || 'Institucional').slice(0, 100),
        tramite: String(futRecord.tramite || '').slice(0, 200),
        detalle: String(futRecord.detalle || '').slice(0, 1500),
        fecha: String(futRecord.fecha || new Date().toLocaleDateString('es-PE')).slice(0, 60),
        estado: 'Generado y Descargado',
        createdAtMs: Date.now()
      };
      if (!/^\d{8}$/.test(payload.dni) || payload.nombre.length < 3 || payload.tramite.length < 3) {
        return { ok: false, error: 'Datos FUT inválidos' };
      }
      const docRef = await db.collection('fut_requests').add(payload);
      status = 'connected';
      return { ok: true, docId: docRef.id };
    } catch (err) {
      updateCloudStatusFromError(err);
      return { ok: false, status, error: String(err.message || err) };
    }
  }

  async function submitUnresolvedQuery(queryText) {
    if (!(await ensureReady())) return { ok: false, status };
    const cleanQ = String(queryText || '').trim().slice(0, 480);
    if (cleanQ.length < 3) return { ok: false };
    try {
      const payload = {
        id: Date.now(),
        query: cleanQ,
        fecha: new Date().toLocaleString('es-PE'),
        veces: 1,
        estado: 'Pendiente',
        createdAtMs: Date.now()
      };
      const ref = await db.collection('unresolved_queries').add(payload);
      status = 'connected';
      return { ok: true, docId: ref.id };
    } catch (err) {
      updateCloudStatusFromError(err);
      return { ok: false, status, error: String(err.message || err) };
    }
  }

  async function recordTelemetry(kind, data = {}) {
    if (!(await ensureReady())) return { ok: false, status };
    const allowedKinds = new Set(['query', 'vocational', 'simulator', 'rating']);
    if (!allowedKinds.has(kind)) return { ok: false };
    try {
      const payload = {
        kind,
        category: String(data.category || '').slice(0, 60),
        careerId: String(data.careerId || '').slice(0, 40),
        carreraNombre: String(data.carreraNombre || '').slice(0, 120),
        arquetipo: String(data.arquetipo || '').slice(0, 100),
        compatibilidad: Number(data.compatibilidad || 0),
        puntaje: Number(data.puntaje || 0),
        totalPreguntas: Number(data.totalPreguntas || 0),
        queryPreview: String(data.queryPreview || '').slice(0, 180),
        intent: String(data.intent || '').slice(0, 80),
        fecha: String(data.fecha || new Date().toLocaleString('es-PE')).slice(0, 60),
        createdAtMs: Date.now()
      };
      await db.collection('telemetry_events').add(payload);
      status = 'connected';
      return { ok: true };
    } catch (err) {
      updateCloudStatusFromError(err);
      return { ok: false, status, error: String(err.message || err) };
    }
  }

  // ==========================================================================
  // AUTENTICACIÓN REAL CON FIREBASE AUTH + PERFIL EN CLOUD FIRESTORE
  // ==========================================================================
  async function getPublicGovernancePolicy() {
    if (!(await ensureReady())) return null;
    try {
      const docSnap = await db.collection('system_config').doc('public_settings').get();
      if (docSnap.exists) return docSnap.data();
    } catch (e) {}
    return null;
  }

  async function signInWithEmail(identifier, rawPassword) {
    if (!(await ensureReady()) || !auth) {
      return { success: false, cloudUnavailable: true, message: 'Servicio Firebase Auth no disponible.' };
    }
    const email = resolveEmailIdentifier(identifier);
    if (!email) {
      return {
        success: false,
        needsEmailFormat: true,
        message: 'Ingresa tu correo institucional (@ieshercar.edu.pe), o los usuarios autorizados admin / profesor.'
      };
    }
    try {
      const cred = await auth.signInWithEmailAndPassword(email, String(rawPassword || ''));
      const user = cred.user;
      const profileRef = db.collection('users').doc(user.uid);
      let profile = {};
      try {
        const snap = await profileRef.get();
        if (snap.exists) {
          profile = snap.data() || {};
          if (profile.status === 'SUSPENDIDO') {
            await auth.signOut();
            return { success: false, message: 'Tu cuenta institucional se encuentra suspendida por el Administrador.' };
          }
          await profileRef.update({ last_login: new Date().toISOString() }).catch(() => {});
        } else {
          // Perfil docente inicial en primera entrada tras creación desde consola
          profile = {
            uid: user.uid,
            email: String(user.email || email).toLowerCase(),
            username: String(user.email || email).split('@')[0],
            full_name: user.displayName || (email === 'admin@ieshercar.edu.pe' ? 'Administrador Institucional' : 'Personal Institucional'),
            role: 'Docente Evaluador',
            status: 'ACTIVO',
            auth_provider: 'firebase_password',
            created_at: new Date().toISOString(),
            last_login: new Date().toISOString()
          };
          if (isInstitutionalEmail(profile.email)) {
            await profileRef.set(profile).catch(() => {});
          }
        }
      } catch (e) {
        updateCloudStatusFromError(e);
      }
      const sessionUser = buildSessionObject(user, profile);
      logAudit(sessionUser.email, 'FIREBASE_LOGIN_SUCCESS', `Inicio de sesión real autenticado en Firebase Auth (${sessionUser.role}).`).catch(() => {});
      return { success: true, user: sessionUser };
    } catch (err) {
      const code = String(err && err.code || '');
      let msg = 'Correo o contraseña incorrectos en Firebase Authentication.';
      if (code === 'auth/too-many-requests') {
        msg = 'Demasiados intentos fallidos. Espera unos minutos antes de volver a intentar.';
      } else if (code === 'auth/user-disabled') {
        msg = 'Esta cuenta institucional está deshabilitada.';
      } else if (code === 'auth/network-request-failed') {
        msg = 'Error de conexión con Firebase. Verifica tu red.';
      }
      return { success: false, code, message: msg };
    }
  }

  async function signInWithGoogleWorkspace(requireInstitutional = true) {
    if (!(await ensureReady()) || !auth) {
      return { success: false, cloudUnavailable: true, message: 'Firebase Auth no disponible.' };
    }
    try {
      const provider = new globalScope.firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await auth.signInWithPopup(provider);
      const user = result.user;
      const cleanEmail = String(user && user.email || '').trim().toLowerCase();

      const profileRef = db.collection('users').doc(user.uid);
      let snap = null;
      try {
        snap = await profileRef.get();
      } catch (e) {
        updateCloudStatusFromError(e);
      }

      const existingProfile = snap && snap.exists ? snap.data() : null;
      if (requireInstitutional && !isInstitutionalEmail(cleanEmail) && !existingProfile) {
        await auth.signOut().catch(() => {});
        return {
          success: false,
          message: `Acceso denegado para ${cleanEmail}. Solo se admiten cuentas institucionales @ieshercar.edu.pe o personal autorizado por el Administrador.`
        };
      }
      if (existingProfile && existingProfile.status === 'SUSPENDIDO') {
        await auth.signOut().catch(() => {});
        return { success: false, message: 'Tu cuenta institucional está suspendida.' };
      }

      let finalProfile = existingProfile;
      if (!finalProfile) {
        finalProfile = {
          uid: user.uid,
          email: cleanEmail,
          username: cleanEmail.split('@')[0],
          full_name: user.displayName || cleanEmail.split('@')[0],
          role: 'Docente Evaluador',
          career: 'Computación e Informática',
          avatar: user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'Docente')}&background=13357b&color=ffffff&bold=true`,
          status: 'ACTIVO',
          auth_provider: 'google',
          created_at: new Date().toISOString(),
          last_login: new Date().toISOString()
        };
        await profileRef.set(finalProfile).catch(() => {});
      } else {
        await profileRef.update({ last_login: new Date().toISOString() }).catch(() => {});
      }

      const sessionUser = buildSessionObject(user, finalProfile);
      logAudit(sessionUser.email, 'GOOGLE_AUTH_SUCCESS', `Autenticación verificada con Google (${sessionUser.role}).`).catch(() => {});
      return { success: true, user: sessionUser };
    } catch (err) {
      const code = String(err && err.code || '');
      let msg = 'No se pudo completar el inicio de sesión con Google.';
      if (code === 'auth/popup-closed-by-user') {
        msg = 'Ventana de Google cerrada antes de completar el ingreso.';
      } else if (code === 'auth/unauthorized-domain') {
        msg = 'Dominio no autorizado en Firebase Authentication > Authorized domains.';
      }
      return { success: false, code, message: msg };
    }
  }

  async function registerStaffAccount(payload) {
    if (!(await ensureReady()) || !auth) {
      return { success: false, cloudUnavailable: true, message: 'Servicio Firebase no disponible.' };
    }
    const cleanEmail = String(payload.email || '').trim().toLowerCase();
    if (!isInstitutionalEmail(cleanEmail)) {
      return { success: false, message: 'Solo se permiten correos institucionales (@ieshercar.edu.pe).' };
    }
    try {
      const cred = await auth.createUserWithEmailAndPassword(cleanEmail, String(payload.password || ''));
      const user = cred.user;
      if (payload.full_name) {
        await user.updateProfile({ displayName: String(payload.full_name).trim().slice(0, 120) }).catch(() => {});
      }
      await user.sendEmailVerification().catch(() => {});
      const profile = {
        uid: user.uid,
        email: cleanEmail,
        username: String(payload.username || cleanEmail.split('@')[0]).toLowerCase().slice(0, 40),
        full_name: String(payload.full_name || 'Docente IESTP').trim().slice(0, 120),
        role: 'Docente Evaluador',
        dni: String(payload.dni || '').replace(/\D/g, '').slice(0, 8),
        phone: String(payload.phone || '').slice(0, 20),
        career: String(payload.career || 'Computación e Informática').slice(0, 80),
        avatar: String(payload.avatar || 'assets/img/logo-hercar.png').slice(0, 500),
        status: 'ACTIVO',
        auth_provider: 'firebase_password',
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString()
      };
      await db.collection('users').doc(user.uid).set(profile);
      await logAudit(cleanEmail, 'CLOUD_USER_REGISTERED', `Cuenta registrada en Firebase Auth + Firestore: ${profile.full_name}`).catch(() => {});
      return {
        success: true,
        user: buildSessionObject(user, profile),
        message: 'Cuenta institucional creada en la nube. Revisa tu bandeja @ieshercar.edu.pe para verificar el correo.'
      };
    } catch (err) {
      const code = String(err && err.code || '');
      let msg = 'No se pudo completar el registro en Firebase.';
      if (code === 'auth/email-already-in-use') {
        msg = 'Este correo institucional ya está registrado en Firebase Auth.';
      } else if (code === 'auth/weak-password') {
        msg = 'La contraseña debe tener al menos 6 caracteres seguros.';
      }
      return { success: false, code, message: msg };
    }
  }

  async function createStaffUserFromAdmin(payload) {
    if (!(await ensureReady()) || !globalScope.firebase) {
      return { success: false, message: 'Firebase no disponible.' };
    }
    const cleanEmail = String(payload.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { success: false, message: 'El formato del correo electrónico no es válido.' };
    }
    if (!payload.allowPersonalEmail && !isInstitutionalEmail(cleanEmail)) {
      return { success: false, message: 'Solo se admiten correos institucionales @ieshercar.edu.pe.' };
    }
    let secApp = null;
    try {
      secApp = globalScope.firebase.initializeApp(FIREBASE_CONFIG, `HercarProvision_${Date.now()}`);
      const secAuth = secApp.auth();
      const cred = await secAuth.createUserWithEmailAndPassword(cleanEmail, String(payload.password || ''));
      const newUser = cred.user;
      await newUser.sendEmailVerification().catch(() => {});
      const profile = {
        uid: newUser.uid,
        email: cleanEmail,
        username: String(payload.username || cleanEmail.split('@')[0]).toLowerCase().slice(0, 40),
        full_name: String(payload.full_name || 'Personal Institucional').trim().slice(0, 120),
        role: payload.role === 'Administrador Institucional' ? 'Administrador Institucional' : 'Docente Evaluador',
        dni: String(payload.dni || '').replace(/\D/g, '').slice(0, 8),
        phone: String(payload.phone || '').slice(0, 20),
        career: String(payload.career || 'Computación e Informática').slice(0, 80),
        avatar: String(payload.avatar || 'assets/img/logo-hercar.png').slice(0, 500),
        status: 'ACTIVO',
        auth_provider: 'firebase_admin_created',
        created_at: new Date().toISOString(),
        last_login: null
      };
      await db.collection('users').doc(newUser.uid).set(profile);
      await logAudit(cleanEmail, 'ADMIN_USER_PROVISIONED', `Usuario ${profile.role} creado en Firebase por Administrador.`).catch(() => {});
      await secAuth.signOut().catch(() => {});
      return { success: true, user: profile, message: 'Usuario creado en Firebase Auth y guardado en Cloud Firestore.' };
    } catch (err) {
      return { success: false, message: String(err && err.message || 'Error creando cuenta en Firebase.') };
    } finally {
      if (secApp && typeof secApp.delete === 'function') {
        secApp.delete().catch(() => {});
      }
    }
  }

  async function sendRealPasswordResetEmail(identifier) {
    if (!(await ensureReady()) || !auth) {
      return { success: false, cloudUnavailable: true, message: 'Firebase Auth no disponible.' };
    }
    const email = resolveEmailIdentifier(identifier);
    if (!email) {
      return { success: false, message: 'Ingresa tu correo institucional (@ieshercar.edu.pe) o Gmail registrado para recibir el enlace oficial de restablecimiento.' };
    }
    try {
      await auth.sendPasswordResetEmail(email);
      db.collection('password_reset_requests').add({
        email,
        status: 'EMAIL_ENVIADO_FIREBASE',
        createdAtMs: Date.now(),
        created_at: new Date().toISOString()
      }).catch(() => {});
      return {
        success: true,
        email,
        message: `Google Firebase envió un enlace oficial de restablecimiento a ${email}. Revisa Recibidos o Spam.`
      };
    } catch (err) {
      const code = String(err && err.code || '');
      let msg = String(err && err.message || 'No se pudo enviar el correo de recuperación.');
      if (code === 'auth/user-not-found') {
        msg = `El correo ${email} aún no existe en Firebase Authentication (solo está en SQL local).`;
      } else if (code === 'auth/invalid-email') {
        msg = 'Formato de correo inválido para Firebase Auth.';
      }
      return { success: false, code, message: msg };
    }
  }

  async function verifyCurrentFirebaseSession() {
    if (!(await ensureReady()) || !auth) return { authenticated: false, status };
    const fbUser = await new Promise((resolve) => {
      if (auth.currentUser) return resolve(auth.currentUser);
      const timer = setTimeout(() => { unsub(); resolve(null); }, 2500);
      const unsub = auth.onAuthStateChanged((u) => {
        clearTimeout(timer);
        unsub();
        resolve(u || null);
      });
    });
    if (!fbUser) return { authenticated: false, status };
    try {
      const snap = await db.collection('users').doc(fbUser.uid).get();
      const profile = snap.exists ? snap.data() : {};
      if (profile && profile.status === 'SUSPENDIDO') {
        await auth.signOut().catch(() => {});
        return { authenticated: false, suspended: true, status };
      }
      return { authenticated: true, user: buildSessionObject(fbUser, profile), status: 'connected' };
    } catch (err) {
      updateCloudStatusFromError(err);
      return { authenticated: Boolean(fbUser), user: buildSessionObject(fbUser, {}), status };
    }
  }

  async function signOut() {
    stopSubscriptions();
    if (auth) {
      await auth.signOut().catch(() => {});
    }
  }

  // ==========================================================================
  // PANEL ADMIN: SINCRONIZACIÓN EN TIEMPO REAL CON CLOUD FIRESTORE
  // ==========================================================================
  function stopSubscriptions() {
    while (activeUnsubs.length > 0) {
      const fn = activeUnsubs.pop();
      try { if (typeof fn === 'function') fn(); } catch (e) {}
    }
  }

  async function subscribeAdminDashboard(handlers = {}) {
    if (!(await ensureReady()) || !auth || !auth.currentUser) {
      return { ok: false, status };
    }
    stopSubscriptions();

    const attach = (queryRef, handlerName) => {
      if (typeof handlers[handlerName] !== 'function') return;
      const unsub = queryRef.onSnapshot(
        (snap) => {
          status = 'connected';
          const items = snap.docs.map(d => ({ ...d.data(), cloudId: d.id }));
          handlers[handlerName](items);
        },
        (err) => {
          updateCloudStatusFromError(err);
          if (typeof handlers.onError === 'function') handlers.onError(err, status);
        }
      );
      activeUnsubs.push(unsub);
    };

    attach(db.collection('fut_requests').limit(150), 'onFuts');
    attach(db.collection('announcements').limit(50), 'onAnnouncements');
    attach(db.collection('custom_faqs').limit(100), 'onFaqs');
    attach(db.collection('telemetry_events').limit(400), 'onTelemetry');
    attach(db.collection('unresolved_queries').limit(100), 'onUnresolved');
    attach(db.collection('users').limit(100), 'onUsers');
    attach(db.collection('audit_logs').limit(120), 'onAudits');
    attach(db.collection('password_reset_requests').limit(80), 'onPasswordResets');

    return { ok: true, status };
  }

  async function saveAnnouncement(ann) {
    if (!(await ensureReady())) return false;
    const docId = String(ann.cloudId || ann.id || Date.now());
    const cleanDoc = {
      id: ann.id || docId,
      cloudId: docId,
      titulo: String(ann.titulo || '').slice(0, 200),
      resumen: String(ann.resumen || '').slice(0, 1500),
      indicaciones: String(ann.indicaciones || '').slice(0, 1500),
      enlaceDrive: String(ann.enlaceDrive || '').slice(0, 500),
      enlacePlataforma: String(ann.enlacePlataforma || '').slice(0, 500),
      importante: Boolean(ann.importante),
      fecha: String(ann.fecha || '').slice(0, 60),
      status: ann.status === 'INACTIVO' ? 'INACTIVO' : 'ACTIVO',
      createdAtMs: Number(ann.createdAtMs || Date.now()),
      updatedAtMs: Date.now(),
      updated_at: new Date().toISOString()
    };
    await db.collection('announcements').doc(docId).set(cleanDoc, { merge: true });
    return true;
  }

  async function deleteAnnouncement(docId) {
    if (!(await ensureReady()) || !docId) return false;
    await db.collection('announcements').doc(String(docId)).delete();
    return true;
  }

  async function saveCustomFaq(faq) {
    if (!(await ensureReady())) return false;
    const docId = String(faq.cloudId || faq.id || Date.now());
    const kwList = Array.isArray(faq.keywords)
      ? faq.keywords.slice(0, 40).map(k => String(k).slice(0, 80))
      : String(faq.keywords || '').slice(0, 600);
    const catList = Array.isArray(faq.categorias)
      ? faq.categorias.slice(0, 10).map(c => String(c).slice(0, 60))
      : [];
    const cleanDoc = {
      id: faq.id || docId,
      cloudId: docId,
      titulo: String(faq.titulo || '').slice(0, 250),
      keywords: kwList,
      categorias: catList,
      respuesta: String(faq.respuesta || '').slice(0, 4000),
      acciones: Array.isArray(faq.acciones) ? faq.acciones.slice(0, 10) : [],
      createdAtMs: Number(faq.createdAtMs || Date.now()),
      updatedAtMs: Date.now(),
      updated_at: new Date().toISOString()
    };
    await db.collection('custom_faqs').doc(docId).set(cleanDoc, { merge: true });
    return true;
  }

  async function deleteCustomFaq(docId) {
    if (!(await ensureReady()) || !docId) return false;
    await db.collection('custom_faqs').doc(String(docId)).delete();
    return true;
  }

  async function updateFutStatus(docId, estado) {
    if (!(await ensureReady()) || !docId) return false;
    await db.collection('fut_requests').doc(String(docId)).update({ estado });
    return true;
  }

  async function markPasswordResetAttended(docId) {
    if (!(await ensureReady()) || !docId) return false;
    await db.collection('password_reset_requests').doc(String(docId)).update({ status: 'ATENDIDO' });
    return true;
  }

  async function deleteFut(docId) {
    if (!(await ensureReady()) || !docId) return false;
    await db.collection('fut_requests').doc(String(docId)).delete();
    return true;
  }

  async function deleteUnresolved(docId) {
    if (!(await ensureReady()) || !docId) return false;
    await db.collection('unresolved_queries').doc(String(docId)).delete();
    return true;
  }

  async function updateUserProfile(uid, updates) {
    if (!(await ensureReady()) || !uid) return false;
    const safeUpdates = {};
    ['full_name', 'role', 'dni', 'phone', 'career', 'avatar', 'status', 'username'].forEach((k) => {
      if (updates[k] !== undefined) safeUpdates[k] = updates[k];
    });
    safeUpdates.updated_at = new Date().toISOString();
    await db.collection('users').doc(String(uid)).set(safeUpdates, { merge: true });
    return true;
  }

  async function deleteUserProfile(uid) {
    if (!(await ensureReady()) || !uid) return false;
    await db.collection('users').doc(String(uid)).delete();
    return true;
  }

  async function logAudit(userEmail, action, details) {
    if (!(await ensureReady()) || !auth || !auth.currentUser) return false;
    try {
      await db.collection('audit_logs').add({
        user_email: String(userEmail || auth.currentUser.email || 'SISTEMA').slice(0, 120),
        action: String(action || 'EVENTO').slice(0, 60),
        details: String(details || '').slice(0, 500),
        ip_origin: 'Firebase Cloud',
        created_at: new Date().toISOString(),
        createdAtMs: Date.now()
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  async function clearCollectionDocs(collectionName) {
    if (!(await ensureReady())) return 0;
    let totalDeleted = 0;
    while (true) {
      const snap = await db.collection(collectionName).limit(350).get();
      if (snap.empty) break;
      const batch = db.batch();
      snap.docs.forEach(docSnap => batch.delete(docSnap.ref));
      await batch.commit();
      totalDeleted += snap.size;
      if (snap.size < 350) break;
    }
    return totalDeleted;
  }

  async function factoryHandoverResetCloud() {
    if (!(await ensureReady()) || !auth || !auth.currentUser) return { ok: false };
    const collectionsToClear = [
      'fut_requests',
      'telemetry_events',
      'unresolved_queries',
      'announcements',
      'custom_faqs',
      'audit_logs',
      'password_reset_requests'
    ];
    for (const col of collectionsToClear) {
      await clearCollectionDocs(col).catch(() => {});
    }
    await logAudit(
      auth.currentUser.email || 'SISTEMA',
      'ENTREGA_PRODUCCION_CERO',
      'Nube Cloud Firestore reiniciada a 0 como nueva para entrega oficial (conservando cuentas oficiales).'
    );
    return { ok: true };
  }

  globalScope.HercarCloud = {
    FIREBASE_CONFIG,
    init,
    getStatusInfo,
    resolveEmailIdentifier,
    isInstitutionalEmail,
    loadPublicContent,
    submitFutRequest,
    submitUnresolvedQuery,
    recordTelemetry,
    getPublicGovernancePolicy,
    signInWithEmail,
    signInWithGoogleWorkspace,
    registerStaffAccount,
    createStaffUserFromAdmin,
    sendRealPasswordResetEmail,
    verifyCurrentFirebaseSession,
    signOut,
    subscribeAdminDashboard,
    stopSubscriptions,
    saveAnnouncement,
    deleteAnnouncement,
    saveCustomFaq,
    deleteCustomFaq,
    updateFutStatus,
    markPasswordResetAttended,
    deleteFut,
    deleteUnresolved,
    updateUserProfile,
    deleteUserProfile,
    logAudit,
    clearCollectionDocs,
    factoryHandoverResetCloud
  };
})(typeof window !== 'undefined' ? window : globalThis);
