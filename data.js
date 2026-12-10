/* ===== MATRIZ GTC 45 =====
   ND: 10 muy alto, 6 alto, 2 medio, 1 bajo
   NE: 4 continua, 3 frecuente, 2 ocasional, 1 esporádica
   NC: 100 mortal, 60 muy grave, 25 grave, 10 leve */
const HAZARDS = [
  {p:"Postura prolongada sentado con silla sin ajuste", c:"Biomecánico", a:"Desarrollo", nd:6, ne:4, nc:25, ctrl:"Silla ajustable, monitor a la altura de los ojos, pausas activas cada 50 min."},
  {p:"Movimientos repetitivos de teclado y mouse", c:"Biomecánico", a:"Desarrollo", nd:6, ne:3, nc:25, ctrl:"Teclado y mouse ergonómicos, apoya-muñecas, rutina de manos."},
  {p:"Puesto de teletrabajo improvisado (portátil en mesa baja)", c:"Biomecánico", a:"Teletrabajo", nd:6, ne:3, nc:25, ctrl:"Soporte para portátil, teclado externo y guía de puesto en casa."},
  {p:"Fatiga visual por uso continuo de pantallas", c:"Físico", a:"Desarrollo", nd:6, ne:4, nc:10, ctrl:"Regla 20-20-20, brillo adecuado, pausas visuales y control optométrico."},
  {p:"Iluminación inadecuada y reflejos en pantalla", c:"Físico", a:"Diseño", nd:2, ne:4, nc:10, ctrl:"Luz de 300–500 lux, pantalla perpendicular a la ventana, filtros anti-reflejo."},
  {p:"Ruido de servidores y equipos de climatización", c:"Físico", a:"Sala de servidores", nd:6, ne:3, nc:10, ctrl:"Aislamiento acústico, limitar permanencia y medición de ruido."},
  {p:"Temperaturas altas o bajas en la sala de servidores", c:"Físico", a:"Sala de servidores", nd:2, ne:3, nc:25, ctrl:"Climatización controlada, tiempos máximos de permanencia e hidratación."},
  {p:"Estrés por plazos de entrega y sobrecarga de trabajo", c:"Psicosocial", a:"Desarrollo", nd:6, ne:4, nc:10, ctrl:"Planeación realista de sprints, distribución de cargas y comité de convivencia."},
  {p:"Sobrecarga de alertas y carga mental en soporte", c:"Psicosocial", a:"Soporte técnico", nd:6, ne:3, nc:10, ctrl:"Priorizar alertas, turnos rotativos y pausas cognitivas."},
  {p:"Cables sueltos en zonas de circulación", c:"Condiciones de seguridad", a:"Sala de servidores", nd:6, ne:3, nc:25, ctrl:"Organizadores y canaletas, inspecciones mensuales, pasillos despejados."},
  {p:"Sobrecarga de tomas y multitomas", c:"Condiciones de seguridad", a:"Desarrollo", nd:2, ne:3, nc:60, ctrl:"Instalación eléctrica certificada, multitomas con protección, revisión periódica."},
  {p:"Contacto eléctrico en mantenimiento de servidores", c:"Condiciones de seguridad", a:"Sala de servidores", nd:2, ne:2, nc:100, ctrl:"Personal autorizado, bloqueo y etiquetado, señalización de riesgo eléctrico."},
  {p:"Caídas al mismo nivel por cajas o equipos en el pasillo", c:"Condiciones de seguridad", a:"Soporte técnico", nd:2, ne:3, nc:10, ctrl:"Orden y aseo, zonas de almacenamiento definidas."},
  {p:"Virus y bacterias en teclados, mouse y escritorios compartidos", c:"Biológico", a:"Todas las áreas", nd:2, ne:4, nc:10, ctrl:"Desinfección periódica, kits de limpieza y hábitos de higiene."},
  {p:"Productos de limpieza y polvo en servidores", c:"Químico", a:"Sala de servidores", nd:2, ne:2, nc:10, ctrl:"Fichas de seguridad, ventilación y limpieza por personal capacitado."},
  {p:"Sismo, incendio o tormenta eléctrica", c:"Fenómenos naturales", a:"Todas las áreas", nd:2, ne:1, nc:100, ctrl:"Plan de emergencias, brigada, simulacros, rutas de evacuación y extintores."},
  {p:"Polvo acumulado en equipos de oficina", c:"Químico", a:"Administrativo", nd:2, ne:1, nc:10, ctrl:"Limpieza programada y mantenimiento preventivo."}
];

