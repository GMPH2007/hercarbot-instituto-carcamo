/**
 * BASE DE CONOCIMIENTO INSTITUCIONAL ULTRA COMPLETA Y CONECTADA
 * IESTP "HERMANOS CÁRCAMO" - PAITA, PIURA
 * Incluye Comunicados Oficiales 2026, Avisos en Drive, 4 Carreras con Mallas,
 * TUPA de Trámites, Admisión, Pagos, Prácticas EFSRT, Becas y Contacto.
 */

const COMUNICADOS_OFICIALES = [
  {
    id: 'comunicado-admision-ordinario-2026',
    titulo: 'Resultados Oficiales y Cuadro de Mérito: Examen Ordinario de Admisión 2026',
    fecha: 'Marzo 2026 — Publicación Oficial',
    importante: true,
    resumen: 'Publicación oficial del Cuadro de Méritos General con los postulantes que alcanzaron vacante en los 4 programas de estudio: Computación e Informática, Administración de Negocios Internacionales, Contabilidad y Desarrollo Pesquero y Acuícola.',
    enlaceDrive: 'https://drive.google.com/file/d/1tbEWl2oBRglGp9QWx012TIE66yYBS1VN/view?usp=drive_link',
    enlacePlataforma: 'https://sistema.ieshercar.edu.pe/acceso',
    indicaciones: 'Los ingresantes deben acercarse a Secretaría Académica portando DNI original y voucher de matrícula validado para recoger su Constancia Oficial de Ingreso e iniciar su registro de asignaturas.'
  },
  {
    id: 'comunicado-cepre-2026',
    titulo: 'Comunicado: Academia CEPRE-HERCAR 2026 (Resultados Finales e Ingreso Directo)',
    fecha: 'Publicación Oficial 2026',
    importante: true,
    resumen: 'Se publicaron los Resultados Finales del Cuadro de Mérito de la Academia CEPRE-HERCAR con los postulantes que obtuvieron vacante de Ingreso Directo a las 4 carreras profesionales técnicas.',
    enlaceDrive: 'https://drive.google.com/file/d/1tbEWl2oBRglGp9QWx012TIE66yYBS1VN/view?usp=drive_link',
    indicaciones: 'Los ingresantes por CEPRE deben presentar sus certificados de estudios y DNI en Secretaría para la emisión de su constancia de ingreso directo y proceder con su matrícula oficial.'
  },
  {
    id: 'comunicado-becas-pronabec-2026',
    titulo: 'Convocatoria Becas PRONABEC 2026: Beca 18 y Beca Continuidad de Estudios',
    fecha: 'Convocatoria Nacional 2026',
    importante: true,
    resumen: 'El IESTP Hermanos Cárcamo como instituto tecnológico público licenciable orienta la postulación a las becas integrales del Estado peruano para estudiantes de alto rendimiento y condición SISFOH.',
    enlacePlataforma: 'https://ieshercar.edu.pe/',
    indicaciones: 'Beneficios otorgados por el Estado: laptop, subvención económica mensual para alimentación y movilidad local, materiales de estudio y titulación costo cero. Asesoría presencial en la Oficina de Bienestar Estudiantil.'
  },
  {
    id: 'comunicado-calendario-2026',
    titulo: 'Calendario Académico Oficial: Semestre Lectivo 2026-I',
    fecha: 'Aprobado por Dirección General',
    importante: false,
    resumen: 'Cronograma oficial de actividades pedagógicas del semestre 2026-I: Inicio de clases lectivas el Lunes 31 de Marzo de 2026. Evaluaciones de progreso continuo, semana de exámenes de medio ciclo y cierre de actas.',
    enlacePlataforma: 'https://sistema.ieshercar.edu.pe/acceso',
    indicaciones: 'Revisa las 18 semanas lectivas en el Sistema Académico Institucional (sistema.ieshercar.edu.pe). Recuerda que el límite máximo de inasistencias es del 30% para no desaprobar por DPI.'
  },
  {
    id: 'comunicado-pagos-video',
    titulo: 'Video Instructivo Oficial: Sistema de Registro de Pagos (Banco de la Nación)',
    fecha: 'Vigente para el Periodo 2026',
    importante: true,
    resumen: 'Tutorial oficial paso a paso para que estudiantes y postulantes de Computación e Informática, ANI, CONTA y DPA registren sus comprobantes de depósito del Banco de la Nación en la plataforma oficial.',
    enlaceDrive: 'https://drive.google.com/file/d/1kYBJhVXOqO7BoQUpMZmYs-1E59gIUV9h/view?usp=sharing',
    enlacePlataforma: 'https://pagos.ieshercar.edu.pe/',
    indicaciones: 'Verifica que el número de operación, fecha e importe del voucher sean claramente legibles para que Tesorería valide en 24 a 48 horas hábiles.'
  },
  {
    id: 'comunicado-matricula-2026',
    titulo: 'Proceso de Matrícula y Ratificación Semestral en el Sistema Institucional',
    fecha: 'Cronograma Académico 2026',
    importante: false,
    resumen: 'Apertura de la matrícula a través del Sistema Académico Institucional (sistema.ieshercar.edu.pe) para alumnos regulares e ingresantes a las 4 carreras técnicas.',
    enlacePlataforma: 'https://sistema.ieshercar.edu.pe/acceso',
    indicaciones: 'Realizar el pago presencialmente en ventanilla del Banco de la Nación (Cta. Cte. 00-638-002361 para matrícula/trámites o 00-638-025736 para Inglés — no se paga en Págalo.pe ni agentes). Luego registrar el voucher en pagos.ieshercar.edu.pe y entregar las copias en Tesorería y Secretaría.'
  },
  {
    id: 'comunicado-bolsa-trabajo-puerto',
    titulo: 'Bolsa de Trabajo y Pasantías: Nuevas Plazas en Empresas del Puerto de Paita',
    fecha: 'Convenios Estratégicos 2026',
    importante: false,
    resumen: 'Convocatoria laboral y prácticas preprofesionales con Terminales Portuarios Euroandinos (TPE), empresas conserveras, exportadoras hidrobiológicas, agencias de aduanas y estudios contables de Paita.',
    enlacePlataforma: 'https://ieshercar.edu.pe/registro-tramite/',
    indicaciones: 'Presentar Curriculum Vitae documentado en la Coordinación de Empleabilidad o registrar solicitud por Mesa de Partes Virtual indicando programa de estudios y promedio ponderado.'
  },
  {
    id: 'comunicado-carne-minedu',
    titulo: 'Emisión de Carné de Educación Superior MINEDU (Medio Pasaje Oficial)',
    fecha: 'Convocatoria MINEDU 2026',
    importante: false,
    resumen: 'Trámite del carné oficial emitido por el Ministerio de Educación para el beneficio de medio pasaje en el transporte público urbano e interurbano según Ley N° 26271.',
    indicaciones: 'Estar formalmente matriculado en el semestre en curso, entregar fotografía digital tamaño carnet a color con fondo blanco y abonar la tasa oficial en el Banco de la Nación.'
  },
  {
    id: 'comunicado-practicas-efsrt',
    titulo: 'Experiencias Formativas en Situaciones Reales de Trabajo (EFSRT)',
    fecha: 'Prácticas Preprofesionales Modulares',
    importante: false,
    resumen: 'Requisitos y presentación de cartas de presentación y constancias de prácticas en empresas pesqueras, agencias de aduanas, terminales portuarios y estudios contables de Paita.',
    indicaciones: 'Cumplir con un mínimo de 240 a 300 horas de prácticas por cada módulo formativo para la obtención del Certificado Modular progresivo.'
  },
  {
    id: 'comunicado-bienestar-psicologia',
    titulo: 'Servicio de Psicopedagogía, Tutoría Integral y Seguro SIS Gratuito',
    fecha: 'Atención Permanente 2026',
    importante: false,
    resumen: 'La Unidad de Bienestar Estudiantil brinda atención psicológica gratuita, orientación vocacional, talleres de nivelación académica, soporte emocional y afiliación activa al SIS.',
    enlacePlataforma: 'https://ieshercar.edu.pe/',
    indicaciones: 'Horario de atención: Lunes a Viernes de 8:00 a.m. a 1:00 p.m. en el campus de Paita Alta. Para afiliarte al Seguro Integral de Salud presenta tu copia de DNI en el Tópico Médico.'
  },
  {
    id: 'comunicado-seminario-tecnologico',
    titulo: 'Jornada de Actualización Tecnológica y Seminario de Innovación Portuaria 2026',
    fecha: 'Capacitación Extracurricular',
    importante: false,
    resumen: 'Ciclo de conferencias y talleres prácticos en Inteligencia Artificial aplicada a la productividad, Ciberseguridad, Gestión Aduanera en la Ventanilla Única de Comercio Exterior (VUCE) y Tributación SUNAT.',
    enlacePlataforma: 'https://ieshercar.edu.pe/',
    indicaciones: 'Abierto para estudiantes de los 4 programas de estudio. Se otorgará certificación institucional oficial con valor extracurricular a quienes cumplan con el 100% de asistencia.'
  },
  {
    id: 'comunicado-aniversario-39',
    titulo: '39° Aniversario de Fundación Institucional del IESTP Hermanos Cárcamo (1987 - 2026)',
    fecha: 'Celebración Institucional 2026',
    importante: true,
    resumen: 'Conmemoración de 39 años formando a los mejores profesionales técnicos de Paita y la macro región norte. Se desarrollarán actividades protocolares, pasacalles cívicos, campeonatos deportivos y feria de proyectos de titulación.',
    enlacePlataforma: 'https://ieshercar.edu.pe/',
    indicaciones: 'Participan las 4 carreras: Computación e Informática, Administración de Negocios Internacionales, Contabilidad y Desarrollo Pesquero y Acuícola. Habrá premiación especial para los mejores proyectos modulares e iniciativas de emprendimiento regional.'
  },
  {
    id: 'comunicado-convalidacion-universitaria',
    titulo: 'Convenios de Articulación y Convalidación Universitaria para Egresados Titulados',
    fecha: 'Oportunidad de Complementación Profesional',
    importante: true,
    resumen: 'Convenios estratégicos para que nuestros titulados convaliden sus 3 años de formación modular y obtengan el Grado de Bachiller e Ingeniería o Licenciatura universitaria en menor tiempo.',
    enlacePlataforma: 'https://ieshercar.edu.pe/registro-tramite/',
    indicaciones: 'Aplica para Computación e Informática (Ingeniería de Sistemas / Informática), Administración de Negocios Internacionales (Administración / Comercio Exterior), Contabilidad (Contabilidad y Finanzas) y Desarrollo Pesquero y Acuícola (Ingeniería Pesquera/Acuícola). Solicita tu Carta de Presentación en Secretaría General.'
  },
  {
    id: 'comunicado-feria-innovacion-paita',
    titulo: 'Feria Tecnológica, Productiva y de Negocios "Paita Innova 2026"',
    fecha: 'Exposición Anual de Proyectos',
    importante: false,
    resumen: 'Encuentro donde los estudiantes presentan prototipos de software, sistemas web, planes de exportación con el puerto, consultorías tributarias a mypes y alimentos innovadores con recursos marinos locales.',
    enlacePlataforma: 'https://ieshercar.edu.pe/',
    indicaciones: 'Presencia de empresarios del Terminal Portuario Euroandinos, plantas pesqueras y cámaras de comercio de Piura para reclutamiento directo de talentos e inserción laboral inmediata.'
  }
];

const INSTITUTO_LINKS = {
  webPrincipal: 'https://ieshercar.edu.pe/',
  mesaPartesVirtual: 'https://sistema.ieshercar.edu.pe/registro-tramite/',
  sistemaInstitucional: 'https://sistema.ieshercar.edu.pe/acceso',
  sistemaPagos: 'https://pagos.ieshercar.edu.pe/',
  aulaVirtual: 'https://aula.ieshercar.edu.pe/',
  bolsaLaboral: 'https://bolsalaboral.ieshercar.edu.pe/',
  bibliotecaVirtual: 'https://biblioteca.ieshercar.edu.pe/',
  bibliotecaLatina: 'https://iestphercar.bibliotecalatina.com/login',
  admisionCicloCero: 'https://ieshercar.edu.pe/Tramites/Admision-Ciclo_Cero/',
  becasPronabec: 'https://ieshercar.edu.pe/Informacion_Academica/Becas/becas.php',
  videoPagosDrive: 'https://drive.google.com/file/d/1kYBJhVXOqO7BoQUpMZmYs-1E59gIUV9h/view?usp=sharing',
  resultadosCepreDrive: 'https://drive.google.com/file/d/1tbEWl2oBRglGp9QWx012TIE66yYBS1VN/view?usp=drive_link',
  facebookOficial: 'https://web.facebook.com/iestphercar.edu.pe',
  youtubeOficial: 'https://www.youtube.com/@ieshercar',
  whatsappInformes: 'https://wa.me/51969100257?text=Hola,%20quisiera%20informacion%20del%20IESTP%20Hermanos%20Carcamo',
  mapsUbicacion: 'https://maps.google.com/?q=IESTP+Hermanos+Carcamo+Paita'
};

const INSTITUTO_DETALLE = {
  nombre: 'Instituto de Educación Superior Tecnológico Público "Hermanos Cárcamo"',
  nombreCorto: 'IESTP Hermanos Cárcamo',
  siglas: 'IESTP HERCAR',
  lema: 'Formando Profesionales y Construyendo Oportunidades',
  tipo: 'Institución Pública de Educación Superior Tecnológica (Educación Gratuita - MINEDU)',
  creacion: {
    resolucionCreacion: 'Resolución Ministerial N.° 232-87-ED (09 de mayo de 1987)',
    resolucionRevalidacion: 'Resolución Directoral N.° 0528-2006-ED',
    trayectoria: 'Más de 38 años de trayectoria formando profesionales técnicos para el desarrollo de Paita y el país'
  },
  mision: 'Institución educativa de nivel superior que forma profesionales técnicos competitivos, íntegros, con sentido crítico y social, que responden a las demandas del contexto local, regional, nacional y global, contribuyendo a la mejora de la calidad y desarrollo de nuestra sociedad, con valores, inclusión y sostenibilidad ambiental.',
  vision: 'Al 2032, ser una institución educativa licenciada, líder en la formación tecnológica integral, con programas de estudio que responden a los desafíos de la sociedad, promoviendo la calidad educativa, inclusión, medio ambiente, emprendimiento, innovación, relacionando la oferta formativa con la demanda laboral, en un contexto local, regional, nacional y global.',
  valores: ['Puntualidad', 'Honestidad', 'Respeto', 'Trabajo en Equipo', 'Compromiso', 'Ética'],
  autoridades: {
    director: 'Econ. Adolfo Zeta Pazo',
    cargoDirector: 'Director General',
    jefeAcademico: 'Lic. Juan García Reto',
    cargoAcademico: 'Jefe de Unidad Académica',
    jefeAdministrativo: 'CPC Edson Maza',
    cargoAdministrativo: 'Jefe de Unidad Administrativa'
  },
  ubicacion: {
    direccion: 'Av. Miguel Grau – Urb. El Parque Mz. A Lt. 01, Paita Alta, Piura',
    referencia: 'Av. Miguel Grau . Urb. El Parque - Mz. A - Lote 01 - Paita',
    horario: 'Lunes a Viernes de 8:00 a.m. a 3:00 p.m. (Horario continuo)'
  },
  contacto: {
    telefonoFijo: '(073) 640152',
    celularWhatsApp: '+51 969 100 257',
    correoGeneral: 'ieshercar@ieshercar.edu.pe',
    correoTramites: 'tramitesiestphermanoscarcamo@gmail.com',
    correoSecretaria: 'secretaria@ieshercar.edu.pe'
  },
  bancoNacion: {
    banco: 'Banco de la Nación del Perú',
    titular: 'IESTP Hermanos Cárcamo - Paita',
    cuentaCorriente: '00-638-002361',
    cuentaPrincipal: '00-638-002361',
    cuentaIngles: '00-638-025736',
    canalPago: 'Únicamente presencial en ventanilla del Banco de la Nación (indicando DNI y nombres completos del estudiante). No se aceptan pagos por Págalo.pe ni en agentes.'
  }
};

/**
 * Obtiene todos los comunicados combinando los oficiales predeterminados
 * con los comunicados dinámicos publicados desde el Panel Administrativo.
 */
function getInstitutionalAnnouncements() {
  let custom = [];
  try {
    const raw = localStorage.getItem('hercarbot_custom_announcements');
    if (raw) custom = JSON.parse(raw);
  } catch (e) {}
  return [...custom, ...COMUNICADOS_OFICIALES];
}

const CARRERAS_COMPLETAS = [
  {
    id: 'apsti',
    codigo: 'CI',
    nombre: 'Computación e Informática',
    nombreCorto: 'Computación e Informática',
    duracion: '3 años (6 semestres académicos / 120 créditos)',
    modalidad: 'Presencial - 100% Gratuito',
    titulo: 'Profesional Técnico en Computación e Informática (A Nombre de la Nación)',
    perfilEgreso: 'Especialista en diseño y administración de infraestructura de TI, servidores Linux/Windows, redes de comunicación, desarrollo de software web y móvil, bases de datos SQL/NoSQL y servicios de computación en la nube (Cloud) con ciberseguridad.',
    modulos: [
      {
        modulo: 'Módulo I: Mantenimiento de Equipos, Soporte Técnico y Redes de Cómputo',
        certificacion: 'Certificado Modular I - Especialista en Soporte TI y Redes',
        semestres: [
          { ciclo: 'I Semestre', cursos: ['Organización y Arquitectura del Computador', 'Sistemas Operativos Monousuario/Multiusuario', 'Ofimática Profesional Avanzada', 'Lógica y Algoritmos de Programación', 'Comunicación y Redacción Técnica', 'Matemática Aplicada'] },
          { ciclo: 'II Semestre', cursos: ['Mantenimiento y Reparación de Hardware', 'Redes de Datos I (Cableado y TCP/IP)', 'Fundamentos de Bases de Datos', 'Inglés Técnico I', 'Ética Profesional', 'Prácticas Preprofesionales EFSRT I'] }
        ]
      },
      {
        modulo: 'Módulo II: Desarrollo de Software y Administración de Bases de Datos',
        certificacion: 'Certificado Modular II - Desarrollador Web y Gestor de BD',
        semestres: [
          { ciclo: 'III Semestre', cursos: ['Modelado de Bases de Datos (MySQL / SQL Server)', 'Programación Orientada a Objetos', 'Desarrollo Web Frontend (HTML5, CSS3, JavaScript, React)', 'Ingeniería de Requerimientos', 'Metodologías Ágiles (Scrum)', 'Inglés Técnico II'] },
          { ciclo: 'IV Semestre', cursos: ['Desarrollo Web Backend (Node.js / Python / PHP)', 'Desarrollo de Aplicaciones Móviles (Android / Flutter)', 'Optimización y Seguridad de Bases de Datos', 'Taller de Programación Empresarial', 'Innovación y Emprendimiento', 'Prácticas Preprofesionales EFSRT II'] }
        ]
      },
      {
        modulo: 'Módulo III: Administración de Plataformas y Servicios Cloud',
        certificacion: 'Certificado Modular III - Administrador de Redes y Servidores Cloud',
        semestres: [
          { ciclo: 'V Semestre', cursos: ['Servidores Linux (Ubuntu / RedHat)', 'Windows Server y Active Directory', 'Ciberseguridad y Auditoría TI', 'Cloud Computing (AWS / Azure / GCP)', 'Enrutamiento y Conmutación de Redes (Cisco CCNA)', 'Proyecto de Innovación I'] },
          { ciclo: 'VI Semestre', cursos: ['Seguridad de la Información y Hacking Ético', 'DevOps y Automatización', 'Gestión de Servicios TI (ITIL)', 'Integración de Plataformas y APIs', 'Proyecto de Titulación II', 'Prácticas Preprofesionales EFSRT III'] }
        ]
      }
    ],
    campoLaboral: [
      'Empresas pesqueras, agroindustriales y terminales portuarios de Paita administrando redes y sistemas',
      'Desarrollador de software web, aplicaciones móviles y bases de datos para empresas privadas y públicas',
      'Administrador de servidores en la nube y soporte de ciberseguridad',
      'Bancos, Cajas de Ahorro (Caja Piura, Caja Sullana) y empresas de telecomunicaciones',
      'Emprendimiento propio en consultoría digital, soporte técnico y desarrollo de software'
    ],
    color: '#0d6efd',
    icono: 'bi-laptop-fill',
    imagen: 'assets/img/apsti.webp'
  },
  {
    id: 'ani',
    codigo: 'ANI',
    nombre: 'Administración de Negocios Internacionales',
    nombreCorto: 'Negocios Internacionales & Comercio Exterior',
    duracion: '3 años (6 semestres académicos / 120 créditos)',
    modalidad: 'Presencial - 100% Gratuito',
    titulo: 'Profesional Técnico en Administración de Negocios Internacionales (A Nombre de la Nación)',
    perfilEgreso: 'Experto en operaciones de exportación e importación, gestión de agencias de aduanas, logística portuaria y de transporte marítimo en el Puerto de Paita, aranceles, incoterms, financiamiento y negocios globales.',
    modulos: [
      {
        modulo: 'Módulo I: Gestión Comercial y Administrativa de Negocios',
        certificacion: 'Certificado Modular I - Asistente Administrativo Comercial',
        semestres: [
          { ciclo: 'I Semestre', cursos: ['Fundamentos de Administración y Gestión Empresarial', 'Marketing Internacional y Ventas', 'Matemática Financiera y Estadística', 'Documentación Mercantil y Contratos', 'Herramientas Digitales para Negocios', 'Comunicación Empresarial'] },
          { ciclo: 'II Semestre', cursos: ['Contabilidad y Costos de Comercio Exterior', 'Comportamiento del Consumidor Global', 'Legislación Comercial y Laboral', 'Inglés Comercial I', 'Gestión del Talento Humano', 'Prácticas Preprofesionales EFSRT I'] }
        ]
      },
      {
        modulo: 'Módulo II: Operatividad Aduanera y Comercio Exterior',
        certificacion: 'Certificado Modular II - Especialista en Operaciones de Aduanas',
        semestres: [
          { ciclo: 'III Semestre', cursos: ['Legislación Aduanera y Ley General de Aduanas', 'Nomenclatura y Clasificación Arancelaria', 'Procedimientos Aduaneros de Importación / Exportación (DAM)', 'Incoterms 2020 y Medios de Pago', 'Inteligencia de Mercados Internacionales', 'Inglés de Negocios II'] },
          { ciclo: 'IV Semestre', cursos: ['Valoración Aduanera y Tributación del Comercio Exterior', 'Envases, Embalajes y Rotulado Internacional', 'Seguros y Transporte Multimodal', 'Trámites VUCE (SENASA, SANIPES, DIGESA)', 'Financiamiento y Cartas de Crédito', 'Prácticas Preprofesionales EFSRT II'] }
        ]
      },
      {
        modulo: 'Módulo III: Logística Internacional y Cadena de Suministro',
        certificacion: 'Certificado Modular III - Gestor de Logística Portuaria e Internacional',
        semestres: [
          { ciclo: 'V Semestre', cursos: ['Operatividad Portuaria en Terminales de Paita (TPE)', 'Distribución Física Internacional (DFI) y Cadena de Frío', 'Gestión de Almacenes y Depósitos Aduaneros', 'Planes de Negocios de Exportación I', 'Seguridad en Comercio Exterior (BASC / OEA)', 'Inglés de Negocios III'] },
          { ciclo: 'VI Semestre', cursos: ['Supply Chain Management (Cadena de Suministro)', 'E-Commerce y Negocios Digitales Globales', 'Tratados de Libre Comercio (TLC) y Mercados Emergentes', 'Proyecto de Titulación Internacional II', 'Auditoría en Comercio Exterior', 'Prácticas Preprofesionales EFSRT III'] }
        ]
      }
    ],
    campoLaboral: [
      'Agencias de Aduana y Agencias Marítimas en Paita, Talara y Piura',
      'Terminales Portuarios Euroandinos (TPE Paita) y operadores logísticos (Ransa, Neptunia, Medlog, etc.)',
      'Empresas exportadoras de pota congelada, uva, mango, banano orgánico, café y cacao',
      'Bancos y entidades financieras en áreas de comercio exterior',
      'Creación de empresas exportadoras o importadoras independientes'
    ],
    color: '#198754',
    icono: 'bi-globe-americas',
    imagen: 'assets/img/ani.webp'
  },
  {
    id: 'conta',
    codigo: 'CONTA',
    nombre: 'Contabilidad',
    nombreCorto: 'Contabilidad & Tributación SUNAT',
    duracion: '3 años (6 semestres académicos / 120 créditos)',
    modalidad: 'Presencial - 100% Gratuito',
    titulo: 'Profesional Técnico en Contabilidad (A Nombre de la Nación)',
    perfilEgreso: 'Profesional capacitado en formulación de estados financieros, liquidación tributaria ante la SUNAT (IGV, Renta, PDT, SIRE), costos para empresas pesqueras e industriales, planillas electrónicas (PLAME) y auditoría contable.',
    modulos: [
      {
        modulo: 'Módulo I: Procesos Contables y Libros Principales',
        certificacion: 'Certificado Modular I - Asistente Contable y de Registros',
        semestres: [
          { ciclo: 'I Semestre', cursos: ['Introducción a la Contabilidad y Plan Contable General Empresarial', 'Documentación Mercantil y Financiera', 'Matemática Financiera y Comercial', 'Ofimática Contable (Excel Intermedio - Avanzado)', 'Legislación Comercial y Societaria', 'Comunicación'] },
          { ciclo: 'II Semestre', cursos: ['Contabilidad General (Libro Diario, Mayor, Inventarios)', 'Libros Auxiliares (Compras, Ventas, Caja y Bancos)', 'Software Contable I (Concar / Siscont)', 'Planillas Electrónicas y Legislación Laboral (PLAME / T-Registro)', 'Ética Contable', 'Prácticas Preprofesionales EFSRT I'] }
        ]
      },
      {
        modulo: 'Módulo II: Costos y Aplicaciones Tributarias SUNAT',
        certificacion: 'Certificado Modular II - Especialista Tributario y de Costos',
        semestres: [
          { ciclo: 'III Semestre', cursos: ['Código Tributario y Sistema Tributario Peruano', 'Impuesto General a las Ventas (IGV) e Impuesto Selectivo al Consumo', 'Contabilidad de Costos I (Materia Prima, Mano de Obra, CIF)', 'Costos por Órdenes y por Procesos', 'Facturación Electrónica y Software Contable II', 'Inglés Técnico Contable I'] },
          { ciclo: 'IV Semestre', cursos: ['Impuesto a la Renta (Regímenes MYPE, General, Especial)', 'Contabilidad de Costos en la Industria Pesquera y Agroindustrial', 'Sistema Integrado de Registros Electrónicos (SIRE - SUNAT)', 'Declaraciones Telemáticas y PDTs', 'Finanzas y Presupuesto Empresarial', 'Prácticas Preprofesionales EFSRT II'] }
        ]
      },
      {
        modulo: 'Módulo III: Estados Financieros, Auditoría y SIAF',
        certificacion: 'Certificado Modular III - Analista de Estados Financieros y Auditoría',
        semestres: [
          { ciclo: 'V Semestre', cursos: ['Formulación de Estados Financieros (Balance General, Estado de Resultados)', 'Normas Internacionales de Información Financiera (NIIF)', 'Contabilidad Gubernamental y Sistema SIAF', 'Análisis de Ratios Financieros', 'Auditoría y Control Interno', 'Proyecto de Innovación I'] },
          { ciclo: 'VI Semestre', cursos: ['Auditoría Tributaria y Financiera Avanzada', 'Peritaje Contable y Judicial', 'Contabilidad de Sociedades y Fusiones', 'Seminario de Actualización Tributaria', 'Proyecto de Titulación Contable II', 'Prácticas Preprofesionales EFSRT III'] }
        ]
      }
    ],
    campoLaboral: [
      'Departamentos contables y de finanzas de empresas pesqueras, industriales y comerciales',
      'Estudios contables y asesorías tributarias independientes',
      'Instituciones financieras, bancos y cajas municipales de Paita y Piura',
      'Entidades públicas (Municipalidad de Paita, UGEL, hospitales) manejando el SIAF',
      'Auditoría interna, liquidación de impuestos SUNAT y consultoría'
    ],
    color: '#6f42c1',
    icono: 'bi-calculator-fill',
    imagen: 'assets/img/contabilidad.webp'
  },
  {
    id: 'dpa',
    codigo: 'DPA',
    nombre: 'Desarrollo Pesquero y Acuícola',
    nombreCorto: 'Pesquería, Acuicultura & Calidad Marina',
    duracion: '3 años (6 semestres académicos / 120 créditos)',
    modalidad: 'Presencial - 100% Gratuito',
    titulo: 'Profesional Técnico en Desarrollo Pesquero y Acuícola (A Nombre de la Nación)',
    perfilEgreso: 'Carrera líder de Paita. Capacita en extracción pesquera responsable, navegación marítima, cultivo acuícola de concha de abanico, langostinos, trucha y tilapia, control de calidad e inocuidad en plantas congeladoras (HACCP, BPM) y gestión ambiental marina.',
    modulos: [
      {
        modulo: 'Módulo I: Extracción, Navegación y Artes de Pesca',
        certificacion: 'Certificado Modular I - Técnico en Operaciones Pesqueras y Navegación',
        semestres: [
          { ciclo: 'I Semestre', cursos: ['Oceanografía, Meteorología y Recursos Marinos de Paita', 'Biología Pesquera y Taxonomía', 'Diseño y Armado de Artes de Pesca (Cerco, Cortina, Arrastre)', 'Navegación Costera, GPS, Radar y Ecosondas', 'Seguridad y Supervivencia en el Mar (Normas OMI/DICAPI)', 'Física Aplicada'] },
          { ciclo: 'II Semestre', cursos: ['Técnicas de Pesca Artesanal e Industrial', 'Manipulación, Conservación y Frío en Embarcación', 'Mantenimiento de Motores Marinos', 'Legislación Pesquera, Vedas y Cuotas (PRODUCE / IMARPE)', 'Preservación del Ecosistema Marino', 'Prácticas Preprofesionales EFSRT I'] }
        ]
      },
      {
        modulo: 'Módulo II: Producción Acuícola y Cultivo de Especies',
        certificacion: 'Certificado Modular II - Especialista en Acuicultura Continental y Marina',
        semestres: [
          { ciclo: 'III Semestre', cursos: ['Biología de Especies Cultivables', 'Diseño de Estanques y Jaulas Flotantes', 'Calidad de Agua y Parámetros Físico-Químicos', 'Cultivo de Concha de Abanico en Bahía de Sechura / Paita', 'Cultivo de Langostinos en Estanques', 'Inglés Técnico Pesquero I'] },
          { ciclo: 'IV Semestre', cursos: ['Cultivo de Peces (Tilapia, Trucha, Paiche, Corvina)', 'Nutrición y Dietas Acuícolas', 'Sanidad Acuícola y Control de Patologías', 'Producción de Fitoplancton y Zooplancton (Alimento Vivo)', 'Gestión Económica de Granjas Acuícolas', 'Prácticas Preprofesionales EFSRT II'] }
        ]
      },
      {
        modulo: 'Módulo III: Procesamiento, Calidad HACCP y Gestión Ambiental',
        certificacion: 'Certificado Modular III - Gestor de Calidad en Plantas Pesqueras y Medio Ambiente',
        semestres: [
          { ciclo: 'V Semestre', cursos: ['Tecnología de Congelado de Pota, Pescado y Mariscos', 'Tecnología de Conservas y Enlatados', 'Tecnología de Harina y Aceite de Pescado', 'Microbiología de Alimentos Marinos', 'Buenas Prácticas de Manufactura (BPM) y PHS', 'Proyecto de Innovación Pesquera I'] },
          { ciclo: 'VI Semestre', cursos: ['Sistema de Calidad e Inocuidad HACCP', 'Auditorías Sanitarias (SANIPES, BRC, FDA, IFS)', 'Tratamiento de Efluentes y Residuos Pesqueros', 'Gestión de Impacto Ambiental Marino', 'Proyecto de Titulación Pesquero II', 'Prácticas Preprofesionales EFSRT III'] }
        ]
      }
    ],
    campoLaboral: [
      'Plantas congeladoras, conserveras y harineras de Paita, Sechura, Pisco y Chimbote en control de calidad y producción',
      'Laboratorios de control sanitario e inocuidad hidrobiológica (SANIPES, CERPER, SGS)',
      'Centros de cultivo acuícola de concha de abanico, langostinos y peces marinos',
      'Embarcaciones de pesca artesanal e industrial como oficial o patrón de navegación',
      'Organismos públicos de fiscalización e investigación: IMARPE, PRODUCE, SANIPES, DICAPI'
    ],
    color: '#0dcaf0',
    icono: 'bi-water',
    imagen: 'assets/img/dpa.webp'
  }
];

