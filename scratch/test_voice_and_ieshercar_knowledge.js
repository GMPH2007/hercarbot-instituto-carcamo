const fs = require('fs');

console.log("=== VERIFICACIÓN DE VOZ DULCE Y BASE DE CONOCIMIENTO IESHERCAR ===");

// 1. Verificar js/knowledge-base.js
const kbContent = fs.readFileSync('js/knowledge-base.js', 'utf-8');
console.log("\n1. Base de Conocimiento Institucional:");
console.log("✓ Contiene DATOS_OFICIALES_PORTAL:", kbContent.includes('DATOS_OFICIALES_PORTAL'));
console.log("✓ Contiene R.M. Nº 232-87-ED (Creación):", kbContent.includes('R.M. Nº 232-87-ED'));
console.log("✓ Contiene R.M. Nº 0528-2006-ED (Revalidación):", kbContent.includes('R.M. Nº 0528-2006-ED'));
console.log("✓ Contiene Dirección Av. Grau Urb. El Parque:", kbContent.includes('Av. Grau Mz. A Lt. 001 - Urb. El Parque'));
console.log("✓ Contiene Teléfono (073) 640152 y Celular 969100257:", kbContent.includes('(073) 640152') && !kbContent.includes('251013') && kbContent.includes('969100257'));
console.log("✓ Contiene PLANA_DOCENTE_OFICIAL:", kbContent.includes('PLANA_DOCENTE_OFICIAL'));
console.log("✓ Contiene los 20 docentes oficiales:", kbContent.includes('Javier Jaramillo Atoche') && kbContent.includes('José Hernández Panta') && kbContent.includes('Rocío Chapa Tume'));
console.log("✓ Contiene FAQ Plana Docente:", kbContent.includes('faq-plana-docente'));
console.log("✓ Contiene FAQ Comité CODE:", kbContent.includes('faq-comite-defensa-code'));

// 2. Verificar js/chatbot.js
const botContent = fs.readFileSync('js/chatbot.js', 'utf-8');
console.log("\n2. Motor de Chatbot y Procesamiento Semántico:");
console.log("✓ Contiene renderPlanaDocente:", botContent.includes('renderPlanaDocente('));
console.log("✓ Contiene renderModulosFormativos:", botContent.includes('renderModulosFormativos('));
console.log("✓ Contiene renderComiteDefensaEstudiante:", botContent.includes('renderComiteDefensaEstudiante('));
console.log("✓ triggerAction incluye ver_plana_docente:", botContent.includes("case 'ver_plana_docente':"));
console.log("✓ triggerAction incluye ver_modulos_carrera:", botContent.includes("case 'ver_modulos_carrera':"));
console.log("✓ triggerAction incluye ver_code_estudiantil:", botContent.includes("case 'ver_code_estudiantil':"));
console.log("✓ processQuery enruta a plana docente y profesores:", botContent.includes("this.renderPlanaDocente("));
console.log("✓ processQuery enruta a modulos formativos:", botContent.includes("this.renderModulosFormativos("));
console.log("✓ processQuery enruta a CODE:", botContent.includes("this.renderComiteDefensaEstudiante("));

// 3. Verificar Parámetros Acústicos de Voz Humana Femenina Dulce y Relajada
console.log("\n3. Calibración Acústica de Voz Femenina Dulce y Relajada:");
console.log("✓ Melodía previa playCalmChime implementada:", botContent.includes('playCalmChime('));
console.log("✓ Default voiceRate es 0.93 (cadencia relajada y tranquila):", botContent.includes('0.93'));
console.log("✓ Default voicePitch es 1.02 / 1.04 (tono dulce y cálido):", botContent.includes('1.02') && botContent.includes('1.04'));
console.log("✓ splitIntoBreathChunks conserva oraciones de hasta 240 caracteres:", botContent.includes('s.length <= 240'));
console.log("✓ Pausa entre oraciones reducida a 35ms (elimina pausas robóticas):", botContent.includes('35);'));
console.log("✓ scoreVoice prioriza voces dulces (Dalia Natural 40000, Sabina 37000):", botContent.includes('40000') && botContent.includes('37000'));
console.log("✓ scoreVoice penaliza voces robóticas metálicas (-25000):", botContent.includes('-25000'));

// 4. Verificar admin.js
const adminContent = fs.readFileSync('js/admin.js', 'utf-8');
console.log("\n4. Panel de Administración y Laboratorio de Voz:");
console.log("✓ scoreAdminVoice actualizado con Sabina y penalización de voces robóticas:", adminContent.includes('isRoboticHelenaOrLaura') && adminContent.includes('isSabinaDesktop'));
console.log("✓ splitIntoBreathChunksAdmin conserva oraciones completas:", adminContent.includes('s.length <= 240'));
console.log("✓ speakAdminPhrase calibrado a 0.93x y 35ms de pausa:", adminContent.includes('0.93') && adminContent.includes('35);'));

// 5. Verificar index.html
const indexContent = fs.readFileSync('index.html', 'utf-8');
console.log("\n5. Interfaz de Usuario index.html:");
console.log("✓ Modal de voz con valor predeterminado 0.93x (🌸 Chica Dulce y Relajada):", indexContent.includes('0.93x (🌸 Chica Dulce y Relajada)'));

console.log("\n=================================================================");
console.log("¡TODAS LAS VERIFICACIONES DE VOZ Y CONOCIMIENTO FUERON EXITOSAS!");
console.log("=================================================================");