/* ===== PAUSAS ACTIVAS ===== [texto, segundos] */
const ROUTINES = {
  "Manos y muñecas": [
    ["Abre y cierra los puños suavemente", 20],
    ["Gira las muñecas hacia un lado", 20],
    ["Gira las muñecas hacia el otro lado", 20],
    ["Estira los dedos de una mano con ayuda de la otra", 25],
    ["Repite el estiramiento con la otra mano", 25]
  ],
  "Tronco y espalda": [
    ["De pie, entrelaza las manos y estira los brazos hacia arriba", 25],
    ["Inclina el tronco suavemente a la derecha", 20],
    ["Inclina el tronco suavemente a la izquierda", 20],
    ["Gira el tronco con los brazos relajados", 25],
    ["Lleva los hombros hacia atrás y respira profundo", 30]
  ],
  "Vista y cuello": [
    ["Mira un objeto lejano (≈6 m) sin parpadear de forma forzada", 20],
    ["Parpadea de forma lenta y repetida", 15],
    ["Mueve los ojos arriba y abajo sin mover la cabeza", 15],
    ["Mueve los ojos a derecha e izquierda", 15],
    ["Inclina el cuello suavemente a cada lado", 30]
  ]
};

/* ===== GALERÍA (20) =====
   Imágenes: images/peligro-01-antes.jpg y images/peligro-01-despues.jpg ... */
const GALLERY = [
  ["Cables sueltos en el pasillo","Condiciones de seguridad","Cables cruzando la zona de paso.","Cables recogidos en canaleta."],
  ["Multitoma sobrecargada","Condiciones de seguridad","Varios equipos en una sola multitoma.","Conexiones distribuidas y protegidas."],
  ["Salida de emergencia bloqueada","Condiciones de seguridad","Cajas frente a la ruta de evacuación.","Ruta despejada y señalizada."],
  ["Silla sin ajuste","Biomecánico","Silla fija con respaldo inadecuado.","Silla ajustable con soporte lumbar."],
  ["Monitor demasiado bajo","Biomecánico","Pantalla por debajo de la línea de visión.","Monitor con borde superior a la altura de los ojos."],
  ["Portátil sin soporte","Biomecánico","Portátil sobre la mesa, cuello flexionado.","Soporte, teclado y mouse externos."],
  ["Muñecas dobladas al teclear","Biomecánico","Muñecas en extensión sobre el borde.","Muñecas neutras con apoya-muñecas."],
  ["Pies sin apoyo","Biomecánico","Pies colgando o cruzados.","Pies apoyados en reposapiés."],
  ["Reflejos en la pantalla","Físico","Ventana detrás del monitor.","Pantalla perpendicular y persiana."],
  ["Iluminación insuficiente","Físico","Puesto con poca luz.","Luminaria con 300–500 lux."],
  ["Ruido en sala de servidores","Físico","Permanencia prolongada junto a equipos ruidosos.","Aislamiento y tiempos de permanencia."],
  ["Sala de servidores muy caliente","Físico","Ventilación deficiente.","Climatización controlada y monitoreo."],
  ["Sin pausas visuales","Físico","Horas seguidas frente a la pantalla.","Alertas 20-20-20 activas."],
  ["Escritorio desordenado","Condiciones de seguridad","Objetos y residuos en el puesto.","Puesto organizado y limpio."],
  ["Teclado y mouse sucios","Biológico","Superficies compartidas sin desinfectar.","Rutina de desinfección y kits."],
  ["Productos químicos sin rotular","Químico","Envases sin etiqueta junto a los equipos.","Envases rotulados y ficha de seguridad."],
  ["Extintor obstruido","Fenómenos naturales","Extintor tapado por cajas.","Extintor visible, señalizado y vigente."],
  ["Teletrabajo en el sofá","Biomecánico","Trabajo sin superficie ni respaldo adecuados.","Espacio dedicado con mesa y silla."],
  ["Carga mental por alertas","Psicosocial","Demasiadas notificaciones simultáneas.","Alertas priorizadas y silenciadas."],
  ["Equipo sin señalización eléctrica","Condiciones de seguridad","Tablero eléctrico sin señales.","Señalización de riesgo eléctrico visible."]
].map((g,i)=>{const n=String(i+1).padStart(2,"0");
  return {id:n,t:g[0],c:g[1],antes:g[2],despues:g[3],
    imgA:`images/peligro-${n}-antes.jpg`,imgD:`images/peligro-${n}-despues.jpg`};});