const GUIA_TRAMITES_TUPA = [
  {
    id: 'tramite-matricula',
    nombre: 'Matrícula Ordinaria para Ingresantes y Regulares (TUPA Ítem 30)',
    categoria: 'Académico',
    cuentaBN: '00-638-002361',
    costo: 'S/ 250.00 (Ventanilla Banco de la Nación - Cta. Cte. N° 00-638-002361)',
    plazo: 'Inmediato tras validación en Tesorería y registro en Secretaría Académica',
    paraQueSirve: 'Sirve para acreditar formalmente tu condición de estudiante activo en el semestre (I al VI ciclo), reservar tu vacante, habilitar tu registro de notas en el Sistema Académico, acceder al Aula Virtual y postular al Carné MINEDU de medio pasaje.',
    requisitos: [
      'Pago de S/ 250.00 ÚNICAMENTE en ventanilla del Banco de la Nación (Cta. Cte. N° 00-638-002361), indicando DNI y nombres completos del estudiante (no se paga en Págalo.pe ni agentes)',
      'Registro del voucher en https://pagos.ieshercar.edu.pe/ para generar la boleta electrónica',
      'Presentación del voucher original + 3 copias de la boleta en Tesorería para sellado y firma',
      'Entrega de 1 copia sellada y firmada en Secretaría Académica y selección de unidades didácticas en sistema.ieshercar.edu.pe'
    ],
    pasos: [
      'Pagar S/ 250.00 en ventanilla del Banco de la Nación a la Cta. Cte. N° 00-638-002361 indicando DNI y nombres del estudiante (no en Págalo.pe ni agentes).',
      'Registrar el voucher en https://pagos.ieshercar.edu.pe/ para generar tu boleta electrónica.',
      'Presentar el voucher original y 3 copias de la boleta en Tesorería del instituto para su sellado.',
      'Entregar 1 copia sellada y firmada en Secretaría Académica.',
      'Ingresar a https://sistema.ieshercar.edu.pe/acceso con tu DNI y descargar tu Ficha Oficial de Matrícula.'
    ]
  },
  {
    id: 'tramite-admision',
    nombre: 'Derecho de Examen de Admisión (TUPA Ítem 42)',
    categoria: 'Admisión',
    cuentaBN: '00-638-002361',
    costo: 'S/ 200.00 (Ventanilla Banco de la Nación - Cta. Cte. N° 00-638-002361)',
    plazo: 'Inscripción inmediata durante convocatoria oficial de Admisión',
    paraQueSirve: 'Sirve para inscribirte oficialmente como postulante al Examen Ordinario de Admisión o Exonerados y acceder al derecho de evaluación para obtener una vacante de estudio público sin mensualidades en cualquiera de las 4 carreras técnicas.',
    requisitos: [
      'Pago de S/ 200.00 en ventanilla del Banco de la Nación (Cta. Cte. N° 00-638-002361) y boleta en pagos.ieshercar.edu.pe',
      'Certificado Oficial de Estudios Secundarios (de 1° a 5° de secundaria con código QR MINEDU)',
      'Partida de nacimiento original y copia simple de DNI vigente',
      '2 fotografías recientes tamaño carné a color en fondo blanco'
    ],
    pasos: [
      'Abonar S/ 200.00 en ventanilla del Banco de la Nación a la Cta. Cte. N° 00-638-002361.',
      'Registrar el voucher en pagos.ieshercar.edu.pe para obtener la boleta electrónica.',
      'Presentar la carpeta de postulante en Secretaría / Comisión de Admisión y recoger tu carné de postulante.'
    ]
  },
  {
    id: 'tramite-certificado-modular',
    nombre: 'Certificado Modular PPP / EFSRT (TUPA Ítem 5)',
    categoria: 'Certificaciones',
    cuentaBN: '00-638-002361',
    costo: 'S/ 25.00 por módulo (TUPA Oficial — Carpeta EFSRT adicional: S/ 20.00)',
    plazo: '7 a 10 días hábiles (Emisión con firma de Dirección y Jefatura Académica)',
    paraQueSirve: 'Sirve para acreditar ante cualquier empresa pública o privada que ya dominas un bloque técnico completo de tu carrera (Módulo I, II o III) y trabajar formalmente como técnico auxiliar/asistente incluso antes de terminar los 3 años; además es requisito indispensable para el Examen de Suficiencia y el Título.',
    requisitos: [
      'Haber aprobado el 100% de las unidades didácticas del Módulo I, II o III',
      'Haber adquirido la Carpeta de EFSRT (S/ 20.00 - Ítem 2) y contar con constancia aprobatoria de prácticas preprofesionales',
      'Voucher de S/ 25.00 en ventanilla BN (Cta. Cte. N° 00-638-002361) validado en pagos.ieshercar.edu.pe',
      'FUT dirigido a Dirección solicitando el Certificado Modular respectivo'
    ],
    pasos: [
      'Verificar en el Sistema Académico que todas las notas del módulo estén aprobadas (nota mínima 13).',
      'Abonar S/ 25.00 en ventanilla del Banco de la Nación (Cta. Cte. N° 00-638-002361) y registrar en pagos.ieshercar.edu.pe.',
      'Presentar FUT y constancia de prácticas EFSRT por Mesa de Partes.',
      'Secretaría Académica emite el Certificado Modular oficial con valor curricular MINEDU.'
    ]
  },
  {
    id: 'tramite-suficiencia-profesional',
    nombre: 'Examen de Suficiencia Profesional (TUPA Ítems 25 y 26)',
    categoria: 'Titulación',
    cuentaBN: '00-638-002361',
    costo: 'S/ 200.00 primera opción (incluye actas) · Segunda opción: S/ 100.00 (Cta. 00-638-002361)',
    plazo: 'Según cronograma de coordinación de programa de estudios (expediente foliado)',
    paraQueSirve: 'Sirve como modalidad oficial de evaluación teórico-práctica integral para egresados que buscan aprobar el requisito de titulación profesional demostrando las competencias de los 3 módulos de su carrera ante jurado calificador.',
    requisitos: [
      '1. Solicitud dirigida al Director General, pidiendo programar el Examen de Suficiencia Profesional cumpliendo con todos los requisitos',
      '2. Copia a color de la Constancia de No Adeudar (TUPA Ítem 10: S/ 15.00)',
      '3. Copia a color de DNI',
      '4. Copia a color de ambos lados de los tres (03) Certificados Modulares',
      '5. Copia a color de ambos lados del Certificado de Actualización según carrera profesional (Sólo para egresados del 2021 hacia atrás)',
      '6. Copia a color de ambos lados del Curso de Inglés Básico',
      '7. Boleta electrónica de pago y copia sellada por el área de Tesorería por derecho de Examen de Suficiencia (S/. 200.00 primera opción / S/. 100.00 segunda opción — Cta. Cte. N° 00-638-002361 en Banco de la Nación)',
      'Presentar todo el expediente debidamente FOLIADO ante el Coordinador de su Programa de Estudios'
    ],
    pasos: [
      'Pagar S/ 200.00 en ventanilla del Banco de la Nación a la Cta. Cte. N° 00-638-002361 y generar tu boleta electrónica en pagos.ieshercar.edu.pe.',
      'Sellar la copia de tu boleta electrónica en el área de Tesorería del instituto.',
      'Reunir los 7 documentos requeridos en copia a color por ambos lados según corresponda y FOLIAR todo el expediente.',
      'Coordinar la fecha y gestión directamente con el Coordinador de tu Programa de Estudios.'
    ]
  },
  {
    id: 'tramite-sustentacion-proyecto',
    nombre: 'Sustentación de Trabajo de Aplicación Profesional (TUPA Ítem 38)',
    categoria: 'Titulación',
    cuentaBN: '00-638-002361',
    costo: 'S/ 200.00 (Ventanilla Banco de la Nación - Cta. Cte. N° 00-638-002361)',
    plazo: 'Según cronograma de jurado evaluador y Unidad Académica',
    paraQueSirve: 'Sirve para presentar y sustentar un proyecto productivo, tecnológico o de innovación desarrollado en tu especialidad como modalidad alternativa de titulación profesional técnica.',
    requisitos: [
      'Ejemplares del Trabajo de Aplicación Profesional aprobados por el asesor y coordinador de carrera',
      'Voucher de S/ 200.00 en ventanilla BN (Cta. 00-638-002361) y boleta sellada por Tesorería',
      '3 Certificados Modulares, Constancia de No Adeudar y FUT dirigido al Director General'
    ],
    pasos: [
      'Obtener visto bueno metodológico y técnico de tu asesor de proyecto.',
      'Abonar S/ 200.00 en Banco de la Nación (Cta. 00-638-002361) y registrar en pagos.ieshercar.edu.pe.',
      'Presentar expediente y ejemplares ante Secretaría Académica para programación de fecha de sustentación.'
    ]
  },
  {
    id: 'tramite-titulacion',
    nombre: 'Trámite de Título Profesional Técnico a Nombre de la Nación (TUPA Ítems 19 y 27)',
    categoria: 'Titulación',
    cuentaBN: '00-638-002361',
    costo: 'Formato de Título: S/ 60.00 + Derecho de Titulación: S/ 100.00 (+ Ficha de Actividades S/ 12.00 si eres del Sistema Tradicional <= 2008)',
    plazo: 'Según trámite oficial MINEDU (Presentación foliada en folder A/4 + sobre manila A4)',
    paraQueSirve: 'Sirve para obtener el diploma oficial de Profesional Técnico a Nombre de la Nación registrado en el MINEDU, indispensable para colegiarse/habilitarse laboralmente, postular a concursos públicos del Estado (CAS/728), ascensos salariales o convalidar con universidades.',
    requisitos: [
      'Presentación del expediente: Documentación debidamente FOLIADA, en Folder A/4 y acompañada de un Sobre Manila A4',
      '1. Solicitud dirigida al Director General, solicitando obtención de Título Profesional',
      '2. Certificado de Estudios de Educación Secundaria (Original firmado por Director de I.E. con código virtual de verificación y código QR)',
      '3. Certificado de Estudios de Educación Superior (Original)',
      '4. Partida de Nacimiento (Original actualizada)',
      '5. DNI Legalizado: Copia a color de DNI legalizada por Notario (totalmente nítida en nombre completo, fecha de nacimiento y número de DNI)',
      '6. Fotografías: Dos (02) fotografías tamaño pasaporte (fondo blanco, revelada no impresa, vestimenta formal, sin accesorios)',
      '7. Inglés Básico: Copia a color de Certificado de Inglés Básico',
      '8. Pago por Formato y Caligrafiado de Título: Boleta electrónica original y 1 copia sellada por Tesorería (S/ 60.00 — TUPA Ítem 27 — Cta. 00-638-002361)',
      '9. Pago por Derecho de Titulación: Boleta electrónica original y 1 copia sellada por Tesorería (S/ 100.00 — TUPA Ítem 19 — Cta. 00-638-002361)',
      '10. Ficha de Actividades: Copia de Ficha de Actividades (Solo egresados del Sistema Tradicional del 2008 hacia abajo — S/ 12.00)'
    ],
    pasos: [
      'Pagar en ventanilla del Banco de la Nación a la Cta. Cte. N° 00-638-002361: S/ 60.00 (Formato de Título) y S/ 100.00 (Derecho de Titulación), más S/ 12.00 por Ficha de Actividades solo si estudiaste en el Sistema Tradicional 2008 hacia abajo.',
      'Generar las boletas electrónicas en pagos.ieshercar.edu.pe y hacer sellar original y 1 copia en Tesorería.',
      'Ordenar los 10 documentos oficiales, FOLIAR el expediente completo e ingresarlo en un Folder A/4 acompañado de un Sobre Manila A4.',
      'Presentar el expediente completo en Mesa de Partes / Secretaría Académica.'
    ]
  },
  {
    id: 'tramite-certificado-estudios',
    nombre: 'Certificado Oficial de Estudios (TUPA Ítems 3 y 4)',
    categoria: 'Documentos',
    cuentaBN: '00-638-002361',
    costo: 'S/ 40.00 por Periodo Académico · S/ 240.00 completo (incluye los 6 Periodos Académicos)',
    plazo: '3 a 5 días hábiles',
    paraQueSirve: 'Sirve como documento legal con todas tus notas, créditos y unidades didácticas aprobadas por semestre. Es obligatorio para armar el expediente de Título Profesional, realizar traslados externos a universidades/institutos o postular a becas y concursos públicos.',
    requisitos: [
      'Haber cursado y aprobado las asignaturas de los periodos solicitados',
      'FUT especificando si solicitas por periodo académico (S/ 40.00 c/u) o el juego completo de los 6 periodos (S/ 240.00)',
      'Comprobante de depósito en el Banco de la Nación (Cta. 00-638-002361) validado en pagos.ieshercar.edu.pe',
      '2 fotografías recientes tamaño carné para el membrete oficial del certificado'
    ],
    pasos: [
      'Pagar S/ 40.00 por periodo o S/ 240.00 por los 6 periodos en ventanilla BN (00-638-002361) y registrar en pagos.ieshercar.edu.pe.',
      'Presentar FUT y fotos por Mesa de Partes en campus Paita Alta.',
      'Secretaría confecciona el certificado con sellos de seguridad y firmas oficiales.'
    ]
  },
  {
    id: 'tramite-constancias-oficiales',
    nombre: 'Constancias Oficiales Numeradas: Estudios, Matrícula, Egresado, No Adeudar, Tercio Superior y Trámite de Título (TUPA Ítems 7 al 12)',
    categoria: 'Documentos',
    cuentaBN: '00-638-002361',
    costo: 'S/ 15.00 cada constancia (Consolidado de notas: también S/ 15.00)',
    plazo: '2 a 3 días hábiles',
    paraQueSirve: 'Sirven para acreditar rápidamente tu situación oficial ante bancos, EsSalud, trabajos, becas o trámites internos: Estudios/Matrícula (seguro universitario, asignaciones familiares), Egresado (conseguir empleo formal antes del título), No Adeudar (obligatorio para Suficiencia y Titulación), Tercio Superior (becas y méritos) y Trámite de Título (acreditar en tu trabajo que tu título ya está en proceso).',
    requisitos: [
      'FUT especificando el tipo exacto de constancia requerida (Estudios, Matrícula, Egresado, No Adeudar, Tercio Superior, Trámite de Título o Consolidado de Notas)',
      'Voucher de S/ 15.00 en ventanilla Banco de la Nación (Cta. 00-638-002361) y boleta en pagos.ieshercar.edu.pe',
      'Para Constancia de No Adeudar: visto bueno previo de Biblioteca, Laboratorios y Tesorería'
    ],
    pasos: [
      'Abonar S/ 15.00 en Banco de la Nación (Cta. 00-638-002361) y validar en pagos.ieshercar.edu.pe.',
      'Presentar FUT en Mesa de Partes o Secretaría Académica.',
      'Recoger la constancia numerada firmada y sellada.'
    ]
  },
  {
    id: 'tramite-evaluaciones-recuperacion',
    nombre: 'Recuperación, Repitencia y Evaluación Extraordinaria de Unidades Didácticas (TUPA Ítems 17, 18, 32 y 34)',
    categoria: 'Académico',
    cuentaBN: '00-638-002361',
    costo: 'Recuperación: S/ 35.00 · Repitencia: S/ 35.00 · Evaluación Extraordinaria: S/ 300.00 (UD Específica) / S/ 200.00 (UD Empleabilidad)',
    plazo: 'Según programación académica de cierre de semestre o calendario extraordinario',
    paraQueSirve: 'Sirven para regularizar cursos desaprobados y evitar perder tu avance de carrera: la Recuperación (S/ 35) permite subsanar tras nota 10–12; la Repitencia (S/ 35) habilita volver a llevar un curso desaprobado; y la Evaluación Extraordinaria (S/ 200 empleabilidad / S/ 300 específica) permite a egresados o casos especiales rendir examen de suficiencia de 1 curso pendiente para no retrasar su titulación.',
    requisitos: [
      'Estar registrado en acta con derecho a recuperación, repitencia o autorización de evaluación extraordinaria',
      'FUT indicando nombre exacto de la Unidad Didáctica y semestre',
      'Voucher del Banco de la Nación (Cta. 00-638-002361) validado en pagos.ieshercar.edu.pe'
    ],
    pasos: [
      'Confirmar con tu Coordinador de Carrera el tipo de evaluación aplicable (Recuperación, Repitencia o Extraordinaria).',
      'Pagar la tasa TUPA correspondiente en ventanilla BN (00-638-002361) y registrar en pagos.ieshercar.edu.pe.',
      'Entregar FUT y boleta sellada en Secretaría Académica para la emisión del acta de evaluación.'
    ]
  },
  {
    id: 'tramite-convalidacion',
    nombre: 'Convalidación de Unidades Didácticas y Prácticas EFSRT (TUPA Ítems 1, 13, 14 y 16)',
    categoria: 'Académico',
    cuentaBN: '00-638-002361',
    costo: 'Convalidación UD (traslado interno/externo): S/ 30.00 por UD · Convalidación PPP con experiencia laboral y EFSRT: S/ 150.00 (+ Carpeta Convalidación PPP S/ 25.00)',
    plazo: '7 a 10 días hábiles (Dictamen de Comisión Académica)',
    paraQueSirve: 'Sirve para ahorrar tiempo y no volver a cursar asignaturas aprobadas en otro instituto/universidad o en otra carrera del Hercar, y también permite a quienes ya trabajan formalmente convalidar sus prácticas preprofesionales (PPP/EFSRT) mediante experiencia laboral acreditada.',
    requisitos: [
      'Para cursos: Certificado oficial de estudios y sílabos visados (S/ 1.00 por hoja visada - Ítem 15) con coincidencia mínima de contenidos',
      'Para prácticas con experiencia laboral: Certificado o constancia de trabajo formal en área afín + Carpeta de Convalidación PPP (S/ 25.00)',
      'Voucher de Banco de la Nación (Cta. 00-638-002361) y FUT solicitando la convalidación'
    ],
    pasos: [
      'Adquirir carpeta / pagar la tasa de convalidación en ventanilla BN (00-638-002361).',
      'Adjuntar sílabos visados o certificados laborales y presentar FUT por Mesa de Partes.',
      'La Comisión Evaluadora emite Resolución Directoral reconociendo los cursos o horas convalidadas.'
    ]
  },
  {
    id: 'tramite-traslados',
    nombre: 'Traslado Interno y Traslado Externo Nacional (TUPA Ítems 39, 40 y 41)',
    categoria: 'Académico',
    cuentaBN: '00-638-002361',
    costo: 'Traslado Interno: S/ 80.00 · Traslado Externo IEST Público: S/ 80.00 · Traslado Externo IEST Privado: S/ 200.00',
    plazo: '5 a 12 días hábiles (Antes del inicio de matrícula)',
    paraQueSirve: 'El Traslado Interno sirve para cambiarte a otra de nuestras 4 carreras dentro del mismo IESTP Hermanos Cárcamo sin volver a dar examen de admisión; el Traslado Externo sirve para ingresar directamente al instituto viniendo de otro instituto público, privado o universidad, convalidando tus cursos aprobados.',
    requisitos: [
      'Para Traslado Interno: haber aprobado como mínimo el I Ciclo en la carrera de origen y existir vacante en destino',
      'Para Traslado Externo: Certificado Oficial de Estudios superiores, sílabos sellados, constancia de no separación disciplinaria y copia de DNI',
      'FUT dirigido a Dirección General y voucher BN (Cta. 00-638-002361) según tarifa vigente'
    ],
    pasos: [
      'Verificar disponibilidad de vacantes en Secretaría Académica antes del inicio del semestre.',
      'Pagar S/ 80.00 (interno o externo público) o S/ 200.00 (externo privado) en Banco de la Nación.',
      'Ingresar expediente por Mesa de Partes para emisión de Resolución Directoral y matrícula.'
    ]
  },
  {
    id: 'tramite-reserva-licencia-reincorporacion',
    nombre: 'Reserva de Matrícula, Licencia de Estudios y Reincorporación (TUPA Ítems 29, 33 y 35)',
    categoria: 'Académico',
    cuentaBN: '00-638-002361',
    costo: 'Reserva (Ingresantes): S/ 60.00 · Licencia de Estudios (2do a 6to sem.): S/ 100.00 · Reincorporación: S/ 65.00',
    plazo: '3 a 5 días hábiles',
    paraQueSirve: 'La Reserva (S/ 60 para ingresantes) y la Licencia de Estudios (S/ 100 para 2do a 6to semestre) sirven para pausar legalmente tus estudios por trabajo, salud o motivos personales sin perder tu vacante ni ser retirado del sistema; la Reincorporación (S/ 65) sirve para retomar tus clases al finalizar tu pausa o licencia.',
    requisitos: [
      'FUT exponiendo el motivo (salud, laboral o fuerza mayor) presentado dentro del plazo reglamentario',
      'Para Reincorporación: resolución previa de reserva/licencia o no haber superado el límite máximo de abandono',
      'Voucher del Banco de la Nación (Cta. 00-638-002361) validado en pagos.ieshercar.edu.pe'
    ],
    pasos: [
      'Presentar solicitud mediante FUT por Mesa de Partes 15 días antes de iniciar el periodo o al requerir la pausa.',
      'Pagar la tasa TUPA correspondiente en ventanilla BN (00-638-002361).',
      'Recoger resolución de reserva/licencia o habilitación de matrícula por reincorporación.'
    ]
  },
  {
    id: 'tramite-duplicado-diploma',
    nombre: 'Duplicados Oficiales: Título, Certificado Modular, Boleta de Notas y Oficio PPP (TUPA Ítems 20 al 24)',
    categoria: 'Documentos',
    cuentaBN: '00-638-002361',
    costo: 'Duplicado de Título: S/ 200.00 · Duplicado Cert. Modular: S/ 30.00 · Duplicado Boleta/Notas PPP: S/ 10.00 · Duplicado Oficio PPP: S/ 4.00',
    plazo: '3 a 20 días hábiles según documento',
    paraQueSirve: 'Sirve para reponer documentos académicos oficiales perdidos, robados o deteriorados con pleno valor legal ante empleadores y ante el MINEDU, evitando tener que volver a cursar o rendir evaluaciones.',
    requisitos: [
      'Para Duplicado de Título (S/ 200) o Certificado Modular (S/ 30): Denuncia policial original por pérdida/robo (o documento deteriorado) + copia de DNI',
      'Para Duplicado de Título: publicación en diario oficial y 2 fotografías tamaño pasaporte en vestimenta formal',
      'FUT y voucher del Banco de la Nación (Cta. 00-638-002361)'
    ],
    pasos: [
      'Realizar denuncia policial en caso de pérdida de diploma o certificado modular.',
      'Abonar el monto exacto en ventanilla BN (00-638-002361) y generar boleta en pagos.ieshercar.edu.pe.',
      'Ingresar expediente por Mesa de Partes para emisión del duplicado oficial.'
    ]
  },
  {
    id: 'tramite-rectificacion-error-cuenta',
    nombre: 'Rectificación de Nombres y Apellidos / Transferencia por Error de Cuenta (TUPA Ítems 31 y 43)',
    categoria: 'Documentos',
    cuentaBN: '00-638-002361',
    costo: 'Rectificación de Nombres/Apellidos: S/ 40.00 · Transferencia por Error de Cuenta: S/ 15.00',
    plazo: '3 a 7 días hábiles',
    paraQueSirve: 'La Rectificación de Nombres/Apellidos (S/ 40) sirve para corregir errores ortográficos o cambios legales RENIEC en actas y certificados antes de emitir tu título; la Transferencia por Error de Cuenta (S/ 15) sirve para rescatar un pago si por equivocación depositaste a la otra cuenta institucional (ej. Inglés vs Principal).',
    requisitos: [
      'Para Rectificación: Copia de DNI vigente, Partida de Nacimiento actualizada o resolución RENIEC que acredite el nombre correcto',
      'Para Error de Cuenta: Voucher original del depósito equivocado + boleta del pago de S/ 15.00 por derecho de transferencia',
      'FUT dirigido a Dirección / Área Administrativa explicando el caso'
    ],
    pasos: [
      'Abonar S/ 40.00 (rectificación) o S/ 15.00 (error de cuenta) en ventanilla BN (00-638-002361).',
      'Presentar FUT y documentos probatorios en Mesa de Partes / Tesorería.',
      'Tesorería o Secretaría Académica realiza la corrección formal en sistema y legajo.'
    ]
  },
  {
    id: 'tramite-ingles-actualizacion-ceremonia',
    nombre: 'Actividades Productivas: Curso de Inglés Básico, Ciclo de Actualización, Pre Tecno y Ceremonia (Cta. 00-638-025736)',
    categoria: 'Actividades y Ceremonia',
    cuentaBN: '00-638-025736',
    costo: 'Inglés Básico Titulación: S/ 400.00 · Ciclo Actualización Suficiencia: S/ 400.00 · Academia Pre Tecno: S/ 400.00 · Toga/Birrete S/ 50 · Medalla S/ 60 · Porta Título S/ 50',
    plazo: 'Inscripción inmediata entregando 2 copias del voucher en Tesorería',
    paraQueSirve: 'Todos los ingresos por actividades formativas complementarias y ceremonia van a la cuenta específica 00-638-025736: el Curso de Inglés Básico (S/ 400) acredita el idioma obligatorio por Ley N° 30512 para titularte; el Ciclo de Actualización (S/ 400) actualiza a egresados 2021 o anteriores para el Examen de Suficiencia; la Academia Pre Tecno (S/ 400) prepara para el ingreso directo; y Toga/Medalla/Brindis cubren tu ceremonia de graduación.',
    requisitos: [
      'Depósito ÚNICAMENTE en ventanilla del Banco de la Nación a la Cta. Cte. N° 00-638-025736',
      'Sacar 2 COPIAS al voucher de pago del Banco de la Nación',
      'Entregar ambas copias del voucher en la oficina de Tesorería del instituto junto a tu DNI'
    ],
    pasos: [
      'Acudir presencialmente a ventanilla del Banco de la Nación e indicar la Cta. Cte. N° 00-638-025736.',
      'Sacar exactamente 2 copias a tu voucher original del banco.',
      'Entregar las 2 copias en la oficina de Tesorería del IESTP Hermanos Cárcamo para validar tu inscripción o derecho.'
    ]
  },
  {
    id: 'tramite-carne',
    nombre: 'Carné de Educación Superior MINEDU (Medio Pasaje Oficial)',
    categoria: 'Bienestar',
    cuentaBN: '00-638-002361',
    costo: 'S/ 18.00 aprox. (Tasa fijada por el Ministerio de Educación según convocatoria anual)',
    plazo: 'Según cronograma oficial de remisión de lotes MINEDU (15 a 25 días)',
    paraQueSirve: 'Sirve para acreditar tu condición de estudiante de educación superior tecnológica en todo el Perú y exigir el 50% de descuento (medio pasaje universitario) en transporte público urbano e interurbano conforme a la Ley N° 26271.',
    requisitos: [
      'Estar formalmente matriculado en el semestre lectivo vigente',
      'Fotografía digital tamaño carné a color con fondo blanco y vestimenta formal',
      'Voucher de pago validado según comunicado semestral de Secretaría Académica'
    ],
    pasos: [
      'Esperar la convocatoria semestral publicada por Secretaría Académica.',
      'Abonar la tasa oficial en el Banco de la Nación y registrar comprobante en pagos.ieshercar.edu.pe.',
      'Enviar la fotografía digital y recoger físicamente tu carné en Secretaría.'
    ]
  },
  {
    id: 'tramite-justificacion-inasistencia',
    nombre: 'Justificación Oficial de Inasistencias (Prevención de DPI)',
    categoria: 'Académico',
    cuentaBN: 'Sin costo',
    costo: 'Gratuito (Trámite de Bienestar y Secretaría Académica)',
    plazo: '48 horas hábiles (Plazo máximo de presentación: 5 días hábiles tras la falta)',
    paraQueSirve: 'Sirve para evitar que reprobación automática por Desaprobado por Inasistencia (DPI al superar el 30% de faltas) cuando faltas por enfermedad, hospitalización, accidente o comisión laboral formal debidamente sustentada.',
    requisitos: [
      'FUT detallando fechas exactas de inasistencia y unidades didácticas afectadas',
      'Certificado médico original visado por MINSA / EsSalud (o constancia laboral en caso de fuerza mayor)',
      'Copia simple de DNI del estudiante'
    ],
    pasos: [
      'Presentar FUT y sustento médico o laboral dentro de los 5 días hábiles de ocurrida la falta.',
      'Jefatura de Unidad Académica emite proveído de justificación a los docentes responsables.',
      'Los docentes reprograman evaluaciones o prácticas pendientes sin penalización.'
    ]
  }
];

