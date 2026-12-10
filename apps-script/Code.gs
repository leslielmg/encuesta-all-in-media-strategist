/**
 * All In Media Strategist — Encuesta de satisfacción
 * Backend en Google Apps Script, vinculado a una Google Sheet.
 *
 *  - doPost: recibe una respuesta anónima y la agrega como fila en la hoja "Respuestas".
 *  - doGet:  devuelve los resultados SOLO si se envía la clave correcta (?key=...).
 *
 * La clave se guarda en: Configuración del proyecto › Propiedades del script › RESULTS_KEY
 * (nunca en este código ni en GitHub).
 *
 * Anonimato: no se guarda nombre, correo, IP ni hora exacta. Solo la fecha del envío.
 */

var SHEET_NAME = "Respuestas";
var TIMEZONE = "America/Santo_Domingo";
var MAX_TEXT = 2000;

var L5_EXP = ["Excelente", "Muy buena", "Buena", "Regular", "Deficiente"];
var MATRIX_COLS = [1, 2, 3, 4, 5, "No participé"];

// Orden de columnas de la hoja. Si cambias preguntas en questions.js, ajusta esto.
var FIELDS = [
  { id: "q1_experiencia",   header: "1. Experiencia general",           type: "single", options: L5_EXP },
  { id: "q2_relevancia",    header: "2. Relevancia de los temas",       type: "single", options: ["Muy relevantes", "Relevantes", "Medianamente relevantes", "Poco relevantes", "Nada relevantes"] },
  { id: "q3_brief",         header: "3a. Sesión: Del brief a la oportunidad", type: "single", options: MATRIX_COLS },
  { id: "q3_dashboard",     header: "3b. Sesión: Más allá del dashboard",     type: "single", options: MATRIX_COLS },
  { id: "q3_framework",     header: "3c. Sesión: Framework de medios",        type: "single", options: MATRIX_COLS },
  { id: "q3_cocrear",       header: "3d. Sesión: Inspirar y Co-Crear",        type: "single", options: MATRIX_COLS },
  { id: "q4_aplicabilidad", header: "4. Aplicabilidad",                 type: "single", options: ["Sí, definitivamente", "Sí, en gran medida", "Parcialmente", "Poco", "No"] },
  { id: "q5_organizacion",  header: "5. Organización, logística y dinámica", type: "single", options: L5_EXP },
  { id: "q6_valoracion",    header: "6. Lo más valorado / qué mejorar", type: "open" },
  { id: "q7_participacion", header: "7. Probabilidad de participar de nuevo (0-5)", type: "int", min: 0, max: 5 },
  { id: "q8_nps",           header: "8. Recomendación (0-10, NPS)",     type: "int", min: 0, max: 10 },
  { id: "q9_temas",         header: "9. Temas para futuras sesiones",   type: "open" },
  { id: "q10_reto",         header: "10. El workshop retó mi forma de trabajar", type: "single", options: ["Totalmente de acuerdo", "De acuerdo", "Ni de acuerdo ni en desacuerdo", "En desacuerdo", "Totalmente en desacuerdo"] }
];

/* ------------------------------------------------------------------ */
/* Recibir respuestas                                                  */
/* ------------------------------------------------------------------ */
function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Trampa anti-bots: si el campo oculto viene lleno, fingimos éxito y no guardamos.
    if (body.hp) return json_({ ok: true });

    var row = [Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd")];
    for (var i = 0; i < FIELDS.length; i++) {
      var f = FIELDS[i];
      var v = validate_(f, body[f.id]);
      if (v === undefined) return json_({ ok: false, error: "Respuesta inválida en " + f.id });
      row.push(v);
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      sheet_().appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "No se pudo guardar la respuesta" });
  }
}

function validate_(f, v) {
  if (f.type === "open") {
    if (v == null) return "";
    if (typeof v !== "string") return undefined;
    var s = v.trim().slice(0, MAX_TEXT);
    // Evita que un texto se interprete como fórmula en la hoja.
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return s;
  }
  if (f.type === "int") {
    var n = Number(v);
    if (v === null || v === "" || !isFinite(n) || Math.floor(n) !== n || n < f.min || n > f.max) return undefined;
    return n;
  }
  // single
  for (var i = 0; i < f.options.length; i++) {
    if (f.options[i] === v) return v;
  }
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Entregar resultados (requiere clave)                                */
/* ------------------------------------------------------------------ */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === "ping") return json_({ ok: true });

  var cache = CacheService.getScriptCache();
  var fails = Number(cache.get("fails") || 0);
  if (fails >= 20) return json_({ ok: false, error: "Demasiados intentos. Espera 10 minutos." });

  var expected = PropertiesService.getScriptProperties().getProperty("RESULTS_KEY");
  if (!expected || expected.length < 12) {
    return json_({ ok: false, error: "Falta configurar RESULTS_KEY (mínimo 12 caracteres) en las propiedades del script." });
  }
  if (!p.key || p.key !== expected) {
    cache.put("fails", String(fails + 1), 600);
    return json_({ ok: false, error: "Clave incorrecta" });
  }

  var sh = sheet_();
  var values = sh.getDataRange().getValues();
  var rows = [];
  for (var r = 1; r < values.length; r++) {
    var obj = { fecha: values[r][0] instanceof Date ? Utilities.formatDate(values[r][0], TIMEZONE, "yyyy-MM-dd") : String(values[r][0]) };
    for (var c = 0; c < FIELDS.length; c++) {
      var val = values[r][c + 1];
      if (typeof val === "string" && val.charAt(0) === "'") val = val.slice(1);
      obj[FIELDS[c].id] = val;
    }
    rows.push(obj);
  }
  return json_({ ok: true, generated: new Date().toISOString(), rows: rows });
}

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    var headers = ["Fecha"].concat(FIELDS.map(function (f) { return f.header; }));
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Ejecuta esta función una vez desde el editor para crear la hoja y autorizar permisos. */
function configurarHoja() {
  sheet_();
  var key = PropertiesService.getScriptProperties().getProperty("RESULTS_KEY");
  Logger.log(key && key.length >= 12
    ? "Listo. Hoja creada y RESULTS_KEY configurada."
    : "Hoja creada. FALTA: agrega RESULTS_KEY (mínimo 12 caracteres) en Configuración del proyecto › Propiedades del script.");
}