/* ===== GLOSARIO (30) ===== */
const GLOSSARY = [
  ["Peligro","Fuente, situación o acto con capacidad de causar daño. Ej.: un cable atravesado en el paso."],
  ["Riesgo","Combinación de la probabilidad de un evento peligroso y la gravedad de sus consecuencias."],
  ["Accidente de trabajo","Suceso repentino por causa o con ocasión del trabajo que produce lesión, alteración, invalidez o muerte."],
  ["Enfermedad laboral","Enfermedad contraída por la exposición a factores de riesgo propios del trabajo."],
  ["Incidente de trabajo","Suceso que pudo causar un accidente pero no produjo lesión ni daño. Ej.: un tropiezo sin caída."],
  ["Acto inseguro","Acción de una persona que se aparta de la forma segura de hacer una tarea."],
  ["Condición insegura","Estado del lugar, equipo o instalación que puede causar un accidente."],
  ["Identificación de peligros","Proceso de reconocer qué puede causar daño, dónde y a quién."],
  ["Evaluación y valoración de riesgos","Estimación del nivel de riesgo según probabilidad y consecuencias para decidir controles."],
  ["Matriz de peligros (IPER)","Herramienta que registra peligros, expuestos, valoración del riesgo y medidas de intervención."],
  ["Seguridad y Salud en el Trabajo (SST)","Disciplina que previene lesiones y enfermedades laborales y promueve condiciones seguras."],
  ["SG-SST","Proceso continuo para planear, aplicar, evaluar y mejorar acciones de prevención y protección."],
  ["COPASST","Comité Paritario de Seguridad y Salud en el Trabajo: apoya la promoción y vigilancia de la SST."],
  ["Comité de Convivencia Laboral","Instancia que previene y atiende situaciones de acoso laboral."],
  ["Riesgo biomecánico","Posibilidad de daño por posturas, movimientos repetitivos, esfuerzos o cargas."],
  ["Ergonomía","Disciplina que adapta el trabajo, los equipos y el entorno a las personas."],
  ["Ergonomía cognitiva","Estudia atención, memoria y toma de decisiones en relación con el diseño del trabajo."],
  ["Pausa activa","Descanso breve con movimientos suaves que reduce la fatiga durante la jornada."],
  ["Riesgo psicosocial","Condiciones de la organización y las relaciones laborales que afectan la salud mental y física."],
  ["Estrés laboral","Respuesta física y mental cuando las exigencias del trabajo superan los recursos de la persona."],
  ["Síndrome visual informático","Molestias visuales por uso prolongado de pantallas: cansancio, sequedad, visión borrosa."],
  ["Síndrome del túnel carpiano","Compresión del nervio mediano en la muñeca; produce hormigueo, dolor o debilidad en la mano."],
  ["Riesgo eléctrico","Posibilidad de lesión por contacto con energía eléctrica o fallas en instalaciones."],
  ["Riesgo locativo","Posibilidad de accidente por condiciones físicas de pisos, escaleras, pasillos o distribución."],
  ["Elementos de Protección Personal (EPP)","Equipos que usa el trabajador cuando los controles anteriores no son suficientes."],
  ["Jerarquía de controles","Orden de intervención: eliminación, sustitución, ingeniería, administrativos y EPP."],
  ["Plan de emergencias","Procedimientos, recursos y responsabilidades para prevenir y responder ante emergencias."],
  ["Señalización de seguridad","Señales que advierten peligros, prohibiciones, obligaciones, rutas o equipos de emergencia."],
  ["Inspección de seguridad","Revisión planificada de lugares y equipos para detectar y corregir peligros."],
  ["Teletrabajo seguro","Trabajo a distancia con condiciones ergonómicas, tecnológicas y preventivas adecuadas."]
];