const BASE_PREGUNTAS_RESPUESTAS = [
  {
    id: 'faq-comunicados-todos',
    titulo: 'Comunicados y Avisos Oficiales Recientes',
    keywords: ['comunicado', 'comunicados', 'aviso', 'avisos', 'novedades', 'noticias', 'anuncio', 'anuncios'],
    categorias: ['general'],
    locucion: "¡Hola! Te comparto los últimos comunicados oficiales del instituto: están disponibles los resultados de Cepre, las instrucciones para registrar comprobantes del Banco de la Nación, y la convocatoria para el carné de medio pasaje. En tu pantalla puedes ver todos los enlaces directos.",
    respuesta: `📢 **Principales Comunicados Oficiales del IESTP Hermanos Cárcamo:**

1. 🎯 **Academia CEPRE-HERCAR 2026:** Publicados los resultados finales del cuadro de mérito con ingreso directo. [Ver Resultados en PDF](https://drive.google.com/file/d/1tbEWl2oBRglGp9QWx012TIE66yYBS1VN/view?usp=drive_link)
2. 💳 **Registro de Pagos y Vouchers:** Video instructivo oficial disponible para registrar depósitos del Banco de la Nación en [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/). [Ver Video en Drive](https://drive.google.com/file/d/1kYBJhVXOqO7BoQUpMZmYs-1E59gIUV9h/view?usp=sharing)
3. 📝 **Admisión 2026:** Convocatoria abierta para Examen Ordinario y modalidades de exonerados.
4. 🚌 **Carné de Medio Pasaje MINEDU:** Recepción de fotografías digitales en Secretaría para el nuevo periodo lectivo.`
  },
  {
    id: 'faq-resultados-cepre',
    titulo: 'Resultados Finales de la Academia CEPRE-HERCAR',
    keywords: ['resultado', 'resultados', 'cepre', 'cuadro de merito', 'ingresantes', 'lista de ingresantes', 'ingreso directo'],
    categorias: ['admision'],
    locucion: "¡Hola! Los resultados oficiales de la academia Cepre con ingreso directo ya están publicados. En tu pantalla tienes el enlace directo a Google Drive para consultar si obtuviste tu vacante.",
    respuesta: `🎉 **Resultados de la Academia CEPRE-HERCAR 2026:**
Los resultados oficiales con los ingresantes directos por carrera (Computación e Informática, Administración de Negocios Internacionales, Contabilidad y Desarrollo Pesquero y Acuícola) están publicados en el enlace oficial de Google Drive:
📄 [Abrir Documento Oficial de Resultados en Google Drive](https://drive.google.com/file/d/1tbEWl2oBRglGp9QWx012TIE66yYBS1VN/view?usp=drive_link)

Si obtuviste vacante, acércate a Secretaría General en la sede Paita con tu DNI y certificado de estudios para emitir tu constancia de ingreso.`
  },
  {
    id: 'faq-admision',
    titulo: 'Requisitos y Modalidades de Admisión 2026',
    keywords: ['admision', 'ingreso', 'postular', 'requisitos', 'examen', 'inscribirme', 'inscripcion', 'vacantes', 'costo admision', 'carpeta'],
    categorias: ['admision'],
    locucion: "¡Hola! Para postular al instituto tenemos tres modalidades: el examen ordinario, la academia Cepre con ingreso directo, y exonerados para los primeros puestos de secundaria. En tu pantalla puedes ver todos los requisitos y documentos que necesitas.",
    respuesta: `🎯 **Proceso de Admisión en el IESTP Hermanos Cárcamo:**
Cuenta con 3 modalidades de ingreso oficial:
1. **Examen Ordinario:** Para egresados de secundaria (100 preguntas de Raz. Matemático, Raz. Verbal, Cultura General y Ciencias).
2. **Academia CEPRE-HERCAR:** Ingreso directo por cuadro de mérito en evaluaciones periódicas.
3. **Exonerados:** Para los 2 primeros puestos de secundaria, deportistas calificados IPD, personas con discapacidad (CONADIS) y beneficiarios del PIR.

📋 **Documentos requeridos:**
- Certificado oficial de estudios de 1° a 5° de secundaria.
- Copia simple de DNI vigente.
- Partida de nacimiento original o copia.
- 2 Fotos tamaño carnet a color fondo blanco.
- Voucher de pago del Banco de la Nación validado en [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/).`
  },
  {
    id: 'faq-pagos',
    titulo: '¿Cómo pagar en el Banco de la Nación (2 Cuentas Oficiales) y registrar vouchers?',
    keywords: ['pago', 'pagos', 'pagar', 'voucher', 'banco', 'cuenta', 'subir voucher', 'tesoreria', 'banco de la nacion', 'bn', 'plataforma de pagos', '00-638-002361', '00-638-025736', 'pagalo'],
    categorias: ['pagos'],
    locucion: "¡Hola! En el Instituto Hermanos Cárcamo NO se realizan pagos en Págalo punto pe ni en agentes. Todos los pagos se hacen únicamente en ventanilla del Banco de la Nación usando dos cuentas oficiales: cero cero, seis tres ocho, cero cero, dos tres seis uno para matrícula y trámites, y cero cero, seis tres ocho, cero veinticinco, siete tres seis para el curso de inglés.",
    respuesta: `💳 **Guía Oficial de Pagos — 2 Cuentas del Banco de la Nación:**
⚠️ **Importante:** **NO se realizan pagos por Págalo.pe, Yape, Plin ni Agentes MultiRed.** Todos los pagos deben realizarse presencialmente en **ventanillas del Banco de la Nación**, brindando el DNI y nombres completos del estudiante.

1. 🏦 **Cuenta Principal (Matrícula S/ 250.00, Examen de Suficiencia S/ 200.00, Título Profesional y TUPA):**
   - **Cuenta Corriente BN N° \`00-638-002361\`** (Titular: *IESTP Hermanos Cárcamo*).
   - Para **Matrícula:** Registra el voucher en [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/) para generar tu **boleta electrónica**, presenta voucher original + **3 copias** en **Tesorería** y entrega 1 copia sellada y firmada en **Secretaría Académica**.
2. 🇬🇧 **Cuenta Específica para Curso de Inglés:**
   - **Cuenta Corriente BN N° \`00-638-025736\`**.
   - Saca **2 copias al voucher** y entrégalos en **Tesorería**, en la oficina del instituto.
🎥 [Ver Video Instructivo Oficial en Drive](https://drive.google.com/file/d/1kYBJhVXOqO7BoQUpMZmYs-1E59gIUV9h/view?usp=sharing)`
  },
  {
    id: 'faq-carreras',
    titulo: 'Las 4 Carreras Profesionales Técnicas y Mallas',
    keywords: ['carreras', 'programas', 'duracion', 'ci', 'computacion', 'informatica', 'ani', 'apsti', 'conta', 'dpa', 'titulo', 'que carreras hay', 'cuales son las carreras', 'estudios'],
    categorias: ['carreras'],
    locucion: "¡Hola! El Instituto Superior Hermanos Cárcamo ofrece cuatro Carreras Profesionales Técnicas de tres años de duración: Computación e Informática, Administración de Negocios Internacionales, Contabilidad, y Desarrollo Pesquero y Acuícola. Todas son públicas sin mensualidades, con título a nombre de la nación y certificación modular. ¡En tu pantalla puedes revisar sus perfiles!",
    respuesta: `🎓 **4 Carreras Técnicas (3 Años / 6 Semestres / 120 Créditos):**
1. 💻 **CI:** Computación e Informática (Software, Redes, Cloud y Ciberseguridad).
2. 🚢 **ANI:** Administración de Negocios Internacionales (Comercio Exterior, Aduanas y Logística Portuaria).
3. 📊 **CONTA:** Contabilidad (Tributación SUNAT, Costos, Planillas y Auditoría).
4. 🐟 **DPA:** Desarrollo Pesquero y Acuícola (Pesca, Acuicultura de concha de abanico/langostinos y Calidad HACCP).

⭐ **Beneficios:** 100% Gratuitas, Título a Nombre de la Nación y Triple Certificación Modular Progresiva.`
  },
  {
    id: 'faq-plataformas',
    titulo: 'Enlaces Directos a Plataformas y Servicios Virtuales',
    keywords: ['plataforma', 'plataformas', 'aula virtual', 'sistema', 'biblioteca', 'yoleo', 'biblioteca latina', 'enlace', 'links', 'entrar a notas', 'notas'],
    categorias: ['plataformas'],
    locucion: "¡Hola! En la parte superior y en tu pantalla tienes acceso directo a todos nuestros sistemas: Sistema Académico para ver notas y matrícula, Portal de Pagos, Aula Virtual y Biblioteca. Puedes abrir cualquiera con un solo toque.",
    respuesta: `🌐 **Portales y Sistemas Oficiales en Vivo:**
* 💻 **Sistema Académico:** [sistema.ieshercar.edu.pe/acceso](https://sistema.ieshercar.edu.pe/acceso) *(Notas y Matrícula)*
* 💳 **Portal de Pagos:** [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/) *(Subir comprobantes BN)*
* 📚 **Aula Virtual:** [aula.ieshercar.edu.pe](https://aula.ieshercar.edu.pe/) *(Clases y Tareas)*
* 📖 **Biblioteca Virtual Latina:** [iestphercar.bibliotecalatina.com](https://iestphercar.bibliotecalatina.com/login)
* 🌐 **Web Institucional:** [ieshercar.edu.pe](https://ieshercar.edu.pe/)`
  },
  {
    id: 'faq-contacto',
    titulo: 'Ubicación de la Sede en Paita, Horarios y Teléfonos',
    keywords: ['ubicacion', 'direccion', 'donde queda', 'horario', 'telefono', 'celular', 'paita', 'secretaria', 'atencion', 'como llegar', 'donde estan', '640152'],
    categorias: ['general'],
    locucion: "¡Hola! Nuestro campus principal queda en la avenida Miguel Grau, en la parte alta de Paita. Atendemos de lunes a viernes desde las ocho de la mañana hasta las tres de la tarde, y nuestro teléfono fijo actual es cero siete tres, sesenta y cuatro, cero uno, cincuenta y dos. En tu pantalla tienes nuestros teléfonos y mapa.",
    respuesta: `📍 **Sede Institucional Paita:**
Av. Miguel Grau – Urb. El Parque Mz. A Lt. 01, Parte Alta, Paita, Piura.
⏰ **Horario de Atención:** Lunes a Viernes de 8:00 a.m. a 3:00 p.m. (Horario continuo).
📞 **Teléfono Fijo:** (073) 640152
📱 **Móvil / WhatsApp:** [969 100 257](https://wa.me/51969100257)
✉️ **Correo:** \`ieshercar@ieshercar.edu.pe\`
🗺️ [Ver Ubicación en Google Maps](https://maps.google.com/?q=IESTP+Hermanos+Carcamo+Paita)`
  },
  {
    id: 'faq-gratuidad',
    titulo: '¿Cuánto cuesta la mensualidad o pensión y la matrícula?',
    keywords: ['mensualidad', 'pension', 'cuanto cuesta', 'costo', 'gratis', 'publico', 'cuanto se paga', 'pagar mes'],
    categorias: ['admision'],
    locucion: "¡Hola! Te cuento con mucho gusto que en el Instituto Hermanos Cárcamo estudiar es público y no se pagan pensiones ni mensualidades. Únicamente abonas la tasa administrativa de matrícula semestral de doscientos cincuenta soles en ventanilla del Banco de la Nación a la cuenta cero cero, seis tres ocho, cero cero, dos tres seis uno.",
    respuesta: `🎓 **Educación Pública sin Mensualidades:**
El **IESTP Hermanos Cárcamo es una institución tecnológica pública** del Estado, dependiente del Ministerio de Educación (MINEDU). 
**¡NO SE PAGAN PENSIONES NI MENSUALIDADES!** 
La formación profesional técnica es pública y sin mensualidades. El único abono semestral regular es el **Derecho de Matrícula Semestral de S/. 250.00**, pagado **presencialmente en ventanilla del Banco de la Nación** a la Cuenta Corriente N° **\`00-638-002361\`** (no se realiza por Págalo.pe ni agentes).`
  },
  {
    id: 'faq-becas',
    titulo: 'Becas Pronabec y Beneficios Estudiantiles',
    keywords: ['beca', 'becas', 'pronabec', 'beca 18', 'continuidad', 'permanencia', 'apoyo'],
    categorias: ['bienestar'],
    locucion: "¡Hola! Nuestros estudiantes pueden postular a los programas de becas de Pronabec como Beca Dieciocho y Beca Permanencia, que te brindan apoyo económico para tu carrera. En tu pantalla tienes los requisitos.",
    respuesta: `🌟 **Becas y Apoyo Estudiantil:**
Al ser una institución pública de educación superior licenciada, los estudiantes del IESTP Hermanos Cárcamo pueden postular a los programas de becas del Estado a través de PRONABEC:
- **Beca 18:** Para egresados de secundaria con alto rendimiento académico y condición de pobreza o vulnerabilidad.
- **Beca Continuidad:** Para estudiantes que requieren apoyo para culminar sus estudios.
- **Beca Permanencia:** Para talentos destacados durante su formación técnica profesional.`
  },
  {
    id: 'faq-curso-ingles',
    titulo: 'Curso de Idioma Extranjero (Inglés para Titulación)',
    keywords: ['ingles', 'curso de ingles', 'idioma', 'idiomas', 'ingles tecnico', 'certificado de ingles', 'examen de ingles', 'suficiencia', 'titulacion ingles', 'aprender ingles', 'centro de idiomas', 'pago ingles', 'pago de ingles', 'cuenta ingles', 'cuenta de ingles', 'voucher ingles', '00-638-025736', 'omar garcia', 'tania herrera'],
    categorias: ['academico', 'titulacion', 'pagos'],
    locucion: "¡Hola! Te cuento que para el curso de inglés de titulación, el pago se realiza en el Banco de la Nación en la cuenta cero cero, seis tres ocho, cero dos cinco siete tres seis. Recuerda sacar dos copias a tu voucher y entregarlo en Tesorería del instituto para que no haya retrasos en la entrega de tu certificado. ¡En tu pantalla tienes el número de cuenta y los detalles oficiales!",
    respuesta: `🇬🇧 **Curso de Inglés & Requisito de Idioma Extranjero para Titulación:**

Por disposición de la Ley de Institutos N° 30512 del MINEDU, el dominio de un idioma extranjero (mínimo Nivel Básico A2) es un **requisito obligatorio para obtener el Título Profesional Técnico** en las 4 carreras (Computación e Informática, ANI, CONTA y DPA).

💳 **Datos Oficiales de Pago para el Curso de Inglés:**
* 🏦 **Banco de la Nación - Cuenta Corriente Específica:** **\`00-638-025736\`**
* 📄 **Voucher:** Debes **sacar 2 copias a tu voucher** y entregarlos en la oficina de **Tesorería**, en el campus del instituto en Paita Alta.
* ⚠️ **Comunicado de Tesorería y Coordinación (Lic. Omar García Reto):** La entrega de certificados se realizará cuando no haya adeudos pendientes en el grupo. Todos los estudiantes deben regularizar sus cuotas para no perjudicar la emisión grupal del certificado y el proceso de titulación oficial. Para consultas de cobranza, coordinar con Tesorería (Srta. Tania Herrera Cruz).

⭐ **Opciones que ofrece el IESTP Hermanos Cárcamo:**
1. 📚 **Curso Modular de Inglés Institucional:** Impartido por el instituto con certificación directa y valor oficial para tu expediente de graduación.
2. 📝 **Examen de Suficiencia o Convalidación:** Si ya estudiaste en un centro de idiomas externo (ICPNA, Británico, etc.), puedes convalidar presentando tu certificado en Mesa de Partes.`
  },
  {
    id: 'faq-autoridades',
    titulo: 'Autoridades y Plana Directiva Institucional',
    keywords: ['director', 'directora', 'autoridades', 'directivos', 'jefatura', 'secretaria general', 'quien dirige', 'coordinador', 'adolfo zeta', 'resolucion de creacion'],
    categorias: ['institucional'],
    locucion: "¡Hola! Con mucho gusto te cuento que nuestra institución está dirigida por la Dirección General junto a la Unidad Académica y Secretaría General. Fue creada por Resolución Ministerial doscientos treinta y dos y revalidada con Resolución quinientos veintiocho. En tu pantalla puedes revisar todos los datos con calma.",
    respuesta: `🏛️ **Plana Directiva y Autoridades del IESTP "Hermanos Cárcamo":**
* **Director General:** **Econ. Adolfo Zeta Pazo** — Lidera la gestión institucional, licenciamiento y vinculación estratégica con el sector productivo de Paita.
* **Jefe de Unidad Académica:** **Lic. Juan García Reto** — Responsable de la planificación curricular, mallas, supervisión pedagógica y titulación.
* **Jefe de Unidad Administrativa:** **CPC Edson Maza** — Gestión administrativa, recursos y presupuesto institucional.
* **Resoluciones Oficiales:** Creado por **R.M. N° 232-87-ED** y revalidado por **R.M. N° 0528-2006-ED**.
* **Coordinaciones de Carrera:**
  - Coordinación de **Computación e Informática**.
  - Coordinación de **ANI** (Administración de Negocios Internacionales).
  - Coordinación de **Contabilidad** (Finanzas y Tributación).
  - Coordinación de **Desarrollo Pesquero y Acuícola** (Acuicultura y Tecnología Pesquera).
* **Secretaría Académica & Mesa de Partes:** Trámites de certificados, matrículas y constancias en Av. Miguel Grau Mz. A Lt. 001 – Urb. El Parque, Paita Alta.`
  },
  {
    id: 'faq-plana-docente',
    titulo: 'Plana Docente Oficial del IESTP Hermanos Cárcamo (20 Docentes)',
    keywords: ['plana docente', 'profesores', 'docentes', 'quienes son los profesores', 'docentes apsti', 'docentes ani', 'docentes contabilidad', 'docentes dpa', 'jose hernandez', 'javier jaramillo', 'luis cherre', 'erick denegri', 'juan ruidias', 'eduardo masias', 'yemina vite', 'paola manrique', 'karolina farfan', 'juan garcia', 'nelly julca', 'jose llontop', 'nilda panta', 'edson maza', 'daniel olaya', 'rocio chapa', 'dalila barrios', 'fabiola pinto', 'bertha rufasto', 'sergio panta'],
    categorias: ['institucional', 'carreras'],
    locucion: "¡Hola! Qué gusto saludarte. Con todo cariño te cuento que nuestro instituto cuenta con veinte docentes altamente capacitados y titulados en sus cuatro carreras técnicas. En tu pantalla te comparto la plana docente oficial completa por cada programa de estudios.",
    respuesta: `👨‍🏫 **Plana Docente Oficial del IESTP "Hermanos Cárcamo" de Paita:**
*(Fuente Oficial: ieshercar.edu.pe/Nosotros/Estructura_Organizativa/Plana-Docente/)*

💻 **Computación e Informática:**
1. **Prof. José Hernández Panta** — Desarrollo de software, arquitectura de sistemas y bases de datos.
2. **Prof. Javier Jaramillo Atoche** — Redes de datos, conectividad y soporte de telecomunicaciones.
3. **Prof. Luis Cherre Lizama** — Sistemas operativos monousuario/multiusuario y servidores.
4. **Prof. Erick Denegri Arizapana** — Programación avanzada, aplicaciones cloud y desarrollo empresarial.
5. **Prof. Juan Ruidias Casaverde** — Plataformas web, bases de datos y seguridad informática.

🌐 **Administración de Negocios Internacionales (ANI):**
1. **Prof. Eduardo Masías de la Rosa** — Logística portuaria, aduanas y comercio exterior.
2. **Prof. Yemina Vite Piedra** — Marketing internacional, gestión comercial y planes de negocios.
3. **Prof. Paola Manrique Purizaca** — Finanzas internacionales, proyectos de exportación y aranceles.
4. **Prof. Karolina Grace Farfán Cavero** — Investigación de mercados y legislación aduanera.
5. **Prof. Juan García Reto** — Operatividad aduanera, transporte multimodal y distribución física internacional.

📊 **Contabilidad:**
1. **Prof. Nelly Julca García** — Formulación de estados financieros y auditoría contable.
2. **Prof. José Llontop Pasache** — Tributación, gestión fiscal ante SUNAT y software contable.
3. **Prof. Nilda Panta Flores** — Costos, presupuestos y operaciones comerciales.
4. **Prof. Edson Maza Gonzales** — Finanzas empresariales, análisis de balances y control de gestión.
5. **Prof. Daniel Olaya Castillo** — Contabilidad gubernamental y auditoría tributaria.

🐟 **Desarrollo Pesquero y Acuícola (DPA):**
1. **Prof. Rocío Chapa Tume** — Procesamiento de productos hidrobiológicos, congelados y conservas.
2. **Prof. Dalila Barrios Cruz** — Sistemas de cultivo acuícola y gestión ambiental costera.
3. **Prof. Fabiola Pinto Granda** — Control de calidad sanitaria, norma HACCP e inocuidad alimentaria (SANIPES).
4. **Prof. Bertha Rufasto Kanashiro** — Tecnología pesquera y evaluación de recursos marinos.
5. **Prof. Sergio Panta Jacinto** — Artes y métodos de pesca, navegación y operaciones marítimas.`
  },
  {
    id: 'faq-comite-defensa-code',
    titulo: 'Comité de Defensa del Estudiante (CODE) y Protección Integral',
    keywords: ['code', 'defensa del estudiante', 'denuncia', 'queja', 'acoso', 'derechos del estudiante', 'rd 046-2021', 'comite de defensa', 'bienestar estudiantil'],
    categorias: ['institucional', 'bienestar'],
    locucion: "¡Hola! Te cuento que en el Instituto Hermanos Cárcamo contamos con el Comité de Defensa del Estudiante, respaldado por resolución directoral cero cuarenta y seis. Garantiza un ambiente seguro, libre de discriminación y con total acompañamiento para ti. En tu pantalla tienes todos los detalles.",
    respuesta: `🛡️ **Comité de Defensa del Estudiante (CODE) — IESTP Hermanos Cárcamo:**
*(Aprobado mediante Resolución Directoral N° 046-2021)*

* ⚖️ **Misión del CODE:** Velar por la integridad, respeto y derechos de todos los estudiantes del instituto, garantizando un ambiente educativo seguro, inclusivo y libre de hostigamiento o discriminación.
* 📋 **Servicios del Comité:**
  - Atención y acompañamiento en situaciones de queja, reclamo o denuncia.
  - Asesoramiento y orientación psicológica y psicopedagógica confidencial.
  - Canales formales para la presentación del Formulario de Queja o Denuncia ante la Dirección General.
  - Seguimiento y resolución transparente de incidentes con garantías procesales.
* 🏢 **Atención Presencial:** Unidad de Bienestar y Empleabilidad, Campus Av. Miguel Grau Mz. A Lt. 001 - Urb. El Parque, Paita Alta.`
  },
  {
    id: 'faq-historia-mision',
    titulo: 'Historia, Misión, Visión y Valores del Instituto',
    keywords: ['historia', 'mision', 'vision', 'valores', 'lema', 'fundacion', 'que es hercar', 'quienes son los hermanos carcamo', 'resolucion ministerial'],
    categorias: ['institucional'],
    locucion: "¡Hola! El Instituto Hermanos Cárcamo tiene más de treinta y ocho años formando profesionales técnicos en Paita. Nuestro lema es: Formando Profesionales y Construyendo Oportunidades. En tu pantalla te comparto nuestra historia y valores.",
    respuesta: `🎓 **IESTP "Hermanos Cárcamo" - Paita, Piura:**
* **Creación Legal:** Creado mediante la **Resolución Ministerial N.° 232-87-ED** (09 de mayo de 1987) y revalidado con la **Resolución Directoral N.° 0528-2006-ED**. Cuenta con más de 38 años de trayectoria formando profesionales técnicos.
* **Lema Oficial:** *"Formando Profesionales y Construyendo Oportunidades"*.
* **Identidad Paiteña:** Lleva el nombre de los ilustres hermanos marinos próceres paiteños que forman parte del legado heroico y marítimo de la provincia de Paita.
* 🎯 **Misión Institucional:** "Institución educativa de nivel superior que forma profesionales técnicos competitivos, íntegros, con sentido crítico y social, que responden a las demandas del contexto local, regional, nacional y global, contribuyendo a la mejora de la calidad y desarrollo de nuestra sociedad, con valores, inclusión y sostenibilidad ambiental."
* 👁️ **Visión al 2032:** "Al 2032, ser una institución educativa licenciada, líder en la formación tecnológica integral, con programas de estudio que responden a los desafíos de la sociedad, promoviendo la calidad educativa, inclusión, medio ambiente, emprendimiento, innovación, relacionando la oferta formativa con la demanda laboral, en un contexto local, regional, nacional y global."
* 💎 **Valores Institucionales:** Puntualidad, Honestidad, Respeto, Trabajo en Equipo, Compromiso y Ética.`
  },
  {
    id: 'faq-reglamento-desaprobados',
    titulo: 'Reglamento Académico: ¿Qué pasa si desapruebo un curso?',
    keywords: ['jalar', 'jale', 'desaprobar', 'reprobar', 'desaprobe', 'curso a cargo', 'subsanacion', 'recuperacion', 'inasistencias', 'reglamento', 'nota minima', 'escala vigesimal'],
    categorias: ['academico'],
    locucion: "¡Hola! La escala de notas es vigesimal y apruebas con trece. Si desapruebas hasta dos cursos, puedes llevarlos a cargo en el siguiente ciclo; pero si desapruebas tres o más, tendrás que repetir esos cursos. ¡En tu pantalla tienes el reglamento completo!",
    respuesta: `📖 **Reglamento Académico y Evaluación de Aprendizajes (MINEDU):**
* 💯 **Escala de Calificación:** La escala es vigesimal (0 a 20). La **nota mínima aprobatoria es 13 (trece)**. Las fracciones de 0.5 o más se redondean al entero superior inmediato.
* ⚠️ **Cursos a Cargo (Desaprobados):**
  - Un estudiante puede matricularse en el ciclo siguiente con un **máximo de 2 unidades didácticas (cursos) a cargo**.
  - Si desaprueba 3 o más cursos, no podrá avanzar de ciclo y deberá repetir los cursos desaprobados en el siguiente periodo lectivo.
* 📝 **Semana de Recuperación y Subsanación:** Al finalizar cada semestre lectivo se programa una evaluación de recuperación para estudiantes con promedios entre 10 y 12.
* ⏰ **Inasistencias:** El límite máximo de inasistencias injustificadas es el **30% del total de horas** de la asignatura; superarlo genera inhabilitación (DPI).`
  },
  {
    id: 'faq-turnos-horarios',
    titulo: 'Turnos y Horarios de Clases',
    keywords: ['turno', 'turnos', 'horario de clases', 'a que hora estudio', 'manana', 'tarde', 'noche', 'asistencia', 'clases'],
    categorias: ['academico'],
    locucion: "¡Hola! Nuestras clases se imparten en el turno mañana, de lunes a viernes, desde las ocho de la mañana hasta la una y quince de la tarde. En tu pantalla puedes revisar los horarios y turnos de talleres.",
    respuesta: `⏰ **Horarios y Turnos de Formación Académica:**
* ☀️ **Turno Diurno (Mañana):**
  - Horario regular de clases: **8:00 a.m. a 1:15 p.m.** (Lunes a Viernes).
  - Aplica para los programas de Computación e Informática, Administración de Negocios Internacionales, Contabilidad y Desarrollo Pesquero y Acuícola.
* 🌤️ **Turno Tarde / Vespertino:**
  - Habilitado según disponibilidad de talleres de cómputo, laboratorios de redes y plantas piloto.
* 📍 **Modalidad:** Presencial con soporte de clases grabadas y material complementario en el [Aula Virtual Institucional](https://aula.ieshercar.edu.pe/).`
  },
  {
    id: 'faq-convalidacion',
    titulo: 'Convalidación de Cursos y Traslados de Matrícula',
    keywords: ['convalida', 'convalidacion', 'traslado', 'traslado externo', 'traslado interno', 'otra universidad', 'otro instituto', 'cambio de carrera'],
    categorias: ['tramites'],
    locucion: "¡Hola! Si vienes de otra universidad o instituto técnico, puedes convalidar tus asignaturas aprobadas presentando tu certificado oficial de estudios y sílabos en Secretaría. En tu pantalla tienes los requisitos.",
    respuesta: `🔄 **Proceso de Convalidación y Traslados:**
* **Traslado Externo:** Si provienes de otra universidad o instituto público/privado con carreras afines, debes presentar:
  1. Certificado oficial de estudios visado por la institución de origen.
  2. Sílabos visados de los cursos a convalidar.
  3. FUT de solicitud por Mesa de Partes en la sede Paita.
* **Porcentaje de Coincidencia:** Se convalida cuando el contenido del sílabo coincide en un mínimo del **70% al 80%** de competencias y créditos.
* **Traslado Interno:** Cambio entre programas del IESTP Hermanos Cárcamo (sujeto a vacantes disponibles al inicio del semestre).`
  },
  {
    id: 'faq-bienestar',
    titulo: 'Bienestar Estudiantil, Seguro SIS y Servicios al Alumno',
    keywords: ['bienestar', 'seguro', 'sis', 'topico', 'salud', 'deportes', 'cultural', 'psicologia', 'atencion medica'],
    categorias: ['bienestar'],
    locucion: "¡Hola! En bienestar estudiantil cuentas con afiliación gratuita al Seguro Integral de Salud, tópico de primeros auxilios, tutoría psicopedagógica y talleres deportivos. ¡En tu pantalla puedes ver todos los beneficios!",
    respuesta: `🏥 **Servicios de Bienestar Estudiantil HERCAR:**
* 🩺 **Seguro Integral de Salud (SIS):** Como estudiante de educación superior pública, tienes derecho a afiliación y atención gratuita a través del Seguro Integral de Salud (SIS Gratuito).
* 🩹 **Tópico de Primeros Auxilios:** Atención inmediata ante emergencias de salud dentro de la sede institucional.
* ⚽ **Talleres y Deportes:** Campeonatos inter-carreras de fulbito, vóley, danzas folclóricas y participación en aniversarios de Paita.
* 🤝 **Consejería y Tutoría:** Cada aula cuenta con un docente tutor para acompañamiento psicopedagógico y prevención de deserción escolar.`
  },
  {
    id: 'faq-matricula-paso-a-paso',
    titulo: 'Paso a Paso de Matrícula y Pagos: ¿Qué pago, dónde voy y qué hago?',
    keywords: ['matricula', 'paso a paso', 'que pago', 'donde voy', 'que hago', 'como matricularme', 'proceso matricula', 'pago matricula', 'donde pagar', 'voucher matricula', 'donde registrar', 'cuanto pago'],
    categorias: ['pagos', 'tramites'],
    locucion: "¡Hola! Con mucho gusto te explico el proceso oficial de matrícula: realizas el pago de doscientos cincuenta soles únicamente en ventanilla del Banco de la Nación a la cuenta cero cero, seis tres ocho, cero cero, dos tres seis uno, recuerda que no se paga en Págalo punto pe ni en agentes. Luego registras tu voucher en pagos punto i e s hercar punto edu punto pe, sacas tres copias de la boleta para Tesorería y entregas una copia sellada en Secretaría Académica.",
    respuesta: `📋 **Guía Oficial de Matrícula en el IESTP Hermanos Cárcamo (ieshercar.edu.pe):**

1️⃣ **¿QUÉ PAGO Y CUÁNTO ES?**
* En el instituto **NO se pagan mensualidades** por ser educación superior pública.
* El derecho de **Matrícula Semestral es de S/. 250.00** (para alumnos regulares).

2️⃣ **¿DÓNDE PAGO? (SOLO EN VENTANILLA DEL BANCO DE LA NACIÓN)**
* ⚠️ **No se realizan pagos por Págalo.pe ni en agentes.**
* Acércate presencialmente a una **ventanilla del Banco de la Nación** y dicta la **Cuenta Corriente N° \`00-638-002361\`** a nombre del *IESTP Hermanos Cárcamo*.
* Brinda siempre el **DNI y nombres completos del estudiante** (aun cuando el pago lo haga otra persona).

3️⃣ **¿QUÉ HAGO DESPUÉS DE PAGAR?**
* Ingresa al portal [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/), registra tu voucher del Banco de la Nación y genera tu **Boleta Electrónica**.
* Si el pago es para el **Curso de Inglés**, la cuenta específica es **\`00-638-025736\`** y debes sacar **2 copias** al voucher y entregarlas en **Tesorería**.

4️⃣ **PRESENTACIÓN EN TESORERÍA Y SECRETARÍA ACADÉMICA:**
* Acércate a la oficina de **Tesorería** en el campus (Av. Miguel Grau . Urb. El Parque - Mz. A - Lote 01 - Paita, Lunes a Viernes de 8:00 a.m. a 3:00 p.m.) con el **voucher original + 3 copias de la boleta electrónica** para su sellado y firma.
* Entrega **1 copia sellada y firmada** en **Secretaría Académica** para completar tu matrícula en [sistema.ieshercar.edu.pe](https://sistema.ieshercar.edu.pe/acceso).`
  },
  {
    id: 'faq-que-hago-despues-de-pagar',
    titulo: '¿Qué hago después de pagar en el Banco de la Nación? (Dónde ir y qué presentar)',
    keywords: ['despues de pagar', 'ya pague', 'donde llevo el voucher', 'que hago con el voucher', 'subir voucher', 'validar voucher', 'donde ir', 'oficina pagos', 'caja'],
    categorias: ['pagos'],
    locucion: "¡Hola! Después de pagar en ventanilla del Banco de la Nación, registra tu voucher en pagos punto i e s hercar punto edu punto pe para generar tu boleta electrónica, y preséntala en Tesorería del instituto con sus copias según el trámite.",
    respuesta: `🧾 **¿Ya pagaste en ventanilla del Banco de la Nación? Sigue estos pasos obligatorios:**

1. **Registra tu Voucher Online:** Ingresa a [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/) con tu DNI, registra los datos del voucher para generar tu **boleta electrónica**.
2. **Para Matrícula o Trámites (Cta. \`00-638-002361\`):** Presenta el voucher original y **3 copias de la boleta** en **Tesorería** para sellado y entrega 1 copia sellada/firmada en **Secretaría Académica** (para Examen de Suficiencia y Título se adjunta boleta electrónica + copia sellada por Tesorería).
3. **Para Curso de Inglés (Cta. \`00-638-025736\`):** Saca **2 copias al voucher** y entrégalos directamente en **Tesorería**, en la oficina del instituto.`
  },
  {
    id: 'faq-ingles-titulacion-minedu',
    titulo: 'Curso de Inglés Institucional: Requisito Obligatorio de Titulación MINEDU',
    keywords: ['ingles', 'idioma', 'curso de ingles', 'titulacion ingles', 'minedu ingles', 'nivel a2', 'convalidar ingles', 'donde estudiar ingles', 'ingles obligatorio', 'pago ingles', 'cuenta ingles', '00-638-025736'],
    categorias: ['academico', 'tramites', 'pagos'],
    locucion: "¡Hola! Para titularte profesionalmente es indispensable acreditar el nivel básico A dos de inglés. Recuerda que el pago del curso se realiza en la cuenta específica del Banco de la Nación cero cero, seis tres ocho, cero dos cinco siete tres seis, y debes entregar dos copias de tu voucher en Tesorería. En tu pantalla te dejé los detalles.",
    respuesta: `🌐 **Reglamento del Curso de Idioma Extranjero (Inglés):**

* **¿Es Obligatorio?** **SÍ.** De acuerdo a la **Ley de Institutos N° 30512** y los lineamientos académicos del MINEDU, todo estudiante de educación superior tecnológica debe acreditar el **Nivel Básico A2 concluido** para tramitar su **Título Profesional Técnico a Nombre de la Nación**.
* 💳 **Pago Oficial del Curso de Inglés:** Se abona en el Banco de la Nación a la Cuenta Corriente N° **\`00-638-025736\`**.
* 📄 **Voucher:** Debes **sacar 2 copias legibles al voucher** y entregarlos en la oficina de **Tesorería** del instituto en Paita Alta.
* ⚠️ **Aviso de Tesorería (Lic. Omar García Reto):** Todos los participantes deben regularizar adeudos para no perjudicar la entrega de certificados del grupo ni el trámite de titulación. Coordinar con Tesorería (Srta. Tania Herrera Cruz).
* **¿Dónde se estudia?**
  1. **En el IESTP Hermanos Cárcamo:** El instituto dicta los módulos de inglés técnico y talleres de idiomas orientados a las carreras (Computación e Informática, Administración de Negocios Internacionales, Contabilidad y Desarrollo Pesquero y Acuícola).
  2. **Semi-presencial y Virtual:** Clases flexibles diseñadas para que los estudiantes cumplan las 120 horas lectivas requeridas.
* **¿Se puede convalidar si ya estudié inglés?**
  - **SÍ.** Si cuentas con certificado o constancia de nivel básico concluido emitido por un Centro de Idiomas universitario o instituto reconocido (ej. ICPNA, Británico, UNP), preséntalo por **Mesa de Partes** con un FUT solicitando la convalidación oficial.
* **¿A dónde acudir por consultas?**
  - A la **Jefatura de Unidad Académica**, **Tesorería** o **Secretaría General** en el campus central de Paita Alta.`
  },
  {
    id: 'faq-limite-edad',
    titulo: '¿Hay límite de edad para postular o estudiar en el instituto?',
    keywords: ['edad', 'limite de edad', 'edad maxima', 'edad minima', 'tengo 30', 'tengo 40', 'tengo 50', 'puedo estudiar si soy mayor', 'hasta que edad', 'edad para postular'],
    categorias: ['admision', 'general'],
    locucion: "¡Hola! En el Instituto Hermanos Cárcamo no hay ningún límite de edad. Solo necesitas haber terminado la secundaria y muchas personas que trabajan estudian con nosotros para superarse profesionalmente. ¡Todos son bienvenidos!",
    respuesta: `🎉 **¡NO HAY LÍMITE DE EDAD PARA ESTUDIAR!**

En el **IESTP "Hermanos Cárcamo" de Paita**, la educación pública es inclusiva y para todos:
* **Requisito único de estudios:** Haber culminado la educación secundaria completa (de 1° a 5° año) en cualquier colegio del Perú o convalidación extranjera.
* **Sin importar tu edad:** Si tienes 17, 25, 40 o más de 50 años, tienes exactamente el mismo derecho a postular, ingresar y titularte como Profesional Técnico a Nombre de la Nación.
* **Adultos que trabajan:** Muchos de nuestros alumnos son personas que trabajan en el puerto, plantas pesqueras o mypes y buscan superarse con un título oficial gratuito.`
  },
  {
    id: 'faq-uniforme-vestimenta',
    titulo: '¿Se usa uniforme institucional o cómo es la vestimenta?',
    keywords: ['uniforme', 'vestimenta', 'ropa', 'como ir vestido', 'mandil', 'chaleco', 'camisa', 'codigo de vestimenta'],
    categorias: ['academico', 'general'],
    locucion: "¡Hola! Para las clases teóricas la vestimenta es casual formal, mientras que el uniforme institucional se usa en ceremonias cívicas y visitas a empresas. En talleres y laboratorios se exige calzado cerrado y equipos de protección.",
    respuesta: `👕 **Uso de Uniforme y Vestimenta en el Campus:**

* **Para Clases Teóricas:** Ropa casual formal y decorosa (pantalón, polo o camisa, calzado cerrado). No se permite el ingreso con sandalias playeras ni shorts por normas de seguridad en talleres.
* **Uniforme Institucional:** Se utiliza en ceremonias oficiales, izamientos, desfiles cívicos y visitas técnicas a empresas (camisa/blusa institucional con el logo bordado del IESTP Hermanos Cárcamo y pantalón de vestir).
* **Talleres y Laboratorios Especializados:**
  - 💻 **Computación e Informática:** Polo institucional y calzado dieléctrico para mantenimiento de computadoras y cableado estructurado.
  - 🐟 **Desarrollo Pesquero y Acuícola:** Mandil blanco o mameluco de trabajo, botas impermeables y gorro protector para plantas piloto y laboratorios de calidad marina.
  - 🚢 **Negocios y Contabilidad:** Presentación ejecutiva para sustentaciones y ferias empresariales.`
  },
  {
    id: 'faq-trabajar-y-estudiar',
    titulo: '¿Puedo trabajar y estudiar al mismo tiempo en el instituto?',
    keywords: ['trabajar y estudiar', 'puedo trabajar', 'estudio y trabajo', 'chamba y estudio', 'trabajo y quiero estudiar', 'horarios para trabajar'],
    categorias: ['academico', 'bienestar'],
    locucion: "¡Hola! Sí puedes trabajar y estudiar al mismo tiempo. Las clases son por la mañana hasta la una y quince de la tarde, y si tu empleo está relacionado a tu carrera, puedes convalidar tus horas de trabajo como prácticas preprofesionales.",
    respuesta: `💼 **¡SÍ, ES TOTALMENTE COMPATIBLE!**

El IESTP Hermanos Cárcamo brinda facilidades para que los estudiantes puedan generar ingresos y formarse profesionalmente:
* ⏰ **Turno Diurno Fijo:** Las clases presenciales se desarrollan en las mañanas de **8:00 a.m. a 1:15 p.m.**, dejándote las tardes y noches libres para trabajar.
* 📚 **Aula Virtual 24/7:** Las grabaciones de sesiones, materiales, lecturas y tareas están disponibles en [aula.ieshercar.edu.pe](https://aula.ieshercar.edu.pe/) a cualquier hora.
* 🤝 **Convalidación de tu Trabajo como Prácticas (EFSRT):** Si trabajas en un puesto afín a tu carrera (ej. en una agencia de aduanas, empresa pesquera, estudio contable o soporte técnico), ¡puedes convalidar tus horas de trabajo como tus Prácticas Preprofesionales oficiales!`
  },
  {
    id: 'faq-sueldos-empleabilidad',
    titulo: '¿Cuánto gana un egresado técnico y cuál es la demanda laboral en Paita?',
    keywords: ['cuanto gana', 'sueldo', 'salario', 'cuanto pagan', 'remuneracion', 'empleabilidad', 'cuanto voy a ganar', 'chamba', 'bolsa de trabajo sueldos'],
    categorias: ['carreras', 'bolsa_trabajo'],
    locucion: "¡Hola! Por la cercanía al Puerto de Paita y las plantas exportadoras, nuestros egresados técnicos tienen alta demanda laboral y sueldos que van desde dos mil doscientos hasta más de cuatro mil soles según la especialidad. En tu pantalla tienes el reporte.",
    respuesta: `💰 **Estimación Salarial y Demanda Laboral en Paita y Piura:**

Por la cercanía al **Puerto de Paita (TPE)**, plantas congeladoras, agencias marítimas y sector agroindustrial, los profesionales técnicos del IESTP Hermanos Cárcamo tienen alta demanda:

1. 💻 **Computación e Informática:**
   * *Practicante / Asistente inicial:* S/. 1,025 a S/. 1,500 mensuales.
   * *Técnico Especialista en Servidores, Redes o Software:* **S/. 2,200 a S/. 4,500+** (posibilidad de trabajo remoto para Lima y el extranjero).
2. 🚢 **Negocios Internacionales (ANI):**
   * *Asistente de Aduanas / Operaciones Portuarias:* S/. 1,300 a S/. 2,000.
   * *Coordinador de Exportaciones / Despachador de Aduana Oficial:* **S/. 2,500 a S/. 5,000+**.
3. 📊 **Contabilidad:**
   * *Asistente Contable / Facturación SUNAT:* S/. 1,200 a S/. 1,800.
   * *Analista de Costos Pesqueros / Tributario:* **S/. 2,000 a S/. 4,000+** (más ingresos por asesorías contables independientes a mypes).
4. 🐟 **Desarrollo Pesquero y Acuícola (DPA):**
   * *Inspector de Calidad Junior:* S/. 1,400 a S/. 2,200.
   * *Jefe de Aseguramiento de Calidad HACCP / Supervisor Acuícola:* **S/. 2,800 a S/. 6,000+** en plantas exportadoras de pota y langostino.`
  },
  {
    id: 'faq-recuperar-contrasena',
    titulo: '¿Cómo recupero mi clave del Sistema Académico o Aula Virtual?',
    keywords: ['olvide mi clave', 'perdi mi contrasena', 'recuperar clave', 'no puedo entrar al aula', 'no puedo entrar al sistema', 'acceso bloqueado', 'cambiar clave', 'reseteo de clave'],
    categorias: ['plataformas', 'academico'],
    locucion: "¡Hola! Si olvidaste tu clave del Sistema Académico, recuerda que tu usuario es tu D N I. Puedes solicitar el restablecimiento escribiendo por WhatsApp a Secretaría o mediante el enlace de recuperación en el Aula Virtual.",
    respuesta: `🔑 **Recuperación de Claves y Accesos Institucionales:**

Si olvidaste o bloqueaste tu contraseña de las plataformas del instituto:
1. 💻 **Sistema Académico (sistema.ieshercar.edu.pe):**
   * Tu usuario es tu **número de DNI**.
   * Si es tu primer ingreso o se reseteó, la clave predeterminada suele ser tu DNI o la asignada en tu Ficha de Matrícula.
   * Si no ingresa, envía un mensaje al WhatsApp de Secretaría o a Mesa de Partes Virtual solicitando *"Reseteo de contraseña del Sistema Académico"* adjuntando foto de tu DNI.
2. 📚 **Aula Virtual (aula.ieshercar.edu.pe):**
   * Haz clic en el enlace *"¿Olvidó su nombre de usuario o contraseña?"* en la pantalla de acceso.
   * Escribe tu correo electrónico registrado para recibir el enlace de cambio.
3. 📱 **Atención inmediata:** Escribe por WhatsApp al **+51 969 100 257** de Lunes a Viernes de 8:00 a.m. a 1:00 p.m.`
  },
  {
    id: 'faq-justificar-inasistencias',
    titulo: '¿Cómo y en qué plazo se justifican las inasistencias a clases?',
    keywords: ['justificar falta', 'justificar inasistencia', 'falte a clases', 'estoy enfermo', 'justificante', 'certificado medico', 'plazo justificar', 'no desaprobar por falta'],
    categorias: ['academico', 'reglamento'],
    locucion: "¡Hola! Tienes un plazo de cinco días hábiles para justificar tus faltas por motivos de salud o trabajo en Secretaría. Esto es muy importante para evitar el límite del treinta por ciento de faltas y no quedar inhabilitado.",
    respuesta: `📝 **Procedimiento de Justificación de Inasistencias:**

Para evitar superar el límite del 30% de inasistencias y quedar en condición de **DPI (Desaprobado por Inasistencias)**:
* ⏰ **Plazo Máximo:** Tienes hasta **5 días hábiles** contados desde el día de la falta para presentar tu justificación.
* 📄 **Documentos a Presentar:**
  - **Por Salud:** Certificado médico de ESSALUD, MINSA, posta médica o clínica particular con sello del médico tratante.
  - **Por Trabajo / Fuerza Mayor:** Constancia laboral timbrada por la empresa o documento que sustente la emergencia.
* 📍 **¿Dónde se entrega?**
  - Presenta un FUT (Formulario Único de Trámite) en la **Secretaría Académica** o por la [Mesa de Partes Virtual](https://ieshercar.edu.pe/registro-tramite/) dirigido a la Jefatura de Unidad Académica.`
  },
  {
    id: 'faq-efsrt-practicas-horas',
    titulo: 'Prácticas Preprofesionales (EFSRT): Horas, requisitos y convalidación',
    keywords: ['practicas', 'efsrt', 'horas de practicas', 'cuantas horas', 'carta de presentacion', 'informe de practicas', 'donde hacer practicas', 'experiencias formativas'],
    categorias: ['academico', 'tramites'],
    locucion: "¡Hola! Para titularte debes cumplir ochocientas veinte horas de prácticas preprofesionales distribuidas en los tres módulos de tu carrera. En tu pantalla te muestro los pasos para solicitar tu carta de presentación.",
    respuesta: `🏢 **Guía de Experiencias Formativas en Situaciones Reales de Trabajo (EFSRT):**

Las EFSRT son obligatorias para obtener los Certificados Modulares y el Título Profesional Técnico:
* ⏱️ **Total de Horas:** Se deben cumplir **820 horas en total** divididas progresivamente en los 3 módulos:
  - **Módulo I:** 240 a 260 horas lectivas.
  - **Módulo II:** 280 horas lectivas.
  - **Módulo III:** 300 horas lectivas.
* 📋 **Paso a Paso:**
  1. Solicita tu **Carta de Presentación** en Secretaría General indicando el nombre de la empresa aliada en Paita o Piura.
  2. Desarrolla tus actividades bajo el Plan de Prácticas autorizado por tu Coordinador de Carrera.
  3. Al terminar, la empresa emite tu **Constancia de Prácticas** con evaluación de desempeño.
  4. Presentas tu **Informe Final de EFSRT** para aprobación y emisión de tu Certificado Modular.`
  },
  {
    id: 'faq-como-titularme',
    titulo: 'Requisitos para Trámite de Título Profesional y Examen de Suficiencia Profesional',
    keywords: ['como me titulo', 'titulacion', 'requisitos para titularme', 'tesis', 'plan de negocios', 'examen de suficiencia', 'tramite de titulo', 'titulo a nombre de la nacion', 'formato y caligrafiado', 'ficha de actividades'],
    categorias: ['titulacion', 'academico', 'tramites'],
    locucion: "¡Hola! Para obtener tu Título Profesional debes presentar tu expediente foliado en folder A cuatro con sobre manila A cuatro, abonando sesenta soles por formato y caligrafiado y cien soles por derecho de título en la cuenta cero cero, seis tres ocho, cero cero, dos tres seis uno del Banco de la Nación. Si vas a solicitar Examen de Suficiencia Profesional, el derecho es de doscientos soles a esa misma cuenta.",
    respuesta: `🎓 **Requisitos Oficiales para Título Profesional y Examen de Suficiencia (Cta. BN N° \`00-638-002361\`):**

📄 **1. TRÁMITE DE TÍTULO PROFESIONAL (Expediente debidamente foliado en folder A/4 + sobre manila A4):**
1. Solicitud dirigida al Director General, solicitando obtención de Título Profesional.
2. Certificado de Estudios de Educación Secundaria (original firmado por Director de I.E. con código virtual y código QR).
3. Certificado de Estudios de Educación Superior (original).
4. Partida de Nacimiento (original actualizada).
5. Copia a color de DNI legalizada por Notario (totalmente nítida en nombre completo, fecha de nacimiento y N° de DNI).
6. Dos (02) fotografías tamaño pasaporte (fondo blanco, revelada no impresa, vestimenta formal, sin accesorios).
7. Copia a color de Certificado de Inglés Básico.
8. Pago por **Formato y Caligrafiado de Título**: Boleta electrónica original + 1 copia sellada por Tesorería — **S/. 60.00**.
9. Pago por **Derecho de Título Profesional**: Boleta electrónica original + 1 copia sellada por Tesorería — **S/. 100.00**.
10. **Ficha de Actividades**: Copia (solo egresados del Sistema Tradicional del 2008 hacia abajo) — Derecho: **S/. 12.00**.

📝 **2. REQUISITOS PARA EXAMEN DE SUFICIENCIA PROFESIONAL (Expediente debidamente foliado ante el Coordinador de tu Programa):**
1. Solicitud dirigida al Director General pidiendo programar el Examen de Suficiencia Profesional.
2. Copia a color de la Constancia de No Adeudar.
3. Copia a color de DNI.
4. Copia a color de ambos lados de los **tres (03) Certificados Modulares**.
5. Copia a color de ambos lados del **Certificado de Actualización** según carrera (sólo egresados del 2021 hacia atrás).
6. Copia a color de ambos lados del **Curso de Inglés Básico**.
7. Boleta electrónica de pago y copia sellada por Tesorería por derecho de Examen de Suficiencia — **S/. 200.00 soles** (Cta. Cte. BN N° \`00-638-002361\`).`
  },
  {
    id: 'faq-como-llegar-paita',
    titulo: '¿Cómo llegar al IESTP Hermanos Cárcamo en Paita Alta?',
    keywords: ['como llegar', 'donde queda el instituto', 'direccion exacta', 'colectivo', 'combi', 'desde piura', 'desde sullana', 'transporte paita', 'paradero'],
    categorias: ['contacto', 'general'],
    locucion: "¡Hola! El instituto está ubicado en la avenida Miguel Grau, urbanización El Parque, en Paita Alta. Si vienes en transporte público, cualquier colectivo que sube de Paita Baja te deja en la puerta principal.",
    respuesta: `📍 **Ubicación y Guía de Transporte para Llegar al Campus:**

* 📌 **Dirección:** Av. Miguel Grau – Urb. El Parque Mz. A Lt. 01, Paita Alta, Piura.
* 🚗 **Cómo llegar según tu lugar de origen:**
  - **Desde Paita Baja (Puerto / Centro):** Toma los colectivos o mototaxis que suben por la Av. Miguel Grau hacia Paita Alta; bajarse en la entrada de la Urb. El Parque (referencia: IESTP Hermanos Cárcamo).
  - **Desde Piura:** Toma los buses o autos colectivos en el Terminal de Piura hacia Paita (buses Dora, EPPO u otros colectivos). Bajar en el paradero de Paita Alta antes de descender al puerto.
  - **Desde Sullana:** Toma el transporte directo Sullana - Paita y desciende en el cruce de Paita Alta.
* 🗺️ [Abrir Ubicación en Google Maps](https://maps.google.com/?q=IESTP+Hermanos+Carcamo+Paita)`
  },
  {
    id: 'faq-diferencia-cepre-ordinario',
    titulo: 'Diferencias entre la Academia CEPRE-HERCAR y el Examen Ordinario',
    keywords: ['diferencia cepre ordinario', 'cepre o examen', 'que es cepre', 'ingreso directo', 'examen ordinario', 'cual conviene mas'],
    categorias: ['admision'],
    locucion: "¡Hola! La academia Cepre te ofrece preparación intensiva con ingreso directo por evaluaciones continuas, mientras que el examen ordinario es una prueba única de admisión. Ambas modalidades te dan una vacante pública sin mensualidades.",
    respuesta: `⚖️ **Comparativa: Academia CEPRE vs. Examen Ordinario:**

* 🏆 **Academia CEPRE-HERCAR:**
  - **Modalidad:** Ciclo intensivo de preparación pre-académica (de enero a marzo).
  - **Ventaja principal:** **INGRESO DIRECTO** sin rendir el examen general de admisión, para quienes alcancen los mejores puestos en las evaluaciones continuas quincenales.
  - **Para quién es:** Recomendado para estudiantes que quieren nivelar matemáticas, lenguaje y ciencias antes de empezar la carrera.
* 📝 **Examen Ordinario de Admisión:**
  - **Modalidad:** Examen único general de 100 preguntas de opción múltiple.
  - **Ventaja principal:** Es una evaluación de un solo día para quienes ya tienen preparación secundaria completa.
  - **Ambas opciones otorgan la misma vacante 100% gratuita para cualquiera de las 4 carreras.**`
  },
  {
    id: 'faq-carnet-pasaje-beneficios',
    titulo: 'Carné de Educación Superior MINEDU: Derechos del Medio Pasaje',
    keywords: ['carnet', 'carne', 'medio pasaje', 'pasaje escolar', 'ley 26271', 'cuanto pago en combi', 'cuanto dura el carne'],
    categorias: ['bienestar', 'tramites'],
    locucion: "¡Hola! Con tu carné de educación superior del Minedu tienes derecho al medio pasaje urbano e interurbano todos los días de la semana. En tu pantalla tienes los requisitos para tramitarlo con Secretaría.",
    respuesta: `🚌 **Derecho de Medio Pasaje con el Carné Oficial MINEDU:**

* 📜 **Amparo Legal:** Regulado por la **Ley N° 26271**, que establece que los estudiantes de educación superior universitaria y técnica pagan un **máximo del 50% de la tarifa del pasaje adulto**.
* ⏰ **Vigencia y Horario:** Válido los 7 días de la semana (Lunes a Domingo) de **5:00 a.m. a 12:00 de la medianoche** en transporte urbano e interurbano (Paita - Sullana - Piura).
* 📋 **Requisitos para solicitarlo:** Estar matriculado formalmente en el semestre vigente, foto digital formal a color fondo blanco y voucher de pago de la tasa oficial fijada por el MINEDU (aprox. S/ 15 a S/ 20).`
  },
  {
    id: 'faq-computadoras-laboratorios',
    titulo: 'Infraestructura, Talleres de Cómputo, Laboratorios y Wifi',
    keywords: ['laboratorios', 'computadoras', 'taller de computo', 'wifi', 'internet', 'aulas', 'equipamiento', 'plantas piloto', 'equipos'],
    categorias: ['institucional', 'academico'],
    locucion: "¡Hola! Contamos con centros de cómputo modernos con fibra óptica, laboratorios de redes y telecomunicaciones, plantas piloto de calidad pesquera y talleres contables con software profesional. En tu pantalla puedes ver nuestras instalaciones.",
    respuesta: `🖥️ **Infraestructura y Equipamiento Tecnológico del IESTP Hermanos Cárcamo:**

El campus de Paita Alta cuenta con ambientes diseñados para el aprendizaje práctico:
* 💻 **Centros de Cómputo de Computación e Informática:** Computadoras actualizadas con software de desarrollo (Visual Studio Code, Python, Node.js, Packet Tracer, Android Studio, servidores Linux y Windows Server).
* 🌐 **Conectividad:** Red de fibra óptica y zonas de wifi estudiantil para investigación y acceso al Aula Virtual.
* 🐟 **Plantas Piloto y Laboratorio de Pesquería y Acuicultura:** Módulos de cultivo acuícola, tinas de prueba biológica, equipos de medición físico-química de agua y taller de armado de artes de pesca.
* 📊 **Aulas Climatizadas y Talleres Contables:** Equipadas con software contable profesional (Concar, Siscont, hojas electrónicas de cálculo avanzado y simuladores SUNAT).`
  },
  {
    id: 'faq-convalidacion-universidades',
    titulo: 'Convenios de Articulación y Convalidación con Universidades',
    keywords: ['convalidacion universitaria', 'convalidar con universidad', 'seguir estudios', 'ingenieria', 'licenciatura', 'bachiller', 'continuar estudios', 'universidades con convenio'],
    categorias: ['carreras', 'institucional'],
    locucion: "¡Hola! Al graduarte como profesional técnico, puedes convalidar tus tres años de estudio para continuar tu carrera universitaria en ingeniería de sistemas, administración o contabilidad. En tu pantalla te muestro las equivalencias.",
    respuesta: `🎓 **¡Continúa tus Estudios Universitarios tras Egresar!**

Gracias a la Ley de Institutos N° 30512, los egresados titulados del IESTP Hermanos Cárcamo pueden convalidar sus 3 años de carrera técnica para obtener su grado universitario:
* 🚀 **Equivalencias Directas:**
  - **Computación e Informática** ➡️ Convalida con **Ingeniería de Sistemas, Informática o Software**.
  - **ANI** ➡️ Convalida con **Administración de Empresas o Comercio Exterior**.
  - **Contabilidad** ➡️ Convalida con **Contabilidad y Finanzas / Auditoría**.
  - **Desarrollo Pesquero** ➡️ Convalida con **Ingeniería Pesquera o Acuícola**.
* 🏛️ **Opciones de Articulación:** Convenios y modalidades de traslado para graduados en universidades públicas y privadas de la región Piura y nacionales (modalidades para gente que trabaja o programas de complementación).`
  },
  {
    id: 'faq-pagos-digitales-yape-pagalo',
    titulo: '¿Se puede pagar por Págalo.pe, Yape, Plin o Agentes? — Canal Único Oficial',
    keywords: ['yape', 'plin', 'pagalo.pe', 'pagalo', 'transferencia', 'cci', 'interbancario', 'agente multired', 'bcp a banco de la nacion', 'como pagar sin ir al banco', 'canales de pago'],
    categorias: ['pagos'],
    locucion: "¡Atención! En el Instituto Hermanos Cárcamo NO se realizan pagos en Págalo punto pe, Yape, Plin ni en agentes. Todos los pagos se hacen únicamente de manera presencial en ventanilla del Banco de la Nación usando las dos cuentas oficiales del instituto.",
    respuesta: `⚠️ **Aviso Oficial Sobre Canales de Pago (IESTP Hermanos Cárcamo):**

❌ **NO se realizan pagos en Págalo.pe, Yape, Plin ni Agentes MultiRed.**  
✅ Todos los abonos se efectúan **ÚNICAMENTE de forma presencial en ventanillas del Banco de la Nación**, dictando el número de cuenta correcto y los datos (**DNI y nombres completos del estudiante**, aunque pague otra persona):

1. 🏦 **Cuenta Corriente N° \`00-638-002361\` (Banco de la Nación):**
   * Para **Matrícula Semestral (S/. 250.00)**, **Examen de Suficiencia Profesional (S/. 200.00)**, **Título Profesional** (S/. 60.00 Formato/Caligrafiado + S/. 100.00 Derecho de Título + S/. 12.00 Ficha Tradicional) y trámites TUPA.
   * Luego registra tu voucher en [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/) para generar la boleta electrónica y preséntalo en **Tesorería** del instituto.

2. 🇬🇧 **Cuenta Corriente N° \`00-638-025736\` (Banco de la Nación — Inglés):**
   * Exclusiva para pagos del **Curso de Inglés**.
   * Saca **2 copias a tu voucher** y entrégalos en **Tesorería**, en la oficina del instituto.`
  },
  {
    id: 'faq-croquis-campus-ambientes',
    titulo: 'Distribución y Croquis de Ambientes del Campus en Paita Alta',
    keywords: ['mapa del campus', 'croquis', 'ambientes', 'donde queda direccion', 'donde queda secretaria', 'donde queda el laboratorio', 'pabellones', 'aulas'],
    categorias: ['institucional', 'contacto'],
    locucion: "¡Hola! Nuestro campus cuenta con pabellón administrativo, centros de cómputo para sistemas, aulas climatizadas para negocios y contabilidad, planta piloto pesquera y biblioteca. En tu pantalla puedes ver la distribución de ambientes.",
    respuesta: `🗺️ **Distribución de Pabellones y Espacios del IESTP Hermanos Cárcamo:**

El campus institucional en Paita Alta está organizado en las siguientes zonas:
* 🏛️ **Pabellón Administrativo (Ingreso Principal):** Dirección General, Jefatura de Unidad Académica, Secretaría General, Mesa de Partes y Ventanilla de Caja.
* 💻 **Pabellón Tecnológico (Computación e Informática):** Laboratorios de Cómputo 1, 2 y 3 equipados con internet de alta velocidad, fibra óptica y taller de ensamblaje/redes.
* 🚢 **Pabellón de Negocios y Finanzas:** Aulas climatizadas de Contabilidad y Administración de Negocios Internacionales.
* 🐟 **Pabellón de Tecnología Marina (DPA):** Planta Piloto Pesquera, Laboratorio de Análisis de Calidad e Inocuidad HACCP y taller de artes de pesca.
* 📚 **Centro de Recursos de Aprendizaje:** Biblioteca física y acceso a la Biblioteca Virtual Latina.
* 🏥 **Unidad de Bienestar:** Tópico médico de atención gratuita SIS, departamento psicopedagógico, cafetín y losa polideportiva multiusos.`
  },
  {
    id: 'faq-calendario-2026-cronograma',
    titulo: 'Calendario Académico y Fechas Clave del Año 2026',
    keywords: ['calendario 2026', 'cronograma 2026', 'inicio de clases', 'cuando empiezan las clases', 'cuando terminan las clases', 'feriados', 'semana tecnica', 'aniversario'],
    categorias: ['academico', 'institucional'],
    locucion: "¡Hola! El inicio de clases del primer semestre está programado para el lunes treinta y uno de marzo de dos mil veintiséis. En tu pantalla tienes el cronograma completo de matrículas, aniversarios y evaluaciones.",
    respuesta: `📅 **Calendario Académico y Fechas Oficiales 2026:**

* 🚀 **Semestre Académico 2026-I:**
  - **Matrícula Regular:** Del 03 al 21 de Marzo de 2026.
  - **Matrícula Extemporánea:** Del 24 al 28 de Marzo de 2026.
  - **Inicio de Clases Lectivas:** **Lunes 31 de Marzo de 2026**.
  - **39° Aniversario Institucional:** **09 de Mayo de 2026** (Desfile cívico, sesión solemne y feria de proyectos).
  - **Evaluaciones de Medio Ciclo:** Del 26 al 30 de Mayo de 2026 (Semana 9).
  - **Cierre de Semestre y Evaluaciones Finales:** Finales de Julio de 2026.
  - **Semana de Recuperación / Subsanación:** Primera semana de Agosto de 2026.

* 🍂 **Semestre Académico 2026-II:**
  - **Inicio de Clases:** Mediados de Agosto de 2026.
  - **Semana de la Educación Técnico-Productiva:** Septiembre 2026.
  - **Clausura del Año Académico:** Diciembre 2026.`
  },
  {
    id: 'faq-certificados-secundaria-digital',
    titulo: '¿Cómo obtener tu Certificado Oficial de Secundaria por Internet?',
    keywords: ['certificado de secundaria', 'certificado minedu', 'como sacar certificado de colegio', 'certificado de estudios digital', 'certificado gratis'],
    categorias: ['admision', 'tramites'],
    locucion: "¡Hola! Puedes tramitar y descargar tu certificado oficial de estudios secundarios con firma digital de forma gratuita a través de la web del Ministerio de Educación: certificado punto minedu punto gob punto pe. En tu pantalla te dejé el enlace directo.",
    respuesta: `📄 **Cómo Descargar tu Certificado Oficial de Secundaria Gratis:**

Para postular a la admisión del IESTP Hermanos Cárcamo ya no necesitas ir a tu colegio antiguo:
1. Ingresa a la plataforma oficial del Ministerio de Educación: **[certificado.minedu.gob.pe](https://certificado.minedu.gob.pe/)**.
2. Haz clic en *"Solicitar Certificado de Estudios"*.
3. Ingresa tu número de DNI y fecha de nacimiento.
4. Selecciona tu colegio de egreso en Piura o cualquier región del país.
5. El sistema generará tu **Certificado Oficial con Firma Digital y Código QR** con valor legal pleno.`
  },
  {
    id: 'faq-tupa-tramites-lista',
    titulo: 'Guía Completa del TUPA 2026 Oficial (R.D. N° 020-2026) y Para Qué Sirve Cada Trámite',
    keywords: ['tupa', 'tupa 2026', 'tramites tupa', 'costos tramites', 'tasas institucionales', 'lista de tramites', 'cuanto cuesta cada tramite', 'todos los tramites', 'para que sirve el tupa', 'para que sirve cada tramite'],
    categorias: ['tramites'],
    locucion: "¡Hola! El Tupa dos mil veintiséis del Instituto Hermanos Cárcamo detalla sesenta y seis tasas oficiales divididas en dos cuentas del Banco de la Nación: la cuenta cero cero, seis tres ocho, cero cero, dos tres seis uno para matrícula, certificados, constancias, suficiencia y titulación; y la cuenta cero cero, seis tres ocho, cero veinticinco, siete tres seis para el curso de inglés, ciclo de actualización, academia pre tecno y ceremonia de graduación. En tu pantalla puedes ver cuánto cuesta y para qué sirve cada uno.",
    respuesta: `📋 **Compendio Oficial TUPA 2026 (R.D. N° 020-2026-ME-GRP-DREP-IESTP"HC"-DG):**
*Todos los pagos se realizan presencialmente en **ventanilla del Banco de la Nación** (NO en Págalo.pe ni agentes). Cta. Cte. Trámites TUPA: **\`00-638-002361\`** · Cta. Cte. Actividades Productivas/Inglés: **\`00-638-025736\`**.*

| N° | Trámite Oficial TUPA 2026 | Tasa (S/) | Cuenta BN | ¿Para qué sirve? |
|:---|:--------------------------|:----------|:----------|:-----------------|
| 1 | **Matrícula Ordinaria (Ingresantes/Regulares)** | S/ 250.00 | \`00-638-002361\` | Acredita tu vacante y estado de alumno regular del semestre |
| 2 | **Derecho Examen de Admisión** | S/ 200.00 | \`00-638-002361\` | Inscripción oficial para postular e ingresar a una carrera |
| 3 | **Certificado Modular (PPP / EFSRT)** | S/ 25.00 | \`00-638-002361\` | Acredita competencias de un módulo para trabajar o titularte |
| 4 | **Certificado de Estudios (Por Periodo / 6 Periodos)** | S/ 40.00 / S/ 240.00 | \`00-638-002361\` | Respalda notas oficiales para título, traslado o concursos |
| 5 | **Constancias (Egresado, Estudios, Matrícula, No Adeudar, Tercio, Trámite Título)** | S/ 15.00 c/u | \`00-638-002361\` | Demuestran tu condición académica, récord o ausencia de deudas |
| 6 | **Examen de Suficiencia Profesional / 2da Opción** | S/ 200.00 / S/ 100.00 | \`00-638-002361\` | Evaluación integral para optar el título profesional técnico |
| 7 | **Sustentación Trabajo de Aplicación Profesional** | S/ 200.00 | \`00-638-002361\` | Titulación mediante sustentación de proyecto productivo/innovador |
| 8 | **Derecho de Titulación + Formato de Título** | S/ 100.00 + S/ 60.00 | \`00-638-002361\` | Emisión, caligrafiado y registro nacional MINEDU del Título |
| 9 | **Convalidación UD (Interno/Externo) / PPP con Exp.** | S/ 30.00 / S/ 150.00 | \`00-638-002361\` | Reconoce cursos o experiencia laboral para no repetirlos |
| 10 | **Recuperación / Repitencia / Eval. Extraordinaria** | S/ 35 / S/ 200–300 | \`00-638-002361\` | Subsanar unidades didácticas desaprobadas sin atrasar egreso |
| 11 | **Reserva (Ingres.) / Licencia (2°-6°) / Reincorporación** | S/ 60 / S/ 100 / S/ 65 | \`00-638-002361\` | Pausar legalmente estudios sin perder vacante y retornar luego |
| 12 | **Curso Inglés Básico / Ciclo Actualización / Pre Tecno** | S/ 400.00 c/u | \`00-638-025736\` | Idioma obligatorio para título, actualización o preparación Pre |`
  },
  {
    id: 'faq-fut-mesa-de-partes',
    titulo: '¿Cómo llenar y presentar el Formulario Único de Trámite (FUT)?',
    keywords: ['fut', 'formulario unico de tramite', 'llenar fut', 'mesa de partes', 'presentar fut', 'modelo de fut', 'solicitud fut', 'descargar fut'],
    categorias: ['tramites'],
    locucion: "¡Hola! Para presentar cualquier trámite en el instituto debes utilizar el Formulario Único de Trámite. Puedes generarlo directamente con nuestro botón Generar FUT en la parte superior, o ingresar a la mesa de partes virtual las veinticuatro horas del día.",
    respuesta: `📄 **Guía para la Generación y Presentación del FUT Institucional:**

El **Formulario Único de Trámite (FUT)** es el documento oficial mediante el cual solicitas trámites académicos y administrativos ante la Dirección General:

* ⚡ **Generador de FUT en Pantalla:** Puedes pulsar el botón azul **"Generar FUT"** en la barra superior o escribir tus datos para previsualizar y descargar tu solicitud en formato PDF listo para imprimir o enviar.
* 📋 **Datos requeridos en el formulario:**
  1. **Sumilla:** Resumen claro del pedido (Ej: *"Solicito Emisión de Certificado Modular I"* o *"Solicito Justificación de Inasistencia"*).
  2. **Datos Personales:** Apellidos y nombres completos, DNI, dirección actual en Paita o Piura, celular y correo electrónico.
  3. **Programa de Estudio y Semestre:** Carrera técnica (Computación e Informática, ANI, CONTA o DPA), ciclo y turno (diurno o nocturno).
  4. **Fundamentación:** Exposición breve de los hechos y base de la solicitud.
  5. **Anexos adjuntos:** Copia de DNI, voucher del Banco de la Nación y sustentos respectivos.
* 🌐 **Canales de Recepción:**
  - **Mesa de Partes Virtual 24/7:** [sistema.ieshercar.edu.pe/registro-tramite/](https://sistema.ieshercar.edu.pe/registro-tramite/)
  - **Mesa de Partes Presencial:** Campus Paita Alta (Lunes a Viernes de 8:00 a.m. a 3:00 p.m.).`
  },
  {
    id: 'faq-balotario-admision',
    titulo: 'Balotario Completo de Temas para el Examen de Admisión 2026',
    keywords: ['balotario', 'que viene en el examen', 'temas del examen', 'guia de examen', 'temario admision', 'balotario 2026', 'preguntas del examen', 'que estudiar'],
    categorias: ['admision'],
    locucion: "¡Hola! El examen ordinario de admisión consta de cien preguntas de opción múltiple con duración de tres horas. Abarca razonamiento matemático, razonamiento verbal, cultura general, ciencias y realidad de la región Piura. En tu pantalla tienes el temario detallado.",
    respuesta: `🎯 **Balotario Oficial y Estructura del Examen de Admisión 2026:**
*La prueba contiene 100 preguntas de opción múltiple (duración: 3 horas) distribuidas de la siguiente manera:*

1. 📐 **Razonamiento Lógico-Matemático (30% - 30 preguntas):**
   - Planteo de ecuaciones de primer y segundo grado.
   - Regla de tres simple directa e inversa, porcentajes y regla de interés.
   - Sucesiones numéricas, literales y figuras en serie.
   - Razones, proporciones y proporcionalidad geométrica.
   - Áreas, perímetros y análisis combinatorio elemental.
2. 📖 **Razonamiento Verbal y Comprensión Lectora (30% - 30 preguntas):**
   - Comprensión de textos científicos, económicos y descriptivos.
   - Sinónimos y antónimos contextuales.
   - Analogías verbales y términos excluidos.
   - Oraciones incompletas y conectores lógicos de causa, consecuencia y contraste.
3. 🏛️ **Cultura General y Realidad Regional / Nacional (20% - 20 preguntas):**
   - Historia y Geografía del Perú y de la Región Piura.
   - El Puerto de Paita, Terminales Portuarios Euroandinos (TPE) y comercio marítimo.
   - Héroes patrios: Miguel Grau Seminario y los Hermanos Cárcamo de Paita.
   - Poderes del Estado, Constitución Política y derechos ciudadanos.
4. 🔬 **Ciencias Básicas, Medio Ambiente y Tecnología (20% - 20 preguntas):**
   - Ecosistema del Mar Peruano, Corriente de Humboldt y biodiversidad marina.
   - Fundamentos de física y química aplicada a la materia y energía.
   - Tecnologías de la Información y Comunicación (TIC), ciberseguridad e internet.
   - Principios de higiene y normas sanitarias de inocuidad alimentaria (HACCP).`
  },
  {
    id: 'faq-certificacion-modular',
    titulo: '¿Cómo funciona la Certificación Modular Progresiva y para qué sirve?',
    keywords: ['certificacion modular', 'certificado modular', 'diploma modular', 'modulos formativos', 'titulo intermedio', 'certificados por ciclo'],
    categorias: ['academico', 'carreras'],
    locucion: "¡Hola! Las certificaciones modulares son diplomas oficiales del Ministerio de Educación que obtienes cada dos semestres al aprobar los cursos y prácticas de cada módulo. Te permiten trabajar formalmente en tu especialidad antes de terminar la carrera.",
    respuesta: `🥇 **Certificación Modular Progresiva — ¡Trabaja mientras estudias!**

En el IESTP Hermanos Cárcamo la formación técnica está dividida en **3 Módulos Formativos Oficiales**. Cada vez que completas un módulo (1 año académico / 2 semestres) obtienes un diploma con valor oficial MINEDU:

* 💻 **En Computación e Informática:**
  - **Módulo I (Ciclos I y II):** *Soporte Técnico, Mantenimiento de Equipos y Redes de Cómputo*.
  - **Módulo II (Ciclos III y IV):** *Desarrollo de Software y Gestión de Bases de Datos*.
  - **Módulo III (Ciclos V y VI):** *Administración de Plataformas, Infraestructura Cloud y Seguridad*.
* 🚢 **En ANI (Negocios Internacionales):**
  - **Módulo I (Ciclos I y II):** *Gestión Comercial y Administrativa de Negocios*.
  - **Módulo II (Ciclos III y IV):** *Operatividad Aduanera y Despacho de Exportación / Importación (DAM)*.
  - **Módulo III (Ciclos V y VI):** *Logística Internacional, Depósitos Portuarios y Cadena de Frío*.
* 📊 **En CONTA (Contabilidad):**
  - **Módulo I (Ciclos I y II):** *Procesos Contables, Libros Principales y Planillas PLAME*.
  - **Módulo II (Ciclos III y IV):** *Costos Industriales y Liquidación Tributaria SUNAT (SIRE / PDT)*.
  - **Módulo III (Ciclos V y VI):** *Formulación de Estados Financieros, Auditoría y Sistema SIAF-SP*.
* 🐟 **En DPA (Pesquería y Acuicultura):**
  - **Módulo I (Ciclos I y II):** *Extracción, Navegación Marina y Artes de Pesca*.
  - **Módulo II (Ciclos III y IV):** *Producción Acuícola y Granjas de Especies Marinas*.
  - **Módulo III (Ciclos V y VI):** *Procesamiento de Congelados / Conservas y Calidad HACCP*.`
  },
  {
    id: 'faq-planta-piloto-pesquera',
    titulo: 'Planta Piloto Pesquera, Congelados y Laboratorio de Control de Calidad HACCP',
    keywords: ['planta piloto', 'laboratorio pesquero', 'haccp', 'conservas', 'congelado de pota', 'maquinarias dpa', 'autoclaves', 'selladoras', 'sanipes'],
    categorias: ['carreras', 'institucional'],
    locucion: "¡Hola! El instituto cuenta con una moderna Planta Piloto Pesquera y laboratorio de microbiología marina donde los estudiantes aprenden en la práctica el procesamiento de congelados de pota y conservas de pescado bajo estrictas normas de calidad sanitaria.",
    respuesta: `🐟 **Planta Piloto Pesquera y Laboratorio de Control de Calidad (DPA):**

El IESTP Hermanos Cárcamo cuenta con una de las infraestructuras de formación pesquera y acuícola más completas del norte del país:

* 🥫 **Línea de Enlatado y Conservas:**
  - Selladora semiautomática de latas de hojalata y aluminio.
  - Autoclave vertical de esterilización térmica con registro termométrico.
  - Marmitas de cocción y mesas de fileteo en acero inoxidable quirúrgico AISI 316.
* ❄️ **Línea de Congelado y Procesamiento Hidrobiológico:**
  - Túnel de congelación rápida para pota (*Dosidicus gigas*), pescado blanco y conchas de abanico.
  - Cámara de almacenamiento a temperatura bajo cero (-18°C a -25°C).
  - Detector de metales y balanzas de precisión para empaque al vacío.
* 🔬 **Laboratorio de Análisis Sensorial y Microbiológico:**
  - Equipos de incubación para recuento de mesófilos, coliformes y *Salmonella*.
  - Refractómetros, pH-metros digitales y termocuplas de penetración.
  - Taller de armado, corte y reparación de redes de enmalle, cerco y palangre.`
  },
  {
    id: 'faq-laboratorios-apsti-cisco',
    titulo: 'Laboratorios de Cómputo de Computación e Informática, Academia Cisco, Linux y Servidores Cloud',
    keywords: ['laboratorios apsti', 'cisco', 'redes', 'computadoras', 'servidores', 'linux', 'packet tracer', 'programacion', 'hardware', 'software'],
    categorias: ['carreras', 'institucional'],
    locucion: "¡Hola! Para la carrera de Sistemas y Redes contamos con tres centros de cómputo con procesadores Core i7, fibra óptica dedicada, switches y routers Cisco para prácticas reales de cableado y servidores Linux en la nube.",
    respuesta: `💻 **Centros de Cómputo de Alta Tecnología para Computación e Informática:**

La carrera de **Computación e Informática** cuenta con equipamiento especializado de estándar corporativo:

* 🖥️ **Centros de Cómputo 1, 2 y 3:**
  - Estaciones de trabajo de alto rendimiento con procesadores Intel Core i7, 16 GB de RAM y almacenamiento SSD NVMe.
  - Monitores panorámicos de alta definición para programación y diseño web.
  - Conexión simétrica de fibra óptica dedicada para despliegues en la nube.
* 🌐 **Taller de Conectividad y Redes Cisco:**
  - Racks con routers y switches administrables Cisco Catalyst.
  - Patch panels, crimpadoras, herramientas Fluke para certificación de cableado estructurado Cat 6A.
  - Entorno de simulación de redes complejas con Cisco Packet Tracer y GNS3.
* ☁️ **Servidores y Entornos de Desarrollo:**
  - Virtualización con Proxmox, VMware y servidores locales Linux (Ubuntu Server / Debian / Rocky Linux).
  - Herramientas instaladas: Visual Studio Code, Git, Docker, Node.js, Python, MySQL Workbench, XAMPP, Android Studio y React.`
  },
  {
    id: 'faq-comercio-exterior-ani-vuce',
    titulo: 'Operaciones Aduaneras VUCE, DAM y Logística en el Puerto de Paita (ANI)',
    keywords: ['vuce', 'dam', 'aduanas', 'puerto de paita', 'tpe', 'incoterms', 'comercio exterior ani', 'agencia de aduana', 'exportacion pota mango'],
    categorias: ['carreras'],
    locucion: "¡Hola! Los estudiantes de Negocios Internacionales se capacitan directamente en el uso de la Ventanilla Única de Comercio Exterior, llenado de la Declaración Aduanera de Mercancías y logística de contenedores refrigerados en el Puerto de Paita.",
    respuesta: `🚢 **Operatividad Aduanera y Portuaria de Vanguardia (ANI):**

La carrera de **Administración de Negocios Internacionales** está directamente articulada con el movimiento logístico del **Puerto de Paita (Terminales Portuarios Euroandinos - TPE)**:

* 📦 **Ventanilla Única de Comercio Exterior (VUCE):** Capacitación en trámites sanitarios y fitosanitarios ante **SANIPES** (productos pesqueros), **SENASA** (mango, uva y banano orgánico) y **DIGESA**.
* 📋 **Declaración Aduanera de Mercancías (DAM):** Llenado y liquidación de tributos arancelarios de regímenes de exportación definitiva, importación para el consumo, drawback y admisión temporal.
* 🌐 **Incoterms 2020 y Logística de Contenedores:** Simulación y costeo de fletes marítimos en contenedores reefer (refrigerados) de 40 pies hacia Estados Unidos, la Unión Europea y Asia.
* 🔐 **Certificaciones Internacionales de Seguridad:** Conocimiento de las normas BASC (Alianza Empresarial para un Comercio Seguro) y OEA (Operador Económico Autorizado).`
  },
  {
    id: 'faq-contabilidad-sire-sunat',
    titulo: 'Tributación SIRE SUNAT, PDT 621, PLAME y Software Contable (CONTA)',
    keywords: ['sire', 'sire sunat', 'pdt 621', 'plame', 'concar', 'siscont', 'tributacion', 'impuestos', 'libros electronicos', 'declaracion sunat'],
    categorias: ['carreras'],
    locucion: "¡Hola! En la carrera de Contabilidad aprenderás a dominar el Sistema Integrado de Registros Electrónicos SIRE de la SUNAT, liquidar impuestos mensuales en el PDT, elaborar planillas en el PLAME y gestionar software como Concar.",
    respuesta: `📊 **Dominio Tributario y Tecnológico SUNAT (Contabilidad):**

El plan de estudios de **Contabilidad** forma profesionales con alta capacidad técnica para responder a las exigencias modernas de la administración tributaria:

* 🏛️ **Sistema Integrado de Registros Electrónicos (SIRE - SUNAT):**
  - Generación y aceptación de propuestas del Registro de Compras Electrónico (RCE) y Registro de Ventas e Ingresos Electrónico (RVIE).
  - Manejo de inconsistencias, reemplazos de propuesta y notas de crédito.
* 🧾 **Declaración y Liquidación Telemática:**
  - Formulario Virtual Declara Fácil N° 621 (IGV - Renta Mensual).
  - Planilla Electrónica Mensual (PLAME) y T-Registro para contratos laborales y aportes a EsSalud / ONP.
  - Declaración Jurada Anual del Impuesto a la Renta de Tercera Categoría.
* 💻 **Software y Herramientas Especializadas:**
  - Talleres prácticos con Concar, Siscont y software de gestión contable-financiera.
  - Manejo de Sistemas Integrados de Administración Financiera del Estado (SIAF-SP) para trabajar en municipalidades y entidades públicas.`
  },
  {
    id: 'faq-convenios-empresas-paita',
    titulo: 'Convenios Empresariales y Alianzas Estratégicas en Paita y Piura',
    keywords: ['convenios', 'empresas con convenio', 'alianzas', 'donde trabajar', 'hayduk', 'seafrost', 'tpe', 'empresas paita', 'bolsa laboral empresas'],
    categorias: ['institucional', 'tramites'],
    locucion: "¡Hola! El instituto mantiene convenios activos con las empresas pesqueras, logísticas y agroindustriales más importantes de la provincia de Paita, facilitando pasantías, prácticas profesionales remuneradas y empleo directo para nuestros egresados.",
    respuesta: `🤝 **Red de Convenios y Alianzas Estratégicas del IESTP Hermanos Cárcamo:**

Gracias a su ubicación estratégica en el polo pesquero y portuario más importante del norte del país, el instituto cuenta con vínculos directos con:

* 🚢 **Sector Portuario y Comercio Exterior:**
  - **Terminales Portuarios Euroandinos (TPE Paita):** Pasantías operativas en patio de contenedores y áreas administrativas.
  - **Ransa Comercial y Medlog:** Operaciones de almacenamiento aduanero y distribución física.
  - **Agencias Marítimas y de Aduanas de Paita:** Prácticas para asistentes de despacho aduanero.
* 🐟 **Sector Pesquero e Hidrobiológico:**
  - **Seafrost S.A.C.:** Planta congeladora líder en Paita (prácticas en aseguramiento de calidad HACCP y congelado de pota).
  - **Corporación Hayduk y Austral Group:** Plantas procesadoras de conservas y harina de pescado.
  - **Pesquera Diamante y Consorcio de Alimentos:** Puestos técnicos en producción y sanidad.
* 💼 **Sector Agroindustrial y Financiero:**
  - **Empresas agroexportadoras del Valle del Chira:** Exportación de banano orgánico, mango y uva.
  - **Caja Municipal de Piura y Cajas de Ahorro:** Plazas para asistentes contables y créditos.
  - **Municipalidad Provincial de Paita:** Convenios interinstitucionales de apoyo técnico y social.`
  },
  {
    id: 'faq-seguro-sis-estudiantil',
    titulo: 'Seguro Integral de Salud (SIS Gratuito) y Tópico de Salud',
    keywords: ['sis', 'seguro gratis', 'seguro sis', 'topico', 'medico', 'enfermedad', 'atencion medica', 'accidente estudiantil'],
    categorias: ['bienestar'],
    locucion: "¡Hola! Todos los estudiantes matriculados que no cuenten con EsSalud tienen derecho a afiliarse gratuitamente al Seguro Integral de Salud. En el campus contamos con un tópico médico de atención inmediata para cualquier emergencia de salud.",
    respuesta: `🏥 **Atención Médica y Seguro Integral de Salud (SIS Gratuito):**

En el marco de la política de bienestar estudiantil del Ministerio de Educación:

* 🛡️ **Afiliación al SIS Gratuito:**
  - Si no estás asegurado en EsSalud ni en un seguro privado, la **Oficina de Bienestar Estudiantil** tramita tu afiliación inmediata al SIS Gratuito.
  - Cobertura completa de consultas médicas, medicinas, exámenes de laboratorio, hospitalización y cirugías en postas médicas y en el **Hospital Las Mercedes de Paita**.
* 🩺 **Tópico Médico del Campus Paita Alta:**
  - Atención primaria de emergencias, primeros auxilios, curaciones y control de signos vitales.
  - Horario de atención: Lunes a Viernes de 8:00 a.m. a 2:00 p.m.
  - Para afiliarte solo debes acercarte con tu **DNI original** a la Oficina de Bienestar Estudiantil.`
  },
  {
    id: 'faq-reserva-matricula',
    titulo: '¿Cómo solicitar Reserva de Matrícula o Licencia de Estudios?',
    keywords: ['reserva de matricula', 'reservar matricula', 'licencia de estudios', 'dejar de estudiar temporalmente', 'guardar vacante', 'posponer estudios'],
    categorias: ['academico', 'tramites'],
    locucion: "¡Hola! Si por motivos de trabajo, salud o familiares necesitas suspender tus estudios, puedes solicitar formalmente la reserva de tu vacante hasta por dos semestres consecutivos para no perder tus cursos aprobados ni tu derecho de ingreso.",
    respuesta: `⏸️ **Guía para Solicitar Reserva de Matrícula (Licencia de Estudios):**

Si por razones de fuerza mayor no puedes continuar el semestre, reserva tu vacante formalmente para proteger tu récord académico:

* ⏳ **Plazo para Solicitar:** Debe tramitarse dentro de los primeros **30 días calendario** de iniciado el semestre lectivo.
* 📌 **Periodo Máximo:** Puedes reservar tu matrícula hasta por **2 semestres académicos consecutivos** (1 año lectivo).
* 📋 **Requisitos:**
  1. Formulario Único de Trámite (FUT) dirigido a la Dirección General exponiendo el motivo justificado.
  2. Voucher de pago del Banco de la Nación por derecho de Reserva de Matrícula (**S/. 30.00**).
  3. No registrar adeudos con biblioteca ni laboratorios.
* 🔄 **Reincorporación:** Al término de tu reserva, presentas solicitud de reincorporación quince días antes de iniciar el nuevo semestre para retomar tus clases con total normalidad.`
  },
  {
    id: 'faq-traslado-interno-externo',
    titulo: 'Requisitos para Traslados Internos y Traslados Externos',
    keywords: ['traslado', 'traslado interno', 'traslado externo', 'cambiar de carrera', 'venir de otra universidad', 'traslado desde piura', 'cambio de instituto'],
    categorias: ['academico', 'tramites'],
    locucion: "¡Hola! Si deseas cambiarte de carrera dentro del instituto o vienes de otra universidad o instituto público o privado, puedes solicitar traslado interno o externo antes del inicio del semestre académico. En tu pantalla tienes los requisitos.",
    respuesta: `🔀 **Modalidades de Traslado Estudiantil en el IESTP Hermanos Cárcamo:**

1. 🔄 **Traslado Interno (Cambio de Programa de Estudio dentro del Instituto):**
   - **Requisito:** Haber aprobado por lo menos el I Semestre en la carrera de origen (Computación e Informática, ANI, CONTA o DPA).
   - **Procedimiento:** Presentar FUT solicitando traslado y justificación vocacional durante el periodo de matrícula + tasa TUPA de S/. 40.00.
   - **Convalidación:** Los cursos transversales de formación general (comunicación, matemática, inglés, TIC) se convalidan automáticamente.

2. 🏛️ **Traslado Externo Nacional (Desde otro Instituto o Universidad):**
   - **Requisito:** Proceder de una institución de educación superior con autorización oficial del MINEDU o SUNEDU.
   - **Documentos:** Certificado oficial de estudios de la institución de procedencia, sílabos visados y constancia de no haber sido separado por sanción disciplinaria.
   - **Tasa TUPA:** S/. 70.00. La comisión académica evalúa créditos y emite Resolución Directoral de convalidación.`
  },
  {
    id: 'faq-bachiller-tecnico-sunedu',
    titulo: '¿Qué es el Grado de Bachiller Técnico y qué ventajas ofrece?',
    keywords: ['bachiller tecnico', 'grado de bachiller', 'bachillerato tecnico', 'ley 30512', 'diferencia entre bachiller y titulo', 'puedo hacer maestria'],
    categorias: ['academico', 'titulacion'],
    locucion: "¡Hola! La Ley de Institutos reconoce el Grado de Bachiller Técnico para egresados de carreras de tres años que aprueben un proyecto de aplicación. Te otorga rango superior para ascensos laborales y postular a maestrías en universidades.",
    respuesta: `🎓 **Grado de Bachiller Técnico (Amparo en la Ley N° 30512):**

El Grado de **Bachiller Técnico** es un grado académico de nivel superior que otorga prestigio y validez en el mercado profesional:

* 🚀 **¿Cómo se obtiene?**
  1. Haber aprobado satisfactoriamente los **120 créditos curriculares** de la carrera técnica (6 semestres).
  2. Haber culminado y sustentado un **Trabajo de Aplicación Profesional** o Proyecto de Innovación Tecnológica.
  3. Acreditar el dominio de un idioma extranjero (Inglés nivel A2).
* 🌟 **Beneficios y Ventajas Clave:**
  - **Continuidad de Estudios de Posgrado:** Permite postular directamente a diplomados y maestrías de especialización técnica y profesional en universidades nacionales e internacionales.
  - **Reconocimiento Salarial:** Habilita el acceso a plazas de nivel técnico profesional y escalas salariales superiores en el Estado (Ley SERVIR) y empresas privadas.
  - **Inscripción Oficial:** Se inscribe en el Registro Nacional de Grados y Títulos del Ministerio de Educación.`
  },
  {
    id: 'faq-actividades-extracurriculares',
    titulo: 'Deportes, Talleres Culturales y Proyección Social Estudiantil',
    keywords: ['deportes', 'campeonatos', 'talleres', 'aniversario', 'copa hercar', 'danzas', 'musica', 'actividades', 'feria'],
    categorias: ['institucional', 'bienestar'],
    locucion: "¡Hola! En el instituto promovemos el desarrollo integral: realizamos las olimpiadas deportivas Copa Hermanos Cárcamo, festivales de danzas folclóricas, ferias gastronómicas pesqueras en el puerto y proyectos de voluntariado en Paita.",
    respuesta: `🏆 **Vida Estudiantil, Cultura, Deporte y Tradición:**

El IESTP Hermanos Cárcamo fomenta la integración, el trabajo en equipo y el liderazgo de sus estudiantes:

* ⚽ **Olimpiadas Deportivas "Copa Hermanos Cárcamo":** Campeonatos intercarreras de fulbito femenino/masculino, vóley y básquetbol durante la Semana Técnica y el Aniversario Institucional.
* 🎭 **Elencos de Arte y Danzas Folclóricas:** Participación en desfiles cívicos, pasacalles y concursos regionales de marinera norteña, tondero y estampas costumbristas piuranas.
* 🐟 **Feria Tecnológica e Innovación Marina:** Exposición anual abierta al público de Paita donde los alumnos de DPA preparan degustaciones de conservas artesanales y hamburguesas de pota, y los de Computación e Informática presentan aplicaciones móviles.
* 🤝 **Proyección Social y Cuidado Ambiental:** Campañas de limpieza de playas en Paita y Yacila, jornadas de reforestación y soporte técnico gratuito a comedores populares.`
  },
  {
    id: 'faq-wifi-biblioteca-virtual',
    titulo: '¿Cómo acceder a la red Wi-Fi institucional y a la Biblioteca Virtual?',
    keywords: ['wifi', 'clave wifi', 'internet campus', 'biblioteca virtual', 'biblioteca latina', 'yoleo', 'libros virtuales', 'como entrar a la biblioteca'],
    categorias: ['plataformas', 'institucional'],
    locucion: "¡Hola! En todo el campus disponemos de la red Wi-Fi Hermanos Cárcamo para estudiantes. Además, puedes acceder a más de cincuenta mil libros digitales en la Biblioteca Virtual Latina ingresando con tu DNI.",
    respuesta: `📶 **Acceso a Wi-Fi del Campus y Biblioteca Virtual 24/7:**

* 📡 **Conexión Wi-Fi Estudiantil:**
  - **Nombre de Red (SSID):** \`HERCAR-ESTUDIANTES\`
  - **Cobertura:** Pabellones de aulas, laboratorios de cómputo, biblioteca y losa deportiva.
  - **Acceso:** Solicita la contraseña semestral en el Centro de Cómputo de Computación e Informática portando tu carné o constancia de matrícula.
* 📚 **Biblioteca Virtual Latina (Acceso Gratuito 24/7):**
  - **Enlace de Ingreso:** [iestphercar.bibliotecalatina.com](https://iestphercar.bibliotecalatina.com/login)
  - **Usuario:** Tu número de **DNI**.
  - **Contraseña Inicial:** Tu número de DNI (se sugiere cambiarla al ingresar).
  - **Contenido:** Miles de libros digitales completos de Ingeniería de Software, Comercio Internacional, Auditoría SUNAT, Biología Marina, Acuicultura y Metodología de Investigación.`
  },
  {
    id: 'faq-duplicado-documentos',
    titulo: '¿Cómo solicitar Duplicado de Título o Certificados por pérdida?',
    keywords: ['duplicado de titulo', 'perdi mi titulo', 'duplicado certificado', 'denuncia policial', 'recuperar certificado', 'tramitar duplicado'],
    categorias: ['tramites'],
    locucion: "¡Hola! En caso de pérdida o deterioro de tu título técnico o certificado oficial, puedes tramitar un duplicado presentando la denuncia policial original, copia de DNI y voucher del Banco de la Nación en Secretaría Académica.",
    respuesta: `📑 **Procedimiento para Obtención de Duplicados Oficiales:**

1. 👮 **Denuncia Policial:** Realiza la denuncia formal por pérdida o robo de documento en cualquier comisaría de la Policía Nacional del Perú (PNP) o comisaría digital.
2. 📰 **Publicación en Diario (Solo para Título):** Realiza una publicación de aviso de pérdida en un diario de circulación regional de Piura (La Hora, El Tiempo o diario judicial).
3. 💳 **Pago en el Banco de la Nación:**
   - Duplicado de Título Profesional Técnico: **S/. 90.00**
   - Duplicado de Certificado Modular: **S/. 40.00**
   - Duplicado de Certificado de Estudios: **S/. 35.00**
4. 🏢 **Presentación:** Ingresa expediente completo con FUT por Mesa de Partes para emisión de la Resolución Directoral de Duplicado con registro en el MINEDU.`
  },
  {
    id: 'faq-examen-extraordinario-subsanacion',
    titulo: '¿Cómo es la Evaluación de Recuperación Pedagógica y Subsanación?',
    keywords: ['recuperacion', 'subsanacion', 'jale un curso', 'examen de recuperacion', 'desaprobados', 'nota 10', 'nota 11', 'nota 12', 'como apruebo'],
    categorias: ['academico'],
    locucion: "¡Hola! Si al terminar el semestre obtienes un promedio final entre diez y doce en un curso, tienes derecho al examen de recuperación pedagógica en la semana dieciocho. Si obtienes trece o más, apruebas la asignatura.",
    respuesta: `🎯 **Reglamento de Recuperación Pedagógica y Subsanación:**

El régimen de evaluación en el IESTP Hermanos Cárcamo es vigesimal (0 a 20) y la nota mínima aprobatoria es **13**:

* 📝 **Derecho a Evaluación de Recuperación:**
  - Aplica a estudiantes que al finalizar la semana 17 obtengan un promedio final entre **10, 11 y 12**.
  - Se rinde durante la **semana 18 del semestre** ante el docente titular de la asignatura.
  - La nota máxima que puede consignarse en el acta de recuperación es **13**.
* ⚠️ **Casos de Repitencia Directa:**
  - Si el promedio final es **igual o menor a 09**, desapruebas sin derecho a recuperación pedagógica.
  - Si tienes condición de **DPI (Desaprobado por Inasistencias al superar el 30% de faltas)**, tu nota final es cero cinco (05) y debes repetir la unidad didáctica obligatoriamente en el siguiente periodo.`
  },
  {
    id: 'faq-horario-atencion-mesa-partes',
    titulo: 'Canales y Horarios de Mesa de Partes Presencial y Virtual',
    keywords: ['mesa de partes horario', 'mesa de partes virtual', 'correo mesa de partes', 'donde dejar documentos', 'telefono mesa de partes', 'atencion presencial'],
    categorias: ['contacto', 'tramites'],
    locucion: "¡Hola! Nuestra mesa de partes virtual recibe solicitudes las veinticuatro horas en sistema punto i e s hercar punto edu punto pe. Para atención presencial te esperamos de lunes a viernes de ocho de la mañana a tres de la tarde en el campus de Paita Alta.",
    respuesta: `📬 **Canales de Atención de Mesa de Partes Institucional:**

* 🌐 **Mesa de Partes Virtual (24 horas / 7 días):**
  - **Enlace directo:** [sistema.ieshercar.edu.pe/registro-tramite/](https://sistema.ieshercar.edu.pe/registro-tramite/)
  - Permite ingresar trámites con FUT en PDF y comprobante del Banco de la Nación desde cualquier celular o PC.
  - Recibes un número de expediente y código de seguimiento para consultar el estado en tiempo real.
* 🏛️ **Mesa de Partes Presencial:**
  - **Ubicación:** Pabellón Administrativo, Ventanilla 1, Campus Paita Alta.
  - **Horario:** Lunes a Viernes de 8:00 a.m. a 3:00 p.m. continuo.
* ✉️ **Correo de Consultas:** \`mesadepartes@ieshercar.edu.pe\` / \`ieshercar@ieshercar.edu.pe\`
* 📞 **Teléfono de Mesa de Partes:** (073) 640152`
  },
  {
    id: 'faq-cepre-becas-directas',
    titulo: 'Academia CEPRE-HERCAR: Metodología, Simulacros y Vacantes de Ingreso Directo',
    keywords: ['cepre hercar', 'ciclo cero', 'ingreso directo cepre', 'academia cepre', 'vacantes cepre', 'cuanto dura cepre', 'simulacros cepre'],
    categorias: ['admision'],
    locucion: "¡Hola! La Academia Cepre-Hercar es nuestro programa oficial de preparación pre-superior. Cuenta con ocho semanas de clases intensivas, simulacros quincenales y vacantes de ingreso directo para los mejores puntajes.",
    respuesta: `🎯 **Academia Preuniversitaria y Técnica CEPRE-HERCAR:**

La mejor vía de preparación e ingreso directo para estudiantes de Paita, Sullana y Piura:

* 📚 **Características del Programa:**
  - **Duración:** 8 a 10 semanas de preparación intensiva (Enero a Marzo).
  - **Turnos:** Mañana (8:00 a.m. a 1:00 p.m.) y Tarde (2:00 p.m. a 7:00 p.m.).
  - **Plana Docente:** Profesores especialistas en razonamiento matemático, lenguaje, ciencias y cultura regional.
* 🏆 **Ingreso Directo:**
  - El **30% al 40% del total de vacantes de admisión** se reservan exclusivamente para ser cubiertas por estricto orden de mérito en la Academia CEPRE-HERCAR.
  - Se rinden **3 Exámenes Parciales Acumulativos**. Los estudiantes que alcancen los primeros puestos obtienen su constancia de ingreso directo sin rendir el examen ordinario.`
  },
  {
    id: 'faq-perfil-egresado-apsti',
    titulo: 'Perfil Profesional, Tecnologías y Campo Laboral de Computación e Informática',
    keywords: ['perfil computacion', 'computacion e informatica', 'perfil apsti', 'que hace un apsti', 'sueldo apsti', 'tecnologias apsti', 'trabajo programador paita', 'sistemas paita'],
    categorias: ['carreras'],
    locucion: "¡Hola! Como profesional en Computación e Informática serás especialista en desarrollo de software web y móvil, administración de redes corporativas Cisco, gestión de bases de datos y soporte en la nube, con sueldos desde dos mil doscientos hasta más de cuatro mil quinientos soles.",
    respuesta: `💻 **Perfil del Egresado en Computación e Informática:**

* 🛠️ **Habilidades Clave:**
  - Creación de plataformas web modernas con JavaScript, React, Node.js y Python.
  - Diseño y administración de bases de datos relacionales en MySQL, SQL Server y PostgreSQL.
  - Configuración de redes de datos empresariales, routers y switches Cisco.
  - Seguridad informática, protección contra intrusiones y despliegues en servidores cloud (AWS / GCP).
* 💼 **Oportunidades de Empleo en Paita y Piura:**
  - Departamentos de TI en terminales portuarios (TPE Paita) y almacenes aduaneros.
  - Empresas pesqueras industriales administrando servidores de planta y conectividad marítima.
  - Entidades financieras (Caja Piura, bancos) y municipalidades de la región.
  - Trabajo remoto para empresas tecnológicas nacionales e internacionales.`
  },
  {
    id: 'faq-perfil-egresado-ani',
    titulo: 'Perfil Profesional y Alta Demanda Laboral en el Puerto de Paita (ANI)',
    keywords: ['perfil ani', 'que hace un administrador de negocios', 'sueldo ani', 'campo laboral aduanas paita', 'trabajo comercio exterior'],
    categorias: ['carreras'],
    locucion: "¡Hola! El egresado en Negocios Internacionales es el gestor clave de exportaciones e importaciones en el Puerto de Paita. Maneja la VUCE, aduanas, logística de contenedores refrigerados y contratos globales con sueldos de dos mil a cinco mil soles.",
    respuesta: `🚢 **Perfil del Egresado en Administración de Negocios Internacionales:**

* 🌐 **Habilidades Clave:**
  - Coordinación de despachos aduaneros de exportación e importación en la Intendencia de Aduana de Paita (SUNAT).
  - Trámites fitosanitarios y de origen en la Ventanilla Única de Comercio Exterior (VUCE).
  - Gestión de fletes marítimos, reservas de espacio naviero y cadena de frío en contenedores reefer.
  - Negociación internacional con compradores de Europa, Asia y Norteamérica bajo Incoterms 2020.
* 💼 **Oportunidades de Empleo en Paita y Piura:**
  - Agencias de aduanas líderes y operadores logísticos internacionales (Ransa, Medlog, Neptunia).
  - Empresas agroexportadoras del Valle del Chira (mango, uva, banano orgánico, palta).
  - Empresas conserveras y exportadoras de pota y pescado congelado en Paita y Talara.`
  },
  {
    id: 'faq-perfil-egresado-conta',
    titulo: 'Perfil Profesional y Asesoría Tributaria Independiente (Contabilidad)',
    keywords: ['perfil contabilidad', 'que hace un contador tecnico', 'sueldo contador', 'estudio contable paita', 'campo laboral contabilidad'],
    categorias: ['carreras'],
    locucion: "¡Hola! Como profesional en Contabilidad serás el consultor financiero y tributario indispensable para empresas pesqueras, comerciales y estudios contables, liquidando impuestos ante la SUNAT y formulando balances generales.",
    respuesta: `📊 **Perfil del Egresado en Contabilidad:**

* 🧾 **Habilidades Clave:**
  - Elaboración y análisis integral de Estados Financieros bajo Normas Internacionales de Información Financiera (NIIF).
  - Liquidación mensual de impuestos en el sistema SIRE de la SUNAT y PDT 621.
  - Cálculo de costos de producción en plantas pesqueras, agrícolas e industriales.
  - Manejo de planillas electrónicas PLAME, CTS, gratificaciones y beneficios laborales.
* 💼 **Oportunidades de Empleo:**
  - Contralorías y jefaturas de costos en empresas pesqueras y comerciales de Paita y Piura.
  - Asistente o auditor contable en estudios tributarios y firmas de auditoría.
  - Gestión presupuestal con el sistema SIAF en municipalidades y entidades públicas.
  - Ejercicio libre de la profesión asesorando a pequeñas y medianas empresas (MYPEs).`
  },
  {
    id: 'faq-perfil-egresado-dpa',
    titulo: 'Perfil Profesional en Plantas de Congelado, Acuicultura y HACCP (DPA)',
    keywords: ['perfil dpa', 'que hace pesqueria', 'sueldo pesqueria', 'jefe de calidad haccp', 'acuicultura paita', 'plantas pesqueras trabajo'],
    categorias: ['carreras'],
    locucion: "¡Hola! El egresado en Desarrollo Pesquero y Acuícola es el profesional insignia de Paita. Supervisa líneas de congelado y conservas de pescado, dirige el aseguramiento de calidad HACCP y gestiona centros acuícolas de concha de abanico con sueldos de dos mil quinientos a seis mil soles.",
    respuesta: `🐟 **Perfil del Egresado en Desarrollo Pesquero y Acuícola:**

* 🌊 **Habilidades Clave:**
  - Supervisión de líneas de producción de congelado rápido de pota, calamar y pescado blanco.
  - Manejo de autoclaves, selladoras y formulación de conservas marinas enlatadas.
  - Implementación y auditoría de sistemas de inocuidad alimentaria HACCP, BPM y normativas BRC / FDA.
  - Cultivo y reproducción de concha de abanico, langostinos y peces marinos en sistemas acuícolas.
* 💼 **Oportunidades de Empleo en Paita y la Costa Peruana:**
  - Jefe o inspector de aseguramiento de la calidad e inocuidad en plantas procesadoras pesqueras.
  - Supervisor de producción en congeladoras y conserveras de Paita, Sechura, Chimbote y Pisco.
  - Técnico extensionista en el Organismo Nacional de Sanidad Pesquera (SANIPES) o IMARPE.
  - Administrador de centros de cultivo acuícola de concha de abanico en la bahía de Sechura.`
  },
  {
    id: 'faq-historia-hermanos-carcamo',
    titulo: 'Historia de los Hermanos Cárcamo y Fundación del Instituto en Paita',
    keywords: ['quienes fueron los hermanos carcamo', 'historia del instituto', 'fundacion', 'por que hermanos carcamo', 'heroes carcamo', 'historia de paita'],
    categorias: ['institucional'],
    locucion: "¡Hola! El instituto lleva el nombre de los ilustres Hermanos Cárcamo en honor a los héroes navales y civiles paiteños que defendieron con honor las costas de nuestra patria en el mar de Paita. El instituto fue fundado mediante resolución ministerial para liderar la formación tecnológica del norte peruano.",
    respuesta: `⚓ **Legado Histórico y Fundación del IESTP "Hermanos Cárcamo":**

* 🎖️ **¿Quiénes fueron los Hermanos Cárcamo?**
  - Los ilustres **Hermanos Cárcamo** fueron patriotas y marinos paiteños cuya valentía y lealtad a la nación quedaron grabadas en la historia de la provincia de Paita y la costa norte del Perú.
  - Su ejemplo cívico y sacrificio naval inspiró la denominación del instituto para forjar una juventud con disciplina, honor y compromiso con el desarrollo marítimo y tecnológico.
* 🏛️ **Creación Institucional:**
  - Fundado como institución pública de educación superior tecnológica para dar respuesta al auge pesquero, portuario y comercial de Paita.
  - A lo largo de casi 4 décadas de trayectoria ha formado a más de 30 promociones de profesionales técnicos que hoy lideran empresas, puertos y entidades en todo el Perú y el extranjero.`
  },
  {
    id: 'faq-reglamento-asistencia-puntualidad',
    titulo: 'Reglamento Interno: Tolerancia de Ingreso, Faltas y Permisos',
    keywords: ['tolerancia', 'horario de entrada', 'tarde', 'puntualidad', 'reglamento de asistencia', 'cuantos minutos de tolerancia', 'faltas'],
    categorias: ['academico', 'institucional'],
    locucion: "¡Hola! En el instituto la tolerancia de ingreso es de diez minutos. Recuerda que la asistencia se registra en cada unidad didáctica y superar el treinta por ciento de inasistencias genera desaprobación por DPI sin derecho a examen.",
    respuesta: `⏰ **Normativa de Asistencia, Puntualidad y Permanencia:**

* ⏱️ **Tolerancia de Ingreso a Clases:**
  - Se otorga una **tolerancia máxima de 10 minutos** al inicio de la primera hora pedagógica.
  - Pasada la tolerancia, el docente consignará tardanza o inasistencia según el avance de la sesión.
* 🚨 **Regla de Oro del 30% (DPI):**
  - Según el reglamento nacional de educación superior tecnológica del MINEDU, el estudiante que acumule el **30% o más de inasistencias injustificadas** queda desaprobado automáticamente con nota cero cinco (**05 - DPI**).
* 📋 **Procedimiento de Permisos:**
  - Los permisos por comisiones académicas, deportivas o de salud deben ser autorizados previamente por la Jefatura de Unidad Académica.`
  },
  {
    id: 'faq-modalidades-titulacion',
    titulo: 'Modalidades de Titulación: Proyecto de Innovación vs. Examen de Suficiencia',
    keywords: ['modalidades de titulacion', 'proyecto de innovacion', 'tesis o examen', 'sustentacion', 'examen de suficiencia', 'como titularme facil'],
    categorias: ['titulacion'],
    locucion: "¡Hola! Puedes titularte mediante la sustentación de un Proyecto de Innovación Productiva orientado al puerto o las empresas de Paita, o rindiendo el Examen de Suficiencia Profesional. Ambas alternativas te otorgan el título a nombre de la nación.",
    respuesta: `🎓 **Comparativa de Modalidades de Titulación Profesional Técnica:**

1. 💡 **Modalidad A: Proyecto de Innovación Tecnológica / Plan de Negocio (Recomendada):**
   - **En qué consiste:** Elaboración y sustentación pública de una propuesta de mejora productiva o solución tecnológica aplicable al entorno de Paita (ej. sistema web para almacenes portuarios, nuevo producto a base de pota, etc.).
   - **Participantes:** Puede realizarse de forma individual o en equipos de hasta **2 estudiantes**.
   - **Asesoría:** El instituto designa un docente especialista para acompañar el desarrollo en los ciclos V y VI.

2. 📝 **Modalidad B: Examen de Suficiencia Profesional:**
   - **En qué consiste:** Evaluación integral de competencias teóricas y prácticas ante un jurado calificador docente.
   - **Estructura:** Consta de una prueba de conocimientos de los 3 módulos formativos y una demostración práctica en laboratorio o taller.
   - **Calificación:** Aprobación con nota mínima de **13** en escala vigesimal.`
  },
  {
    id: 'faq-carnet-medio-pasaje-tramite',
    titulo: 'Paso a paso para tramitar el Carné Universitario / Técnico MINEDU',
    keywords: ['pasos carnet', 'como sacar carnet', 'tramite de carnet', 'foto para carnet', 'medio pasaje tramitar', 'donde pagar carnet'],
    categorias: ['bienestar', 'tramites'],
    locucion: "¡Hola! Para tramitar tu carné de medio pasaje oficial del Minedu, solo debes abonar la tasa en ventanilla del Banco de la Nación a la cuenta cero cero, seis tres ocho, cero cero, dos tres seis uno, registrar tu boleta electrónica en la plataforma de pagos y entregar tu foto digital formal con fondo blanco en Secretaría.",
    respuesta: `🚌 **Paso a Paso para Tramitar tu Carné de Educación Superior MINEDU:**

1. 💳 **Pago en el Banco de la Nación (Solo ventanilla):**
   - Monto: **S/. 18.00** a la Cuenta Corriente N° **\`00-638-002361\`** (no Págalo.pe ni agentes).
   - Registra tu voucher en [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/) eligiendo el concepto *"Carné de Medio Pasaje"*.
2. 📸 **Especificaciones de la Fotografía:**
   - Fotografía digital a color tamaño carnet (formato JPG o PNG).
   - Fondo blanco liso, sin sombras, tomada de frente con rostro descubierto.
   - Vestimenta formal o camisa/blusa oscura (no polos informales ni gorras/gafas).
3. 🏢 **Registro en Secretaría Académica:**
   - Envía tu archivo de foto indicando DNI, apellidos y carrera a Secretaría o cárgala en la convocatoria del portal institucional.
4. 📬 **Entrega:**
   - El MINEDU procesa el carné con chip de seguridad y la institución realiza la entrega física en campus para su uso inmediato.`
  },
  {
    id: 'faq-estudiar-y-trabajar',
    titulo: '¿Puedo estudiar en el IESTP Hermanos Cárcamo si trabajo?',
    keywords: ['si trabajo', 'puedo trabajar y estudiar', 'estudio y trabajo', 'trabajo de dia', 'horario laboral', 'permiso por trabajo', 'compatibilizar trabajo'],
    categorias: ['academico', 'bienestar'],
    locucion: "¡Claro que sí! Muchos de nuestros estudiantes trabajan y estudian. Ofrecemos turnos presenciales en mañana o tarde de lunes a viernes, y si tienes un cruce laboral o emergencia puedes justificar inasistencias por Mesa de Partes sin exceder el treinta por ciento.",
    respuesta: `💼 **Estudiar y Trabajar en el IESTP Hermanos Cárcamo:**

* **Turnos disponibles (Lunes a Viernes):** Según tu carrera y semestre, puedes cursar en **Turno Mañana (8:00 a. m. – 1:15 p. m.)** o **Turno Tarde (1:15 p. m. – 7:40 p. m.)**.
* **Prácticas EFSRT:** Si ya trabajas en un rubro afín a tu carrera (TI, Aduanas/Puerto, Contabilidad o Pesquería), puedes convalidar tus horas de prácticas con constancia y boletas/contrato laboral ante tu Coordinación.
* **Justificación por motivo laboral o salud:** Si faltas por turno laboral extraordinario, presenta tu constancia en **Mesa de Partes Virtual** dentro del plazo del reglamento (cuidando siempre no alcanzar el **30% de DPI**).
* **Curso de Inglés:** Cuenta con modalidad semi-presencial y virtual pensada para compatibilizar con trabajo.`
  },
  {
    id: 'faq-resumen-facil-matricula',
    titulo: 'Matrícula explicada fácil: ¿qué pago, dónde voy y qué entrego?',
    keywords: ['explicame facil matricula', 'matricula resumen simple', 'en palabras simples matricula', 'cuanto pago matricula facil'],
    categorias: ['pagos', 'tramites'],
    locucion: "En cuatro pasos simples: primero pagas doscientos cincuenta soles en ventanilla del Banco de la Nación a la cuenta cero cero, seis tres ocho, cero cero, dos tres seis uno; luego registras el voucher en pagos punto ieshercar punto edu punto pe; entregas tres copias en Tesorería y finalmente una copia sellada en Secretaría.",
    respuesta: `✅ **Resumen Fácil de Matrícula (En 4 Pasos):**

1. **Ve al Banco de la Nación (ventanilla física):** Da tu DNI y nombre completo y deposita **S/ 250.00** a la Cuenta **00-638-002361** *(nunca uses Págalo.pe ni agentes)*.
2. **Registra tu voucher por internet:** Entra a [pagos.ieshercar.edu.pe](https://pagos.ieshercar.edu.pe/), ingresa los datos del voucher y descarga tu **boleta electrónica**.
3. **Saca 3 copias y llévalas a Tesorería:** Entrega tus 3 copias en la ventanilla de Tesorería del campus para que te sellen el comprobante.
4. **Entrega 1 copia sellada en Secretaría Académica:** Con eso quedas matriculado oficialmente y se activa tu acceso al Sistema Académico y Aula Virtual.`
  },
  {
    id: 'faq-diferencia-cuentas-facil',
    titulo: 'En palabras simples: ¿cuál de las 2 cuentas del Banco de la Nación usar?',
    keywords: ['diferencia facil cuentas', 'cuando uso 002361', 'cuando uso 025736', 'en que cuenta deposito', 'confundo cuentas'],
    categorias: ['pagos'],
    locucion: "Es súper fácil recordar la diferencia: la cuenta terminada en cero cero dos tres seis uno es para tu matrícula, admisión, certificados y titulación; mientras que la terminada en cero dos cinco siete tres seis es únicamente para el curso de inglés, actualización, Pre Tecno y ceremonia.",
    respuesta: `🏦 **Guía Rápida Para Nunca Equivocarte de Cuenta:**

* 📘 **Cuenta 00-638-002361 (Académica / TUPA):** Úsala para **Matrícula Semestral (S/ 250.00)**, **Admisión**, **Certificados de Estudios**, **Carné de Medio Pasaje (S/ 18.00)**, **Examen de Suficiencia (S/ 200.00)** y **Título Profesional (S/ 100.00 + S/ 60.00)**.
* 📗 **Cuenta 00-638-025736 (Inglés & Productivas):** Úsala únicamente para **Curso de Inglés (S/ 400.00)**, **Ciclo de Actualización (S/ 400.00)**, **Academia Pre Tecno (S/ 400.00)** y **Ceremonia de Graduación** *(llevando 2 copias a Tesorería)*.

⚠️ En ambos casos el depósito es **únicamente en ventanilla física del Banco de la Nación** dando tu DNI.`
  },
  {
    id: 'faq-elegir-carrera-comparativa',
    titulo: '¿No sabes qué carrera elegir? Guía rápida de las 4 opciones en Paita',
    keywords: ['cual elegir', 'ayudame a decidir carrera', 'que carrera conviene mas', 'comparar carreras facil', 'cual es mejor ani o conta', 'cual es mejor computacion o ani'],
    categorias: ['carreras'],
    locucion: "Las cuatro carreras son públicas sin mensualidades y duran tres años. Si te gusta programar, redes o soporte, elige Computación e Informática; si te atrae el puerto y aduanas, ANI; si prefieres finanzas e impuestos, Contabilidad; y si buscas el sector marítimo e industria alimentaria de Paita, Desarrollo Pesquero y Acuícola.",
    respuesta: `🧭 **Elige Según Tu Perfil (Todas Públicas, Sin Mensualidades, 3 Años):**

1. 💻 **Computación e Informática:** Ideal si te apasiona crear páginas web, apps, bases de datos, redes Cisco o soporte TI.
2. 🚢 **Administración de Negocios Internacionales (ANI):** Perfecta si quieres trabajar en exportaciones, aduanas y operadores logísticos del **Puerto de Paita**.
3. 📊 **Contabilidad:** Recomendada si te gustan los números, presupuestos, tributación **SUNAT (SIRE)** y finanzas empresariales.
4. 🐟 **Desarrollo Pesquero y Acuícola (DPA):** Gran demanda en Paita para control de calidad (**HACCP / SANIPES**), procesamiento marino y acuicultura.`
  },
  {
    id: 'faq-certificados-modulares-explicado',
    titulo: '¿Para qué sirven los Certificados Modulares año tras año?',
    keywords: ['para que sirve certificado modular', 'certificacion progresiva', 'puedo trabajar antes de terminar', 'que es un modulo formativo'],
    categorias: ['carreras', 'tramites'],
    locucion: "Cada año académico que apruebas con tus unidades didácticas y prácticas forma un módulo completo. Eso te permite tramitar un Certificado Modular oficial antes de terminar los tres años, demostrando experiencia técnica para postular a empleos desde el primer año.",
    respuesta: `📜 **Certificación Modular Progresiva (Ventaja del Sistema Tecnológico):**

* **Año 1 (Ciclos I y II):** Completas el **Módulo I** + prácticas iniciales y puedes obtener tu primer Certificado Modular.
* **Año 2 (Ciclos III y IV):** Completas el **Módulo II** y sumas tu segundo certificado laboral especializado.
* **Año 3 (Ciclos V y VI):** Completas el **Módulo III**, reúnes **820 horas EFSRT** y quedas expedito para el **Título Profesional Técnico a Nombre de la Nación**.`
  },
  {
    id: 'faq-titulo-paso-a-paso-resumen',
    titulo: 'Ruta resumida para titularte en el IESTP Hermanos Cárcamo',
    keywords: ['como me titulo resumen', 'pasos titulo profesional facil', 'requisitos completos titulacion', 'todo para titularme'],
    categorias: ['titulacion', 'tramites'],
    locucion: "Para titularte debes culminar los seis semestres con ciento veinte créditos aprobados, completar ochocientas veinte horas de prácticas preprofesionales, acreditar el nivel básico de inglés por la cuenta cero dos cinco siete tres seis, y aprobar el examen de suficiencia o sustentar tu proyecto de innovación.",
    respuesta: `🎓 **Checklist Completo para Obtener tu Título a Nombre de la Nación:**

1. **Plan de estudios al 100%:** Haber aprobado las unidades didácticas de los 6 semestres (120 créditos, nota mínima **13**).
2. **Prácticas EFSRT:** Completar **820 horas** acumuladas entre los 3 módulos con informes aprobados.
3. **Idioma Inglés (Nivel Básico A2 - Ley 30512):** Acreditar certificado pagado en cuenta BN **00-638-025736** (o convalidar ICPNA/Británico).
4. **Evaluación Final:** Aprobar el **Examen de Suficiencia Profesional** *(S/ 200.00 en 1ra opción)* o sustentar un **Proyecto de Innovación / Plan de Negocio**.
5. **Trámite de Diploma:** Abonar derecho de título (**S/ 100.00**) + caligrafiado/formato (**S/ 60.00**) en ventanilla BN **00-638-002361**, generar tu FUT y presentarlo por Mesa de Partes.`
  }
];

