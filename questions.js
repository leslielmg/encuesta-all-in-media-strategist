// Definición única de la encuesta. La usan la encuesta (index.html)
// y la página de resultados (resultados.html). Si cambias opciones aquí,
// cámbialas también en apps-script/Code.gs (validación del servidor).
window.AIMS_SURVEY = {
  intro: {
    kicker: "Encuesta de satisfacción",
    title: "¡Gracias por formar parte del All In Media Strategist!",
    body: "Queremos conocer tu experiencia y recoger tus opiniones para seguir creando espacios de aprendizaje relevantes para nuestros equipos. Tus respuestas son anónimas y te tomará aproximadamente 3 minutos completarla.",
    cta: "Comenzar"
  },
  outro: {
    title: "Gracias por tus respuestas.",
    body: "Tu opinión nos ayuda a diseñar las próximas ediciones de All In Media Strategist."
  },
  questions: [
    {
      id: "q1_experiencia", type: "single", indicator: "Satisfacción general",
      text: "¿Cómo calificarías tu experiencia general en All In Media Strategist?",
      options: ["Excelente", "Muy buena", "Buena", "Regular", "Deficiente"]
    },
    {
      id: "q2_relevancia", type: "single", indicator: "Relevancia de contenido",
      text: "¿Qué tan relevantes consideras los temas abordados para tu desarrollo profesional y tus responsabilidades del día a día?",
      options: ["Muy relevantes", "Relevantes", "Medianamente relevantes", "Poco relevantes", "Nada relevantes"]
    },
    {
      id: "q3_sesiones", type: "matrix", indicator: "Desempeño de las sesiones",
      text: "¿Cómo calificarías el contenido y desarrollo de cada una de las sesiones?",
      help: "1 = Muy deficiente · 5 = Excelente",
      rows: [
        { id: "q3_brief", label: "Del brief a la oportunidad" },
        { id: "q3_dashboard", label: "Más allá del dashboard" },
        { id: "q3_framework", label: "Framework de medios" },
        { id: "q3_cocrear", label: "Inspirar y Co-Crear" }
      ],
      columns: ["1", "2", "3", "4", "5", "No participé"]
    },
    {
      id: "q4_aplicabilidad", type: "single", indicator: "Aplicabilidad",
      text: "¿Consideras que los conocimientos compartidos pueden aplicarse a tu trabajo diario?",
      options: ["Sí, definitivamente", "Sí, en gran medida", "Parcialmente", "Poco", "No"]
    },
    {
      id: "q5_organizacion", type: "single", indicator: "Organización y experiencia",
      text: "¿Cómo evaluarías la organización, logística y dinámica de las sesiones?",
      options: ["Excelente", "Muy buena", "Buena", "Regular", "Deficiente"]
    },
    {
      id: "q6_valoracion", type: "open", optional: true, indicator: "Aprendizajes y oportunidades de mejora",
      text: "¿Qué fue lo que más valoraste de los workshops y qué aspecto consideras que podríamos mejorar?",
      placeholder: "Escribe tu respuesta…"
    },
    {
      id: "q7_participacion", type: "scale", min: 0, max: 5, indicator: "Intención de volver a participar",
      text: "En una escala del 0 al 5, ¿qué tan probable es que consideres participar en una próxima edición de All In Media Strategist?",
      minLabel: "Nada probable", maxLabel: "Muy probable"
    },
    {
      id: "q8_nps", type: "scale", min: 0, max: 10, indicator: "Recomendación (NPS)",
      text: "En una escala del 0 al 10, ¿qué tan probable es que recomiendes All In Media Strategist a un colega?",
      minLabel: "Nada probable", maxLabel: "Muy probable"
    },
    {
      id: "q9_temas", type: "open", optional: true, indicator: "Aprendizajes y oportunidades de mejora",
      text: "¿Qué otros temas o conocimientos te gustaría que abordáramos en futuras sesiones?",
      help: "Pueden ser temas ya vistos o temas nuevos.",
      placeholder: "Escribe tu respuesta…"
    },
    {
      id: "q10_reto", type: "single", indicator: "Aprendizajes y oportunidades de mejora",
      text: "¿El workshop retó o cuestionó la manera en que realizas tu trabajo, motivándote a replantear tu enfoque o forma de abordar los proyectos?",
      options: ["Totalmente de acuerdo", "De acuerdo", "Ni de acuerdo ni en desacuerdo", "En desacuerdo", "Totalmente en desacuerdo"]
    }
  ]
};