/* ===== PUESTO IDEAL ===== */
const IDEAL = [
  {i:"🪑",t:"Ergonomía postural",l:["Silla ajustable con soporte lumbar y apoyabrazos","Rodillas y codos a ~90°–110°","Pies apoyados en el piso o reposapiés","Mesa a altura de codos, espacio libre para las piernas"]},
  {i:"🖥️",t:"Monitor y vista",l:["Borde superior a la altura de los ojos o ligeramente por debajo","Distancia aproximada de 50–70 cm","Pantalla perpendicular a las ventanas","Brillo y contraste ajustados; modo oscuro por la tarde"]},
  {i:"💡",t:"Iluminación",l:["Luz general de 300–500 lux","Luz natural lateral, nunca frente ni detrás del monitor","Lámpara auxiliar con luz neutra","Filtros o persianas contra reflejos"]},
  {i:"⌨️",t:"Periféricos",l:["Teclado y mouse a la altura de los codos","Muñecas en posición neutra, con apoya-muñecas si se requiere","Mouse vertical o trackball si hay molestias","Portátil siempre con soporte y teclado externo"]},
  {i:"🔌",t:"Gestión de cables",l:["Canaletas y organizadores en el piso y bajo el escritorio","Multitomas con protección, sin sobrecarga","Cables etiquetados y fuera de zonas de paso","Rutas de evacuación y extintores despejados"]},
  {i:"🧠",t:"Entorno cognitivo",l:["Notificaciones priorizadas y modo concentración","Bloques de trabajo profundo sin interrupciones","Ruido controlado (audífonos o zonas silenciosas)","Pausas activas y descanso visual programados"]}
];

/* ===== LISTA QA ===== */
const QA = [
  {g:"🧠 Ergonomía cognitiva y carga mental",i:[
    "Las tareas del sprint tienen alcance y plazos realistas.",
    "Las notificaciones y alertas están priorizadas (sin saturación).",
    "Existen bloques de trabajo sin interrupciones.",
    "Se distribuye la carga entre el equipo y se evitan horas extra continuas.",
    "Hay un canal para reportar estrés o acoso laboral (Comité de Convivencia).",
    "La interfaz y las herramientas de soporte son claras y reducen el esfuerzo mental."]},
  {g:"👁️ Fatiga visual",i:[
    "Se aplica la regla 20-20-20 con alertas activas.",
    "El brillo y el contraste de la pantalla están ajustados al ambiente.",
    "No hay reflejos ni deslumbramientos en la pantalla.",
    "La distancia al monitor es de 50–70 cm y el borde superior está a la altura de los ojos.",
    "Se realizan controles visuales periódicos."]},
  {g:"🪑 Puesto de trabajo y condiciones seguras",i:[
    "La silla es ajustable y se usa con la espalda apoyada.",
    "Teclado y mouse permiten mantener las muñecas en posición neutra.",
    "Los cables están organizados y no obstruyen zonas de paso.",
    "Las multitomas no están sobrecargadas y las instalaciones eléctricas están en buen estado.",
    "Las rutas de evacuación y los extintores están despejados y señalizados.",
    "Se realizan pausas activas al menos cada 50 minutos.",
    "El puesto de teletrabajo cumple las mismas condiciones del puesto en oficina."]}
];

/* ===================== ACTIVIDAD 7 + 8: DATOS NUEVOS ===================== */