const CURSO_INGLES_INSTITUTO = {
  nombre: 'Curso de Idioma Extranjero - Inglés (Básico e Intermedio / Inglés Técnico)',
  institucion: 'IESTP Hermanos Cárcamo - Paita',
  finalidad: 'Requisito obligatorio para la Titulación Profesional Técnica según la Ley N° 30512 del MINEDU y desarrollo de competencias bilingües para el puerto de Paita y el mercado global.',
  cuentaBN: '00-638-025736',
  modalidades: [
    {
      nivel: 'Inglés Básico I, II y III (Nivel A1 - A2)',
      duracion: '3 Módulos Progresivos (120 horas académicas)',
      modalidad: 'Semi-presencial y Virtual con clases grabadas y material interactivo',
      certificacion: 'Certificado Oficial de Suficiencia en Idioma Extranjero con valor legal para Titulación'
    },
    {
      nivel: 'Examen de Suficiencia / Convalidación Externa',
      descripcion: 'Para estudiantes o egresados con estudios previos en ICPNA, Británico o centros de idiomas universitarios.',
      requisito: 'Solicitud por Mesa de Partes adjuntando copia simple del certificado de estudios y voucher de pago de convalidación.'
    }
  ],
  pasosInscripcion: [
    'Realizar el depósito en el Banco de la Nación a la Cuenta específica del Curso de Inglés N° 00-638-025736.',
    'Sacar 2 copias legibles al voucher de pago original.',
    'Entregar el voucher original y las 2 copias en la Oficina de Tesorería del instituto (Campus Paita Alta).',
    'Regularizar cualquier adeudo pendiente con Tesorería (Coordinación: Srta. Tania Herrera Cruz / Lic. Omar García Reto).',
    'La entrega de certificados se realiza cuando todo el grupo esté al día sin deudas para no retrasar el proceso de titulación.'
  ],
  avisoTesoreria: 'La entrega de certificados de inglés para la titulación se realiza cuando no haya adeudos en el grupo. Todos los estudiantes deben regularizar sus cuotas en Tesorería para no perjudicar la emisión grupal ni el trámite de titulación.',
  beneficios: [
    'Cumplimiento directo del requisito de titulación profesional técnica.',
    'Horarios adaptados a estudiantes de turno regular y personas con empleo.',
    'Docentes titulados con amplia experiencia pedagógica en idiomas.',
    'Tarifa pública accesible según TUPA del instituto.'
  ]
};

const CONVENIOS_BOLSA_TRABAJO = [
  {
    sector: 'Operaciones Portuarias y Comercio Exterior',
    empresas: ['Terminales Portuarios Euroandinos (TPE Paita)', 'Ransa Comercial', 'Medlog Perú', 'Agencias de Aduana de Paita y Talara'],
    carrerasAfines: ['Administración de Negocios Internacionales (ANI)', 'Contabilidad (CONTA)']
  },
  {
    sector: 'Industria Pesquera, Acuícola y Sanidad Marina',
    empresas: ['Seafrost S.A.C.', 'Austral Group', 'Pesquera Hayduk', 'Olympic Perú Inc.', 'Laboratorios SANIPES / CERPER'],
    carrerasAfines: ['Desarrollo Pesquero y Acuícola (DPA)', 'Contabilidad']
  },
  {
    sector: 'Tecnología de Información, Software y Redes',
    empresas: ['Empresas Agroindustriales del Valle del Chira', 'Caja Municipal de Piura', 'Caja Sullana', 'Proveedores de Servicios Cloud y Telecomunicaciones'],
    carrerasAfines: ['Computación e Informática']
  },
  {
    sector: 'Sector Financiero, Tributario y Municipal',
    empresas: ['Municipalidad Provincial de Paita', 'Cajas Municipales y Bancos', 'Estudios Contables y Auditoras de Piura y Paita'],
    carrerasAfines: ['Contabilidad (CONTA)', 'Administración de Negocios Internacionales']
  }
];