/* ----- CARGOS ----- r = clasificaciones GTC 45 asociadas (propuesta, ajústalas si quieres) */
const CARGOS = [
  {i:"🧭", n:"Gerente general", f:"Se encarga de dirigir la empresa y tomar decisiones.", r:["Psicosocial","Biomecánico"]},
  {i:"💻", n:"Desarrolladores de software", f:"Crean, programan y mantienen aplicaciones y sistemas.", r:["Biomecánico","Físico","Psicosocial"]},
  {i:"🔍", n:"Analistas de sistemas", f:"Analizan las necesidades de los clientes y buscan soluciones tecnológicas.", r:["Psicosocial","Biomecánico","Físico"]},
  {i:"🎨", n:"Diseñadores UI/UX", f:"Diseñan la apariencia y la facilidad de uso de las aplicaciones.", r:["Físico","Biomecánico"]},
  {i:"🛠️", n:"Técnicos de soporte", f:"Ayudan a solucionar problemas con computadores, programas y equipos.", r:["Condiciones de seguridad","Biomecánico","Psicosocial"]},
  {i:"✅", n:"Analista de calidad (QA)", f:"Revisa que los programas funcionen correctamente y no tengan errores.", r:["Físico","Psicosocial"]},
  {i:"🗄️", n:"Administrador de bases de datos", f:"Organiza y protege la información almacenada.", r:["Condiciones de seguridad","Físico","Psicosocial"]}
];

/* ----- RESPONSABLE SST: llena lo que quieras; lo vacío queda como espacio reservado ----- */
const SST_RESP = {
  nombre: "",                 // ej. "Nombre Apellido"
  foto: "",                   // ej. "images/responsable-sst.jpg"
  funcion: "Se encarga de apoyar la identificación de riesgos y las medidas de prevención para los trabajadores.",
  bloques: [
    {t:"Responsabilidades en el SG-SST", ph:"Aquí irán las responsabilidades del cargo.", html:""},
    {t:"Plan anual de trabajo", ph:"Aquí irá el plan anual de SST.", html:""},
    {t:"Canal de reporte de peligros", ph:"Aquí irán los medios de contacto y reporte.", html:""},
    {t:"Capacitaciones e inspecciones", ph:"Aquí irá el cronograma de capacitaciones e inspecciones.", html:""}
  ]
};

/* ----- PLANOS: agrega archivos en planos/ y regístralos aquí -----
   {cat:"Planta general", titulo:"Plano de planta", src:"planos/planta.jpg", nota:"Escala 1:50"} */
const PLANO_CATS = ["Planta general","Rutas de evacuación","Instalación eléctrica","Otros"];
const PLANOS = [];

/* ----- VIDEO DEL CASO -----
   Opción A (recomendada si pesa mucho): youtube:"ID_DEL_VIDEO" (video no listado)
   Opción B: src:"video/caso.mp4" (máx. 100 MB en GitHub) */
const VIDEO = {
  titulo: "Caso de estudio SST",
  descripcion: "",
  youtube: "",
  src: "",
  poster: "",
  analisis: {                  // pon HTML en cada pestaña cuando lo tengas
    "Descripción del caso": "",
    "Peligros identificados": "",
    "Análisis de causas": "",
    "Medidas correctivas": "",
    "Lecciones aprendidas": ""
  }
};

/* ----- RENDERS 3D (Actividad 8): guarda las imágenes en renders/ como render-01.jpg ... ----- */
const RENDERS = [
  ["Planta general","Vista cenital de toda la oficina TI"],
  ["Vista isométrica","Volumetría general del sitio de trabajo"],
  ["Detalle del puesto ergonómico","Silla, monitor, periféricos y cableado"],
  ["Pasillos y rutas de evacuación","Rutas demarcadas y señalizadas"],
  ["Salida de emergencia despejada","Puerta de evacuación con señalética"],
  ["Extintores CO2 / Solkaflam","Equipos para riesgo eléctrico"],
  ["Botiquín de primeros auxilios","Ubicación y señalización"],
  ["Punto ecológico","Canecas de separación en la fuente"],
  ["Zona de acopio RAEE","Residuos electrónicos"],
  ["Punto de encuentro externo","Zona segura exterior señalizada"],
  ["Sala de servidores (extra)","Cableado, señales de riesgo eléctrico"],
  ["Vista interior general (extra)","Ambiente de trabajo completo"]
].map((r,i)=>{const n=String(i+1).padStart(2,"0");return {id:n,t:r[0],d:r[1],src:`renders/render-${n}.jpg`};});