const SIMULADOR_EXAMEN_HERCAR = [
  {
    area: 'Razonamiento Matemático (30%)',
    pregunta: 'Si 6 programadores del IESTP Hermanos Cárcamo desarrollan un módulo de software en 10 días, ¿cuántos días tardarán 12 programadores trabajando al mismo ritmo?',
    opciones: ['3 días', '5 días', '8 días', '12 días'],
    correcta: 1, // 5 días
    explicacion: 'Es una regla de tres simple inversa: a mayor número de programadores, menor número de días. (6 * 10) / 12 = 60 / 12 = 5 días.'
  },
  {
    area: 'Razonamiento Verbal (30%)',
    pregunta: 'Identifica el antónimo contextual de la palabra EFICIENTE en la gestión de exportaciones marítimas:',
    opciones: ['Competente', 'Deficiente', 'Capaz', 'Diligente'],
    correcta: 1, // Deficiente
    explicacion: 'Eficiente significa que realiza sus funciones con efectividad y rapidez. Su antónimo directo es Deficiente o Incompetente.'
  },
  {
    area: 'Cultura General y Realidad Nacional (20%)',
    pregunta: '¿Cuál es el principal puerto marítimo de la región Piura para la exportación de pota, concha de abanico, uva y banano orgánico?',
    opciones: ['Puerto de Matarani', 'Puerto de Paita', 'Puerto de Salaverry', 'Puerto de Ilo'],
    correcta: 1, // Puerto de Paita
    explicacion: 'El Puerto de Paita, operado por Terminales Portuarios Euroandinos (TPE), es el segundo puerto con mayor movimiento de contenedores del Perú.'
  },
  {
    area: 'Ciencias y Tecnología (20%)',
    pregunta: 'En redes informáticas y desarrollo web, ¿qué protocolo seguro cifra la comunicación entre el navegador y el servidor?',
    opciones: ['FTP', 'HTTP', 'HTTPS (SSL/TLS)', 'DNS'],
    correcta: 2, // HTTPS
    explicacion: 'HTTPS (HyperText Transfer Protocol Secure) utiliza certificados SSL/TLS para cifrar y proteger todos los datos transmitidos.'
  },
  {
    area: 'Razonamiento Matemático (30%)',
    pregunta: 'Un lote de exportación en el Puerto de Paita tiene un valor FOB de $20,000. Si se aplica un arancel preferencial del 5%, ¿cuánto es el valor del tributo?',
    opciones: ['$500', '$1,000', '$1,500', '$2,000'],
    correcta: 1, // $1,000
    explicacion: 'El 5% de $20,000 se calcula: 20000 * 0.05 = $1,000.'
  },
  {
    area: 'Razonamiento Verbal (30%)',
    pregunta: 'Completa la analogía: BALANZA es a COMERCIO como RADAR es a...',
    opciones: ['Aduana', 'Navegación', 'Contabilidad', 'Almacén'],
    correcta: 1, // Navegación
    explicacion: 'La balanza es el instrumento fundamental para medir en el comercio, del mismo modo que el radar es el instrumento guía para la navegación marítima y aérea.'
  },
  {
    area: 'Cultura General y Realidad Nacional (20%)',
    pregunta: '¿Por qué el instituto tecnológico de Paita lleva el nombre de "Hermanos Cárcamo"?',
    opciones: [
      'En honor a los héroes y marinos próceres paiteños que destacaron en la historia marítima',
      'Por los primeros alcaldes de la provincia de Paita',
      'Por una empresa pesquera fundadora del puerto',
      'Por una familia de comerciantes extranjeros de Piura'
    ],
    correcta: 0,
    explicacion: 'El nombre honra a los próceres y marinos de la ilustre familia Cárcamo, héroes civiles y navales del puerto de Paita reconocidos por su patriotismo.'
  },
  {
    area: 'Ciencias e Inocuidad (20%)',
    pregunta: 'En plantas procesadoras pesqueras de Paita y exportación de alimentos, ¿qué significa el sistema HACCP obligatorio por SANIPES?',
    opciones: [
      'Control de Calidad de Motores Marinos',
      'Análisis de Peligros y Puntos Críticos de Control',
      'Asociación de Comercio y Puertos del Perú',
      'Norma de Cableado Estructurado'
    ],
    correcta: 1,
    explicacion: 'HACCP (Hazard Analysis and Critical Control Points) es el sistema preventivo internacional que garantiza la inocuidad y seguridad de alimentos hidrobiológicos.'
  },
  {
    area: 'Cultura y Comercio Portuario (20%)',
    pregunta: '¿Qué empresa opera y administra actualmente la concesión del Terminal Portuario de Paita?',
    opciones: [
      'ENAPU Perú',
      'Terminales Portuarios Euroandinos (TPE)',
      'APM Terminals',
      'DP World'
    ],
    correcta: 1, // TPE
    explicacion: 'Terminales Portuarios Euroandinos (TPE) es el concesionario oficial que administra y moderniza el Terminal Portuario de Paita desde 2009.'
  },
  {
    area: 'Ciencias del Mar y Ecología (20%)',
    pregunta: '¿Qué fenómeno oceanográfico enriquece con nutrientes y fitoplancton las aguas del mar de Paita, convirtiéndolo en uno de los más productivos del planeta?',
    opciones: [
      'El fenómeno de la Niña Modoki',
      'El afloramiento costero de la Corriente Peruana (Humboldt)',
      'La corriente cálida del Niño en verano',
      'La marea roja tóxica'
    ],
    correcta: 1, // Afloramiento
    explicacion: 'El afloramiento costero impulsado por la Corriente de Humboldt asciende aguas frías ricas en sales minerales y nutrientes, sustentando la biomasa de anchoveta, pota y peces.'
  },
  {
    area: 'Razonamiento Matemático (30%)',
    pregunta: 'Encuentra el número que continúa lógicamente la sucesión: 4, 9, 19, 39, ...',
    opciones: ['59', '69', '79', '89'],
    correcta: 2, // 79
    explicacion: 'El patrón es multiplicar por 2 y sumar 1: 4*2+1 = 9; 9*2+1 = 19; 19*2+1 = 39; 39*2+1 = 79.'
  },
  {
    area: 'Tecnología y Redes de Computación e Informática (20%)',
    pregunta: 'En arquitectura de redes de datos, ¿cuál es el dispositivo encargado de interconectar diferentes subredes y encaminar paquetes mediante direcciones IP?',
    opciones: ['Switch (Conmutador)', 'Router (Enrutador)', 'Hub (Concentrador)', 'Access Point'],
    correcta: 1, // Router
    explicacion: 'El router opera en la Capa 3 (Red) del modelo OSI y es el encargado de elegir la mejor ruta para enviar paquetes IP entre redes distintas.'
  },
  {
    area: 'Comercio Exterior e Incoterms 2020 (20%)',
    pregunta: 'En comercio internacional, ¿qué regla Incoterms 2020 establece que el exportador cumple su obligación cuando pone la mercancía a disposición del comprador a bordo del buque en el puerto de embarque designado?',
    opciones: ['EXW (Ex Works)', 'FOB (Free on Board)', 'CIF (Cost, Insurance and Freight)', 'DDP (Delivered Duty Paid)'],
    correcta: 1, // FOB
    explicacion: 'Bajo FOB (Franco a Bordo), el vendedor carga la mercancía en el buque en el puerto acordado (ej. FOB Paita) y el comprador asume el flete marítimo y seguro.'
  },
  {
    area: 'Tributación y Contabilidad (20%)',
    pregunta: 'En el Perú, ¿cuál es la tasa vigente del Impuesto General a las Ventas (IGV) aplicable en las operaciones comerciales gravadas?',
    opciones: ['15%', '16%', '18% (16% IGV + 2% IPM)', '19%'],
    correcta: 2, // 18%
    explicacion: 'La tasa total es del 18%, compuesta por 16% correspondiente al IGV y 2% al Impuesto de Promoción Municipal (IPM).'
  },
  {
    area: 'Razonamiento Verbal - Conectores (30%)',
    pregunta: 'Completa la oración: "El postulante repasó a conciencia todo el balotario del IESTP Hermanos Cárcamo; ________, obtuvo el puntaje más alto en el examen de admisión."',
    opciones: ['sin embargo', 'por consiguiente', 'no obstante', 'a pesar de que'],
    correcta: 1, // por consiguiente
    explicacion: '"Por consiguiente" o "por lo tanto" es el conector consecutivo de causa-efecto adecuado para indicar el resultado favorable del estudio.'
  }
];

/**
 * DATOS COMPARATIVOS DE LAS 4 CARRERAS TÉCNICAS
 * Útil para el método renderComparadorCarreras()
 */
const DATOS_COMPARATIVOS_CARRERAS = [
  {
    id: 'apsti',
    codigo: 'CI',
    nombre: 'Computación e Informática',
    icono: 'bi-laptop-fill',
    color: '#0d6efd',
    colorBg: '#eff6ff',
    duracion: '3 años (6 semestres / 120 créditos)',
    perfilClave: 'Desarrollo de software web/móvil, administración de redes Cisco, servidores Linux/Windows y nube AWS/Azure con ciberseguridad.',
    certificacionesModulares: [
      'Módulo I: Soporte TI y Redes',
      'Módulo II: Desarrollo de Software y Bases de Datos',
      'Módulo III: Servidores y Computación Cloud'
    ],
    campoLaboralPaita: 'Empresas pesqueras, Terminales Portuarios Euroandinos (TPE), municipalidades, bancos, cajas de ahorro y trabajo remoto internacional.',
    sueldoPromedio: 'S/. 2,200 - S/. 4,500+ mensual',
    convalidacionUniversitaria: 'Ingeniería de Sistemas, Ingeniería de Software o Informática.'
  },
  {
    id: 'ani',
    codigo: 'ANI',
    nombre: 'Administración de Negocios Internacionales',
    icono: 'bi-globe-americas',
    color: '#198754',
    colorBg: '#f0fdf4',
    duracion: '3 años (6 semestres / 120 créditos)',
    perfilClave: 'Operaciones de importación/exportación, despachos aduaneros (DAM), logística en el Puerto de Paita, Incoterms y trámites VUCE.',
    certificacionesModulares: [
      'Módulo I: Gestión Comercial y Administrativa',
      'Módulo II: Operatividad Aduanera y DAM',
      'Módulo III: Logística Internacional y Cadena de Frío'
    ],
    campoLaboralPaita: 'Terminal Portuario Euroandinos (TPE), agencias de aduana (Ransa, Medlog), empresas agroexportadoras de mango, uva y pota.',
    sueldoPromedio: 'S/. 2,000 - S/. 5,000+ mensual',
    convalidacionUniversitaria: 'Administración de Empresas, Comercio Exterior o Negocios Internacionales.'
  },
  {
    id: 'conta',
    codigo: 'CONTA',
    nombre: 'Contabilidad & Tributación SUNAT',
    icono: 'bi-calculator-fill',
    color: '#6f42c1',
    colorBg: '#faf5ff',
    duracion: '3 años (6 semestres / 120 créditos)',
    perfilClave: 'Liquidación de tributos SUNAT (IGV, Renta, PDT, SIRE), estados financieros con NIIF, costos para pesqueras, planillas PLAME y auditoría.',
    certificacionesModulares: [
      'Módulo I: Procesos Contables y Libros',
      'Módulo II: Costos y Aplicaciones Tributarias SUNAT',
      'Módulo III: Estados Financieros, Auditoría y SIAF'
    ],
    campoLaboralPaita: 'Estudios contables, empresas pesqueras e industriales de Paita, entidades públicas con SIAF (Municipalidad, Hospital) y asesorías independientes.',
    sueldoPromedio: 'S/. 1,800 - S/. 4,000+ mensual',
    convalidacionUniversitaria: 'Contabilidad y Finanzas, Auditoría o Gestión Pública.'
  },
  {
    id: 'dpa',
    codigo: 'DPA',
    nombre: 'Desarrollo Pesquero y Acuícola',
    icono: 'bi-water',
    color: '#0dcaf0',
    colorBg: '#ecfeff',
    duracion: '3 años (6 semestres / 120 créditos)',
    perfilClave: 'Cultivo de concha de abanico, langostinos y tilapia, navegación y artes de pesca, control de calidad e inocuidad marina (HACCP/BPM) y gestión ambiental.',
    certificacionesModulares: [
      'Módulo I: Operaciones Pesqueras y Navegación',
      'Módulo II: Producción y Granjas Acuícolas',
      'Módulo III: Calidad HACCP y Plantas Congeladoras'
    ],
    campoLaboralPaita: 'Plantas congeladoras de pota y pescado (Seafrost, Hayduk, Austral), concesiones acuícolas en Paita y Sechura, laboratorios SANIPES e IMARPE.',
    sueldoPromedio: 'S/. 2,500 - S/. 6,000+ mensual',
    convalidacionUniversitaria: 'Ingeniería Pesquera, Acuícola o Biología Marina.'
  }
];

/**
 * TABLA OFICIAL PARA EL CÁLCULO DE DPI (DESAPROBADO POR INASISTENCIAS - 30%)
 * En 18 semanas lectivas por semestre
 */
const TABLA_DPI_INASISTENCIAS = [
  { horasSemanales: 2, totalHorasSemestre: 36, maximoInasistenciasHoras: 10, sesionesEquivalentes: '5 clases de 2 hrs' },
  { horasSemanales: 3, totalHorasSemestre: 54, maximoInasistenciasHoras: 16, sesionesEquivalentes: '5 clases de 3 hrs' },
  { horasSemanales: 4, totalHorasSemestre: 72, maximoInasistenciasHoras: 21, sesionesEquivalentes: '5 clases de 4 hrs' },
  { horasSemanales: 5, totalHorasSemestre: 90, maximoInasistenciasHoras: 27, sesionesEquivalentes: '5 clases de 5 hrs' },
  { horasSemanales: 6, totalHorasSemestre: 108, maximoInasistenciasHoras: 32, sesionesEquivalentes: '5 clases de 6 hrs' },
  { horasSemanales: 8, totalHorasSemestre: 144, maximoInasistenciasHoras: 43, sesionesEquivalentes: '5 clases de 8 hrs' }
];

/**
 * GUÍA OFICIAL DE EXPERIENCIAS FORMATIVAS (EFSRT)
 */
const GUIA_PRACTICAS_EFSRT = {
  totalHorasExigidas: 820,
  normativa: 'Lineamientos Académicos Generales del MINEDU y Ley N° 30512',
  modulos: [
    {
      modulo: 'Módulo I',
      horas: 240,
      ciclos: 'Al concluir el I o II Semestre',
      documento: 'Certificado Modular I',
      requisitos: ['Aprobación de unidades del Módulo I', 'Carta de presentación institucional', 'Informe de prácticas aprobado']
    },
    {
      modulo: 'Módulo II',
      horas: 280,
      ciclos: 'Al concluir el III o IV Semestre',
      documento: 'Certificado Modular II',
      requisitos: ['Aprobación de unidades del Módulo II', 'Constancia de desempeño emitida por empresa', 'Informe técnico de prácticas']
    },
    {
      modulo: 'Módulo III',
      horas: 300,
      ciclos: 'Al concluir el V o VI Semestre',
      documento: 'Certificado Modular III',
      requisitos: ['Aprobación de unidades del Módulo III', 'Constancia de culminación de prácticas', 'Sustentación de informe final']
    }
  ]
};

/**
 * CATÁLOGO OFICIAL DE TASAS Y TRÁMITES TUPA 2026 (PARA EL COTIZADOR INTERACTIVO)
 * Fuente: R.D. N° 020-2026-ME-GRP-DREP-IESTP"HC"-DG (TUPA 2026)
 */
const TASAS_TUPA_COTIZADOR = [
  { id: 'tupa-matricula', nombre: 'Matrícula Ordinaria para Ingresantes y Regulares', costo: 250, cuenta: '00-638-002361', categoria: 'Academico', icon: 'bi-pencil-square', detalle: 'Acredita tu matrícula semestral y habilita clases/notas en sistema.ieshercar.edu.pe' },
  { id: 'tupa-suficiencia', nombre: 'Examen de Suficiencia Profesional (incluye actas)', costo: 200, cuenta: '00-638-002361', categoria: 'Titulacion', icon: 'bi-journal-check', detalle: 'Evaluación teórico-práctica integral para optar el Título Profesional Técnico' },
  { id: 'tupa-titulo-derecho', nombre: 'Derecho de Titulación (Título Profesional)', costo: 100, cuenta: '00-638-002361', categoria: 'Titulacion', icon: 'bi-award-fill', detalle: 'Derecho oficial de titulación y trámite de registro ante el MINEDU' },
  { id: 'tupa-titulo-formato', nombre: 'Formato de Título Profesional (y Caligrafiado)', costo: 60, cuenta: '00-638-002361', categoria: 'Titulacion', icon: 'bi-file-earmark-richtext', detalle: 'Cartón diploma oficial caligrafiado a nombre de la Nación' },
  { id: 'tupa-ficha-actividades', nombre: 'Ficha de Actividades (Solo Sist. Tradicional <= 2008)', costo: 12, cuenta: '00-638-002361', categoria: 'Titulacion', icon: 'bi-file-earmark-spreadsheet', detalle: 'Solo para egresados del Sistema Tradicional del 2008 hacia abajo' },
  { id: 'tupa-cert-modular', nombre: 'Certificado Modular (PPP / EFSRT) por Módulo', costo: 25, cuenta: '00-638-002361', categoria: 'Certificaciones', icon: 'bi-award', detalle: 'Certifica competencias de un módulo aprobado (I, II o III) para trabajar o titularte' },
  { id: 'tupa-carpeta-efsrt', nombre: 'Carpeta de Experiencias Formativas (EFSRT)', costo: 20, cuenta: '00-638-002361', categoria: 'Certificaciones', icon: 'bi-folder2-open', detalle: 'Folder oficial para registrar y evaluar tus prácticas preprofesionales' },
  { id: 'tupa-constancias', nombre: 'Constancia (Egresado / Estudios / Matrícula / No Adeudar / Tercio)', costo: 15, cuenta: '00-638-002361', categoria: 'Documentos', icon: 'bi-file-earmark-text', detalle: 'Documento numerado oficial para becas, empleos o expediente de título' },
  { id: 'tupa-cert-estudios-ciclo', nombre: 'Certificado de Estudios (Por Periodo Académico)', costo: 40, cuenta: '00-638-002361', categoria: 'Documentos', icon: 'bi-file-earmark-ruled', detalle: 'Certificado oficial de notas de un semestre académico' },
  { id: 'tupa-cert-estudios-comp', nombre: 'Certificado de Estudios Completo (6 Periodos)', costo: 240, cuenta: '00-638-002361', categoria: 'Documentos', icon: 'bi-folder-check', detalle: 'Juego completo oficial I al VI ciclo requerido para Título o traslados' },
  { id: 'tupa-admision-ordinario', nombre: 'Derecho Examen de Admisión', costo: 200, cuenta: '00-638-002361', categoria: 'Admision', icon: 'bi-person-check', detalle: 'Inscripción oficial para postular en admisión ordinaria o exonerados' },
  { id: 'tupa-ingles-titulacion', nombre: 'Curso de Inglés Básico para Titulación (Cta. Productivas)', costo: 400, cuenta: '00-638-025736', categoria: 'Titulacion', icon: 'bi-translate', detalle: 'Cta. 00-638-025736 (2 copias en Tesorería) • Idioma exigido para titularte' },
  { id: 'tupa-actualizacion-suf', nombre: 'Ciclo de Actualización para Suficiencia (Cta. Productivas)', costo: 400, cuenta: '00-638-025736', categoria: 'Titulacion', icon: 'bi-journal-bookmark', detalle: 'Cta. 00-638-025736 • Obligatorio para egresados 2021 hacia atrás' },
  { id: 'tupa-licencia-estudios', nombre: 'Licencia de Estudios (2do. al 6to. Semestre)', costo: 100, cuenta: '00-638-002361', categoria: 'Academico', icon: 'bi-pause-circle', detalle: 'Pausa formal de estudios sin perder vacante para alumnos regulares' },
  { id: 'tupa-reserva-ingresantes', nombre: 'Reserva de Matrícula (Alumnos Ingresantes)', costo: 60, cuenta: '00-638-002361', categoria: 'Academico', icon: 'bi-bookmark-check', detalle: 'Reserva vacante de cachimbo ingresante antes de iniciar clases' },
  { id: 'tupa-reincorporacion', nombre: 'Reincorporación de Estudios', costo: 65, cuenta: '00-638-002361', categoria: 'Academico', icon: 'bi-arrow-clockwise', detalle: 'Retorno formal a clases tras licencia o reserva de matrícula' },
  { id: 'tupa-duplicado-titulo', nombre: 'Duplicado de Título (Trámite y Formato)', costo: 200, cuenta: '00-638-002361', categoria: 'Documentos', icon: 'bi-files', detalle: 'Reposición oficial ante pérdida o deterioro previa denuncia policial' }
];

/**
 * COMPENDIO COMPLETO TUPA 2026 — RESOLUCIÓN DIRECTORAL N° 020-2026-ME-GRP-DREP-IESTP"HC"-DG
 * Incluye los 43 Procedimientos Administrativos (Cta. BN 00-638-002361)
 * y los 23 Conceptos de Actividades Productivas y Empresariales (Cta. BN 00-638-025736),
 * explicando detalladamente PARA QUÉ SIRVE cada uno.
 */