/* ----- ELEMENTOS OBLIGATORIOS ACTIVIDAD 8 ----- */
const ELEMS = [
  ["Salidas de emergencia despejadas","Renders 04 y 05"],
  ["Rutas de evacuación demarcadas","Renders 01, 04"],
  ["Extintores CO2 / Solkaflam (riesgo eléctrico)","Render 06"],
  ["Botiquín de primeros auxilios","Render 07"],
  ["Puesto de trabajo ergonómico ideal","Render 03"],
  ["Punto ecológico","Render 08"],
  ["Zona de acopio de residuos electrónicos (RAEE)","Render 09"],
  ["Puntos de encuentro externos","Render 10"],
  ["Señalética normalizada NTC 1461","Todos los renders"]
];

/* ----- SEÑALÉTICA NTC 1461 ----- */
const SENALES = [
  {col:"#16a34a", n:"Verde — condición segura", u:"Salidas de emergencia, rutas de evacuación, primeros auxilios, punto de encuentro."},
  {col:"#dc2626", n:"Rojo — prohibición y contra incendio", u:"Extintores, prohibiciones (no fumar, no obstruir)."},
  {col:"#2563eb", n:"Azul — obligación", u:"Uso de EPP y acciones obligatorias."},
  {col:"#f59e0b", n:"Amarillo — advertencia", u:"Riesgo eléctrico, piso resbaloso, precaución."}
];

/* ----- NORMATIVA (según tus Actividades 2 y 3) ----- */
const NORMAS = [
  {n:"Ley 100 de 1993", t:"Sistema de Seguridad Social Integral", r:"Crea el sistema con cuatro componentes: pensiones, salud, riesgos laborales y servicios sociales complementarios.", a:"Todos los trabajadores de SoftTech, presenciales o en casa, deben tener protección en salud, pensión y riesgos laborales."},
  {n:"Ley 1438 de 2011", t:"Reforma del sistema de salud", r:"Complementa el sistema de salud y busca la cobertura universal; opera con régimen contributivo y subsidiado.", a:"Los empleados con contrato cotizan al régimen contributivo."},
  {n:"Resolución 2013 de 1986", t:"COPASST", r:"Regula la organización y el funcionamiento del Comité Paritario: conformación, elecciones y reuniones (mínimo una al mes, en horario laboral).", a:"Con ~25 trabajadores: 1 representante del empleador y 1 de los trabajadores, cada uno con suplente."},
  {n:"Decreto 1477 de 2014", t:"Tabla de enfermedades laborales", r:"Establece la tabla de enfermedades laborales; una enfermedad fuera de la tabla puede reconocerse si se demuestra la relación causal.", a:"Los problemas musculoesqueléticos por posturas y movimientos repetitivos son frecuentes en desarrollo de software."},
  {n:"Ley 1010 de 2006", t:"Acoso laboral", r:"Define seis modalidades: maltrato, persecución, discriminación, entorpecimiento, inequidad y desprotección laboral.", a:"Cargas excesivas y plazos imposibles para forzar una renuncia serían persecución laboral."},
  {n:"Resolución 3461 de 2025", t:"Comité de Convivencia Laboral", r:"Lineamientos para la conformación y el funcionamiento del comité; deroga las Resoluciones 652 y 1356 de 2012.", a:"SoftTech debe contar con canales y comité para prevenir y atender el acoso laboral."},
  {n:"Resolución 1401 de 2007", t:"Investigación de incidentes y accidentes", r:"Fija las obligaciones y requisitos mínimos para investigar incidentes y accidentes de trabajo, identificar causas y definir medidas correctivas.", a:"Una caída por un cable suelto debe investigarse y corregirse para que no se repita."},
  {n:"Ley 1562 de 2012", t:"Sistema General de Riesgos Laborales", r:"Define accidente de trabajo y enfermedad laboral, la afiliación obligatoria y las prestaciones asistenciales y económicas.", a:"También cubre el teletrabajo cuando se demuestra relación con las funciones laborales."},
  {n:"Resolución 0312 de 2019", t:"Estándares mínimos del SG-SST", r:"Establece los estándares mínimos según el número de trabajadores y la clase de riesgo.", a:"SoftTech pertenece al grupo de 11 a 50 trabajadores (riesgo I, II o III: artículos 9 y 10); la clase definitiva depende de su actividad económica."}
];