const TUPA_COMPENDIO_OFICIAL_2026 = {
  resolucion: 'Resolución Directoral N° 020-2026-ME-GRP-DREP-IESTP"HC"-DG',
  vigencia: 'TUPA 2026 Oficial — Unidad Administrativa / Tesorería',
  canalPago: 'Presencial ÚNICAMENTE en ventanillas del Banco de la Nación (NO Págalo.pe, NO agentes)',
  cuentas: [
    {
      cuenta: '00-638-002361',
      titulo: 'Procedimientos Administrativos TUPA (43 conceptos)',
      uso: 'Matrícula, Admisión, Certificados, Constancias, Convalidaciones, Recuperación, Suficiencia y Titulación. Registra tu voucher en pagos.ieshercar.edu.pe.'
    },
    {
      cuenta: '00-638-025736',
      titulo: 'Actividades Productivas y Empresariales (23 conceptos)',
      uso: 'Curso de Inglés Básico, Ciclo de Actualización, Academia Pre Tecno, Ceremonia de Titulación (toga, medalla, porta título, pin) y alquiler de ambientes. Entrega 2 copias del voucher en Tesorería.'
    }
  ],
  items: [
    // --- CUENTA 00-638-002361: 43 PROCEDIMIENTOS ADMINISTRATIVOS ---
    { item: 1, cuenta: '00-638-002361', categoria: 'Prácticas y Convalidación', concepto: 'Carpeta de Convalidación de PPP', costo: 25, paraQueSirve: 'Folder oficial para organizar y presentar los documentos laborales que acreditan tus prácticas preprofesionales mediante trabajo formal.' },
    { item: 2, cuenta: '00-638-002361', categoria: 'Prácticas y Convalidación', concepto: 'Carpeta de Experiencias Formativas en Situaciones Reales de Trabajo (EFSRT)', costo: 20, paraQueSirve: 'Expediente físico oficial donde registras tu plan de trabajo, fichas de asistencia y evaluación del empleador para aprobar tus prácticas del módulo.' },
    { item: 3, cuenta: '00-638-002361', categoria: 'Certificados y Notas', concepto: 'Certificado de Estudios (incluye los seis Periodos Académicos)', costo: 240, paraQueSirve: 'Acredita oficialmente todas tus notas de los 6 ciclos (I al VI). Es obligatorio para tramitar tu Título Profesional, postular a universidades o trabajos estatales.' },
    { item: 4, cuenta: '00-638-002361', categoria: 'Certificados y Notas', concepto: 'Certificado de Estudios (por Periodo Académico)', costo: 40, paraQueSirve: 'Acredita formalmente las notas de un solo ciclo específico (ej. para demostrar avance semestral ante una beca, empresa o traslado parcial).' },
    { item: 5, cuenta: '00-638-002361', categoria: 'Certificados y Notas', concepto: 'Certificado Modular (PPP / EFSRT)', costo: 25, paraQueSirve: 'Diploma progresivo por cada módulo formativo aprobado (I, II o III). Te permite postular a empleos técnicos calificados antes de egresar y es requisito para titularte.' },
    { item: 6, cuenta: '00-638-002361', categoria: 'Certificados y Notas', concepto: 'Consolidado de notas (Asignaturas o Modular)', costo: 15, paraQueSirve: 'Resumen histórico oficial de todas tus calificaciones acumuladas en el sistema académico para seguimiento personal o trámite interno.' },
    { item: 7, cuenta: '00-638-002361', categoria: 'Constancias', concepto: 'Constancia de Egresado (numerada)', costo: 15, paraQueSirve: 'Demuestra ante empresas o convocatorias que ya culminaste el 100% de tus 6 semestres mientras tramitas tu Título Profesional.' },
    { item: 8, cuenta: '00-638-002361', categoria: 'Constancias', concepto: 'Constancia de Estudios (numerada)', costo: 15, paraQueSirve: 'Sirve para acreditar ante EsSalud, seguros privados, becas, bancos o empleadores que estás cursando estudios superiores activos.' },
    { item: 9, cuenta: '00-638-002361', categoria: 'Constancias', concepto: 'Constancia de Matrícula (numerada)', costo: 15, paraQueSirve: 'Certifica formalmente que te encuentras matriculado en el semestre vigente para asignación familiar, permisos laborales o entidades públicas.' },
    { item: 10, cuenta: '00-638-002361', categoria: 'Constancias', concepto: 'Constancia de No Adeudar', costo: 15, paraQueSirve: 'Demuestra que no debes libros en Biblioteca, equipos en laboratorios ni pagos en Tesorería. Es requisito obligatorio para dar Examen de Suficiencia o titularte.' },
    { item: 11, cuenta: '00-638-002361', categoria: 'Constancias', concepto: 'Constancia de Tercio Superior', costo: 15, paraQueSirve: 'Acredita que perteneces al tercio superior de rendimiento académico de tu promoción, clave para becas PRONABEC, prácticas destacadas y concursos.' },
    { item: 12, cuenta: '00-638-002361', categoria: 'Constancias', concepto: 'Constancia de Trámite de Título Profesional', costo: 15, paraQueSirve: 'Respalda formalmente ante tu centro de labores o concurso público que tu Título Profesional ya se encuentra en trámite y registro ante el MINEDU.' },
    { item: 13, cuenta: '00-638-002361', categoria: 'Prácticas y Convalidación', concepto: 'Convalidación de Prácticas Pre Profesionales con experiencia laboral y EFSRT', costo: 150, paraQueSirve: 'Permite que quienes trabajan en un puesto formal de su carrera convaliden sus horas de prácticas EFSRT presentando constancias de trabajo y evaluación.' },
    { item: 14, cuenta: '00-638-002361', categoria: 'Prácticas y Convalidación', concepto: 'Convalidación de Unidad Didáctica (traslado externo)', costo: 30, paraQueSirve: 'Evalúa y valida cada curso que ya aprobaste en otra universidad o instituto público/privado para que no tengas que repetirlo en el Hercar.' },
    { item: 15, cuenta: '00-638-002361', categoria: 'Prácticas y Convalidación', concepto: 'Copia de SÍLABOS visado (por hoja impresa)', costo: 1, paraQueSirve: 'Entrega el sílabo oficial sellado de cada curso que llevaste en el instituto si necesitas convalidar estudios en una universidad o en otro instituto.' },
    { item: 16, cuenta: '00-638-002361', categoria: 'Prácticas y Convalidación', concepto: 'Convalidación de Unidad Didáctica (traslado interno)', costo: 30, paraQueSirve: 'Valida unidades didácticas transversales o afines cuando te cambias de una carrera técnica a otra dentro del mismo IESTP Hermanos Cárcamo.' },
    { item: 17, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Derecho de Evaluación Extraordinaria (Unidad Didáctica Específica)', costo: 300, paraQueSirve: 'Permite rendir examen extraordinario para aprobar una unidad didáctica específica técnica pendiente (sin esperar un año completo para regularizar egreso).' },
    { item: 18, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Derecho de Evaluación Extraordinaria (Unidad Didáctica de Empleabilidad)', costo: 200, paraQueSirve: 'Permite rendir evaluación extraordinaria en cursos transversales/empleabilidad (comunicación, inglés, ética, emprendimiento) pendientes de aprobación.' },
    { item: 19, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Derecho de Titulación', costo: 100, paraQueSirve: 'Cubre el trámite administrativo, revisión del expediente de titulación, resolución directoral de título y gestión de registro ante la DREP / MINEDU.' },
    { item: 20, cuenta: '00-638-002361', categoria: 'Duplicados', concepto: 'Duplicado de Boleta de Notas (Por Periodo Académico)', costo: 10, paraQueSirve: 'Reemite tu boleta informativa de notas de un ciclo determinado si extraviaste la original entregada al finalizar el semestre.' },
    { item: 21, cuenta: '00-638-002361', categoria: 'Duplicados', concepto: 'Duplicado de Certificado Modular', costo: 30, paraQueSirve: 'Expide un nuevo ejemplar oficial con igual valor legal cuando perdiste o se deterioró tu Certificado Modular original (necesario para Suficiencia/Título).' },
    { item: 22, cuenta: '00-638-002361', categoria: 'Duplicados', concepto: 'Duplicado de Notas de haber aprobado Módulo Profesional PPP', costo: 10, paraQueSirve: 'Repone la constancia de calificación aprobatoria de tus prácticas de Módulo Profesional PPP.' },
    { item: 23, cuenta: '00-638-002361', categoria: 'Duplicados', concepto: 'Duplicado de Oficio de prácticas pre profesionales y/o EFSRT', costo: 4, paraQueSirve: 'Reemite la carta u oficio de presentación hacia la empresa receptora si el documento anterior venció o necesita reimpresión.' },
    { item: 24, cuenta: '00-638-002361', categoria: 'Duplicados', concepto: 'Duplicado de Título (Trámite y Formato)', costo: 200, paraQueSirve: 'Permite obtener un nuevo diploma oficial de Título Profesional Técnico por robo, pérdida o daño del original, previa denuncia policial y anulación oficial.' },
    { item: 25, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Examen de Suficiencia Profesional (incluye actas)', costo: 200, paraQueSirve: 'Modalidad de titulación mediante examen integral ante jurado que evalúa tus competencias teóricas y prácticas de toda la carrera (incluye actas).' },
    { item: 26, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Segunda Opción de Examen de Suficiencia Profesional', costo: 100, paraQueSirve: 'Brinda una segunda oportunidad a menor costo si en el primer intento de Examen de Suficiencia Profesional no lograste alcanzar la nota aprobatoria.' },
    { item: 27, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Formato de Título Profesional', costo: 60, paraQueSirve: 'Cubre el diploma oficial MINEDU impreso y el caligrafiado formal con tus nombres, carrera y fecha para ser firmado y entregado.' },
    { item: 28, cuenta: '00-638-002361', categoria: 'Certificados y Notas', concepto: 'Itinerario formativo por hoja', costo: 1, paraQueSirve: 'Documento oficial con el plan de estudios, horas y créditos de tu promoción (muy solicitado al postular a convalidación universitaria).' },
    { item: 29, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Licencia de Estudios (Alumnos del 2do. al 6to. Semestre)', costo: 100, paraQueSirve: 'Permite a estudiantes regulares (del II al VI ciclo) suspender temporalmente sus estudios sin perder su vacante ni figurar como abandono.' },
    { item: 30, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Matrícula Ordinaria para Ingresantes y Regulares', costo: 250, paraQueSirve: 'Matrícula semestral obligatoria para todos los cachimbos ingresantes y estudiantes regulares (recuerda: no hay pensiones ni mensualidades).' },
    { item: 31, cuenta: '00-638-002361', categoria: 'Documentos y Rectificaciones', concepto: 'Rectificación de Nombres y Apellidos (Estudiantes y Egresados)', costo: 40, paraQueSirve: 'Corrige en actas, sistema académico y legajo cualquier error en tildes, letras o cambio legal de DNI antes de emitir certificados o título.' },
    { item: 32, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Recuperación de Unidad Didáctica', costo: 35, paraQueSirve: 'Permite al estudiante que obtuvo nota 10, 11 o 12 al cierre del semestre rendir evaluación de subsanación para aprobar el curso sin repetirlo.' },
    { item: 33, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Reincorporación', costo: 65, paraQueSirve: 'Habilita nuevamente tu matrícula en el Sistema Académico para retomar clases tras haber solicitado Reserva de Matrícula o Licencia de Estudios.' },
    { item: 34, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Repitencia de Unidad Didáctica', costo: 35, paraQueSirve: 'Inscribe nuevamente al alumno en un curso desaprobado (con nota <= 9 o DPI) para llevarlo en el siguiente periodo correspondiente.' },
    { item: 35, cuenta: '00-638-002361', categoria: 'Evaluaciones y Matrícula', concepto: 'Reserva de Matrícula (Alumnos Ingresantes)', costo: 60, paraQueSirve: 'Protege la vacante ganada por un postulante recién ingresado que por trabajo, salud u otro motivo no puede estudiar el primer semestre inmediatamente.' },
    { item: 36, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Revalidación de acreditación de idioma extranjero (nivel B1)', costo: 150, paraQueSirve: 'Reconoce oficialmente certificados externos de idioma extranjero (ej. centros de idiomas universitarios o internacionales) para el requisito de titulación.' },
    { item: 37, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Revalidación de Título Profesional', costo: 200, paraQueSirve: 'Procedimiento oficial de homologación o actualización formal de título según normativa vigente.' },
    { item: 38, cuenta: '00-638-002361', categoria: 'Titulación', concepto: 'Sustentación de Trabajo de Aplicación Profesional', costo: 200, paraQueSirve: 'Modalidad de titulación donde sustentas ante jurado un proyecto productivo o solución tecnológica aplicada a la realidad laboral.' },
    { item: 39, cuenta: '00-638-002361', categoria: 'Traslados y Admisión', concepto: 'Derecho Traslado Externo (Instituto Privado)', costo: 200, paraQueSirve: 'Evaluación e ingreso al IESTP Hermanos Cárcamo para estudiantes que provienen de un instituto superior o universidad privada.' },
    { item: 40, cuenta: '00-638-002361', categoria: 'Traslados y Admisión', concepto: 'Derecho Traslado Externo (Instituto Público)', costo: 80, paraQueSirve: 'Evaluación e ingreso al IESTP Hermanos Cárcamo con tarifa preferencial para estudiantes provenientes de otro instituto o universidad pública.' },
    { item: 41, cuenta: '00-638-002361', categoria: 'Traslados y Admisión', concepto: 'Derecho de Traslado Interno de Carrera Profesional', costo: 80, paraQueSirve: 'Permite cambiar de especialidad entre Computación e Informática, ANI, Contabilidad o DPA dentro del mismo instituto.' },
    { item: 42, cuenta: '00-638-002361', categoria: 'Traslados y Admisión', concepto: 'Derecho Examen de Admisión', costo: 200, paraQueSirve: 'Derecho de inscripción para postular en el Examen de Admisión (100 preguntas) o modalidad de exonerados e ingresar al IESTP.' },
    { item: 43, cuenta: '00-638-002361', categoria: 'Documentos y Rectificaciones', concepto: 'Pago por Transferencia por error de cuenta', costo: 15, paraQueSirve: 'Regulariza y traslada contablemente un depósito cuando por error pagaste a la otra cuenta corriente del instituto en el Banco de la Nación.' },

    // --- CUENTA 00-638-025736: 23 CONCEPTOS DE ACTIVIDADES PRODUCTIVAS Y EMPRESARIALES ---
    { item: 1, cuenta: '00-638-025736', categoria: 'Formación y Admisión (025736)', concepto: 'Academia Pre Tecno Hercar 2026', costo: 400, paraQueSirve: 'Ciclo de preparación académica oficial del instituto (CEPRE) que te prepara en los temas del examen y brinda ingreso directo por orden de mérito.' },
    { item: 13, cuenta: '00-638-025736', categoria: 'Titulación e Idiomas (025736)', concepto: 'Ciclo de Actualización para Examen de Suficiencia Profesional', costo: 400, paraQueSirve: 'Curso obligatorio de actualización profesional para egresados del 2021 hacia atrás que van a rendir Examen de Suficiencia Profesional.' },
    { item: 16, cuenta: '00-638-025736', categoria: 'Titulación e Idiomas (025736)', concepto: 'Curso de Inglés Básico para Titulación', costo: 400, paraQueSirve: 'Curso institucional que acredita el requisito obligatorio de idioma extranjero para poder rendir el Examen de Suficiencia y obtener tu Título Profesional.' },
    { item: 17, cuenta: '00-638-025736', categoria: 'Titulación e Idiomas (025736)', concepto: 'Duplicado de Certificado de Inglés Básico para Titulación', costo: 50, paraQueSirve: 'Reemite el certificado oficial de haber aprobado el Curso de Inglés Básico del instituto en caso de pérdida (sacar 2 copias del voucher a Tesorería).' },
    { item: 18, cuenta: '00-638-025736', categoria: 'Titulación e Idiomas (025736)', concepto: 'Duplicado de Certificado de Actualización para Examen de Suficiencia', costo: 50, paraQueSirve: 'Reemite el certificado de haber aprobado el Ciclo de Actualización profesional si se extravió el original.' },
    { item: 11, cuenta: '00-638-025736', categoria: 'Ceremonia de Titulación (025736)', concepto: 'Alquiler de Toga y Birrete', costo: 50, paraQueSirve: 'Indumentaria académica ceremonial para participar oficialmente en tu ceremonia de colación y entrega de Título Profesional.' },
    { item: 21, cuenta: '00-638-025736', categoria: 'Ceremonia de Titulación (025736)', concepto: 'Medalla Institucional de Titulación', costo: 60, paraQueSirve: 'Medalla oficial grabada con el escudo del IESTP Hermanos Cárcamo impuesta al graduado durante la ceremonia de titulación.' },
    { item: 22, cuenta: '00-638-025736', categoria: 'Ceremonia de Titulación (025736)', concepto: 'Porta Título', costo: 50, paraQueSirve: 'Estuche rígido institucional elegante diseñado para resguardar y conservar tu Diploma de Título Profesional a Nombre de la Nación.' },
    { item: 12, cuenta: '00-638-025736', categoria: 'Ceremonia de Titulación (025736)', concepto: 'Brindis de Ceremonia (incluye estudiante, papá y mamá)', costo: 30, paraQueSirve: 'Derecho de participación del titulado junto a sus padres en el brindis de honor posterior a la ceremonia de graduación.' },
    { item: 20, cuenta: '00-638-025736', categoria: 'Ceremonia de Titulación (025736)', concepto: 'Invitado a Ceremonia (una persona)', costo: 15, paraQueSirve: 'Pase adicional para familiar o acompañante extra que desee asistir a tu ceremonia y brindis de graduación.' },
    { item: 14, cuenta: '00-638-025736', categoria: 'Distintivos Institucionales (025736)', concepto: 'Corbata Institucional - Estudiante', costo: 15, paraQueSirve: 'Corbata oficial con emblema del instituto para presentaciones formales, prácticas o actos cívicos.' },
    { item: 15, cuenta: '00-638-025736', categoria: 'Distintivos Institucionales (025736)', concepto: 'Corbatín Institucional - Estudiante', costo: 15, paraQueSirve: 'Corbatín formal institucional reglamentario para damas estudiantes en eventos protocolares.' },
    { item: 19, cuenta: '00-638-025736', categoria: 'Distintivos Institucionales (025736)', concepto: 'Insignia Institucional - Estudiante', costo: 5, paraQueSirve: 'Emblema bordado o metálico del IESTP Hermanos Cárcamo para uniforme oficial de carrera.' },
    { item: 23, cuenta: '00-638-025736', categoria: 'Distintivos Institucionales (025736)', concepto: 'Pin o Botón Institucional', costo: 25, paraQueSirve: 'Distintivo metálico de solapa para egresados, titulados y presentaciones ejecutivas.' },
    { item: 2, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Auditorio para Eventos Culturales (por día)', costo: 300, paraQueSirve: 'Uso del Auditorio Central para capacitaciones, seminarios, congresos académicos y actos culturales de instituciones externas.' },
    { item: 3, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Auditorio para Eventos Sociales (excepto bailes, por día)', costo: 500, paraQueSirve: 'Uso institucional del Auditorio Central para eventos protocolares o reuniones sociales sin fines de baile.' },
    { item: 4, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Aula (jornada de 8 horas)', costo: 70, paraQueSirve: 'Cesión temporal de un aula pedagógica para evaluaciones externas, talleres o exámenes de entidades aliadas.' },
    { item: 5, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Equipo de Sonido con Asistente (por hora)', costo: 40, paraQueSirve: 'Servicio de audio y amplificación con operador técnico para eventos realizados en las instalaciones del instituto.' },
    { item: 6, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Equipo Multimedia (por hora, dentro del IESTP)', costo: 40, paraQueSirve: 'Uso de proyector y sistema multimedia para exposiciones, charlas y talleres dentro del campus.' },
    { item: 7, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Laboratorio de Computación con 40 máquinas (por hora)', costo: 80, paraQueSirve: 'Uso de laboratorio equipado con 40 PCs para exámenes digitales, certificaciones, concursos públicos o capacitaciones externas.' },
    { item: 8, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de mesas (c/u)', costo: 5, paraQueSirve: 'Mobiliario auxiliar de apoyo por unidad para ferias, charlas o eventos desarrollados en el campus.' },
    { item: 9, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de Plataforma para Eventos Culturales y Recreativos (excepto bailes)', costo: 500, paraQueSirve: 'Uso de la losa/plataforma central del instituto para ferias institucionales, festivales culturales o jornadas deportivas diurnas.' },
    { item: 10, cuenta: '00-638-025736', categoria: 'Alquiler de Ambientes y Equipos (025736)', concepto: 'Alquiler de sillas (c/u)', costo: 3, paraQueSirve: 'Alquiler unitario de sillería institucional para eventos en plataforma o patio central.' }
  ]
};

/**
 * DIRECTORIO Y AMBIENTES DEL CAMPUS PAITA ALTA
 */
const CAMPUS_AMBIENTES_HERCAR = [
  { ambiente: 'Pabellón Administrativo', descripcion: 'Dirección General, Jefatura Académica, Secretaría General, Mesa de Partes y Ventanilla de Caja', icon: 'bi-building' },
  { ambiente: 'Centros de Cómputo de Computación e Informática (1, 2 y 3)', descripcion: 'Laboratorios equipados con computadoras Core i7, fibra óptica de alta velocidad y servidores de prueba', icon: 'bi-laptop' },
  { ambiente: 'Taller de Conectividad y Redes Cisco', descripcion: 'Racks con routers y switches Cisco, patch panels y herramientas para cableado estructurado', icon: 'bi-hdd-network' },
  { ambiente: 'Planta Piloto Pesquera (DPA)', descripcion: 'Autoclaves verticales, selladoras de conservas, cámaras de congelado y mesas de fileteo en acero quirúrgico', icon: 'bi-box-seam' },
  { ambiente: 'Laboratorio de Microbiología y Control de Calidad HACCP', descripcion: 'Incubadoras biológicas, equipos de medición físico-química y análisis de inocuidad marina', icon: 'bi-water' },
  { ambiente: 'Aulas Climatizadas de Negocios y Contabilidad', descripcion: 'Salas de proyección multimedia, simulación de despacho aduanero y software contable Concar/Siscont', icon: 'bi-calculator' },
  { ambiente: 'Centro de Recursos y Biblioteca Virtual Latina', descripcion: 'Espacios de lectura, computadoras de consulta y acceso a miles de libros digitales 24/7', icon: 'bi-book' },
  { ambiente: 'Tópico de Salud y Consejería', descripcion: 'Atención médica inmediata de primeros auxilios y afiliación activa gratuita al SIS', icon: 'bi-hospital' },
  { ambiente: 'Auditorio Central Institucional "Hermanos Cárcamo"', descripcion: 'Sala magna para conferencias, ceremonias de graduación y seminarios de innovación', icon: 'bi-people' },
  { ambiente: 'Losa Polideportiva y Cafetín', descripcion: 'Espacios recreativos para fulbito, vóley, campeonatos intercarreras y descanso estudiantil', icon: 'bi-trophy' }
];

/**
 * INFORMACIÓN INSTITUCIONAL OFICIAL EXTRAÍDA DEL PORTAL WEB (https://ieshercar.edu.pe/)
 */
const DATOS_OFICIALES_PORTAL = {
  portalUrl: 'https://ieshercar.edu.pe/',
  resolucionCreacion: 'Resolución Ministerial N° 232-87-ED',
  resolucionRevalidacion: 'Resolución Ministerial N° 0528-2006-ED',
  lema: 'Formando Profesionales y Construyendo Oportunidades',
  objetivo: 'Promover el desarrollo integral del estudiante mediante una formación académica, cultural y deportiva de alta calidad, contribuyendo al progreso de la comunidad y al prestigio de nuestro Instituto Tecnológico.',
  direccion: 'Av. Grau Mz. A Lt. 001 - Urb. El Parque, Paita, Piura, Perú',
  telefono: '(073) 640152',
  celularOrientacion: '969100257',
  correo: 'ieshercar@ieshercar.edu.pe',
  horarioAtencion: 'Lunes a viernes de 8:00 a. m. a 3:00 p. m.',
  cuentaMatriculaBN: '00-638-002361',
  cuentaInstitucionalBN: '00-638-002361',
  cuentaInglesBN: '00-638-025736',
  canalPagoOficial: 'Únicamente presencial en ventanillas del Banco de la Nación (no Págalo.pe, no agentes)',
  portalPagos: 'https://pagos.ieshercar.edu.pe/',
  portalAcademico: 'https://sistema.ieshercar.edu.pe/acceso',
  aulaVirtual: 'https://aula.ieshercar.edu.pe/',
  reglamentoInterno: 'Reglamento Interno 2025, Versión 02 (Aprobado el 11 de junio de 2025)',
  comiteDefensaEstudiante: 'CODE regido por RD N° 046-2021 para protección estudiantil, prevención y atención de quejas o denuncias'
};

/**
 * PLANA DOCENTE OFICIAL PUBLICADA EN EL PORTAL INSTITUCIONAL (20 Docentes / 4 Carreras)
 * Fuente: https://ieshercar.edu.pe/Nosotros/Estructura_Organizativa/Plana-Docente/
 */
const PLANA_DOCENTE_OFICIAL = [
  // Computación e Informática
  { id: 'doc-apsti-1', nombre: 'José Hernández Panta', carreraId: 'apsti', carrera: 'Computación e Informática', cvPublicado: true, perfil: 'Especialista en desarrollo de software, arquitectura de sistemas y bases de datos.' },
  { id: 'doc-apsti-2', nombre: 'Javier Jaramillo Atoche', carreraId: 'apsti', carrera: 'Computación e Informática', cvPublicado: true, perfil: 'Docente en redes de computadoras, conectividad y soporte tecnológico.' },
  { id: 'doc-apsti-3', nombre: 'Luis Cherre Lizama', carreraId: 'apsti', carrera: 'Computación e Informática', cvPublicado: true, perfil: 'Especialista en sistemas operativos, servidores e infraestructura tecnológica.' },
  { id: 'doc-apsti-4', nombre: 'Erick Denegri Arizapana', carreraId: 'apsti', carrera: 'Computación e Informática', cvPublicado: true, perfil: 'Docente en programación avanzada, aplicaciones empresariales y tecnologías cloud.' },
  { id: 'doc-apsti-5', nombre: 'Juan Ruidias Casaverde', carreraId: 'apsti', carrera: 'Computación e Informática', cvPublicado: true, perfil: 'Especialista en plataformas web, bases de datos y seguridad informática.' },

  // Administración de Negocios Internacionales (ANI)
  { id: 'doc-ani-1', nombre: 'Eduardo Masías de la Rosa', carreraId: 'ani', carrera: 'Administración de Negocios Internacionales', cvPublicado: true, perfil: 'Especialista en comercio exterior, logística portuaria y gestión aduanera.' },
  { id: 'doc-ani-2', nombre: 'Yemina Vite Piedra', carreraId: 'ani', carrera: 'Administración de Negocios Internacionales', cvPublicado: true, perfil: 'Docente en marketing internacional, administración y gestión empresarial.' },
  { id: 'doc-ani-3', nombre: 'Paola Manrique Purizaca', carreraId: 'ani', carrera: 'Administración de Negocios Internacionales', cvPublicado: true, perfil: 'Especialista en finanzas internacionales, formulación de proyectos y exportaciones.' },
  { id: 'doc-ani-4', nombre: 'Karolina Grace Farfán Cavero', carreraId: 'ani', carrera: 'Administración de Negocios Internacionales', cvPublicado: true, perfil: 'Docente en investigación de mercados, tratados comerciales y legislación aduanera.' },
  { id: 'doc-ani-5', nombre: 'Juan García Reto', carreraId: 'ani', carrera: 'Administración de Negocios Internacionales', cvPublicado: true, perfil: 'Especialista en operatividad portuaria, aduanas y distribución física internacional.' },

  // Contabilidad
  { id: 'doc-conta-1', nombre: 'Nelly Julca García', carreraId: 'conta', carrera: 'Contabilidad', cvPublicado: true, perfil: 'Especialista en formulación de estados financieros, auditoría y normas internacionales contables.' },
  { id: 'doc-conta-2', nombre: 'José Llontop Pasache', carreraId: 'conta', carrera: 'Contabilidad', cvPublicado: true, perfil: 'Docente en tributación, gestión fiscal, SUNAT y software contable empresarial.' },
  { id: 'doc-conta-3', nombre: 'Nilda Panta Flores', carreraId: 'conta', carrera: 'Contabilidad', cvPublicado: true, perfil: 'Especialista en costos, presupuestos y operaciones contables comerciales.' },
  { id: 'doc-conta-4', nombre: 'Edson Maza Gonzales', carreraId: 'conta', carrera: 'Contabilidad', cvPublicado: true, perfil: 'Docente en finanzas empresariales, análisis de balances y control de gestión.' },
  { id: 'doc-conta-5', nombre: 'Daniel Olaya Castillo', carreraId: 'conta', carrera: 'Contabilidad', cvPublicado: true, perfil: 'Especialista en contabilidad gubernamental, finanzas públicas y auditoría tributaria.' },

  // Desarrollo Pesquero y Acuícola (DPA)
  { id: 'doc-dpa-1', nombre: 'Rocío Chapa Tume', carreraId: 'dpa', carrera: 'Desarrollo Pesquero y Acuícola', cvPublicado: true, perfil: 'Especialista en procesamiento de productos hidrobiológicos, congelados y conservas.' },
  { id: 'doc-dpa-2', nombre: 'Dalila Barrios Cruz', carreraId: 'dpa', carrera: 'Desarrollo Pesquero y Acuícola', cvPublicado: true, perfil: 'Docente en sistemas de cultivo acuícola, biología marina y gestión ambiental.' },
  { id: 'doc-dpa-3', nombre: 'Fabiola Pinto Granda', carreraId: 'dpa', carrera: 'Desarrollo Pesquero y Acuícola', cvPublicado: true, perfil: 'Especialista en control de calidad, aseguramiento sanitario (HACCP / SANIPES) e inocuidad.' },
  { id: 'doc-dpa-4', nombre: 'Bertha Rufasto Kanashiro', carreraId: 'dpa', carrera: 'Desarrollo Pesquero y Acuícola', cvPublicado: true, perfil: 'Docente en tecnología pesquera, evaluación de recursos marinos y sostenibilidad costera.' },
  { id: 'doc-dpa-5', nombre: 'Sergio Panta Jacinto', carreraId: 'dpa', carrera: 'Desarrollo Pesquero y Acuícola', cvPublicado: true, perfil: 'Especialista en artes de pesca, navegación, operaciones de flota y manejo de recursos marinos.' }
];




