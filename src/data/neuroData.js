// Atlas Neuro-Emocional Completo (8 emociones fundamentales) + Juego General Interactivo
// Coordenadas 3D calibradas al modelo anatómico brain.glb:
// +Z = Frontal (anterior) | -Z = Occipital (posterior)
// +Y = Superior (parietal) | -Y = Inferior (temporal / tronco)
// +X = Hemisferio Izquierdo | -X = Hemisferio Derecho

export const EMOTIONS = [
  {
    id: 'alegria',
    name: 'Alegría',
    shortName: 'Alegría',
    category: 'Expansiva · Recompensa',
    code: 'E-01 / R-01',
    colorHex: '#fbbf24',
    colorSecondaryHex: '#f59e0b',
    rgb: [1.0, 0.78, 0.16],
    rgb2: [0.96, 0.56, 0.05],
    regionTitle: 'Núcleo Accumbens (Estriado Ventral) + Corteza Prefrontal Izquierda',
    regionDetail:
      'Vía dopaminérgica mesolímbica (área tegmental ventral → núcleo accumbens) junto a la activación asimétrica prefrontal izquierda.',
    neurotransmitters: [
      {
        name: 'Dopamina',
        tag: 'Motivación y placer',
        role: 'Señaliza recompensa, anticipación positiva y refuerza la repetición de experiencias gratificantes.',
      },
      {
        name: 'Serotonina',
        tag: 'Bienestar estable',
        role: 'Aporta sensación de satisfacción serena, estabilidad anímica y apertura social.',
      },
      {
        name: 'Endorfinas',
        tag: 'Vitalidad física',
        role: 'Reducen la percepción de fatiga o dolor y generan ligereza corporal (especialmente al reír).',
      },
    ],
    secretionSteps: [
      'La corteza sensorial y prefrontal interpretan un estímulo como significativo, seguro o gratificante.',
      'El área tegmental ventral (ATV, en el mesencéfalo) dispara impulsos hacia el núcleo accumbens.',
      'Se libera una ráfaga de dopamina acompañada de serotonina y endorfinas que activan la corteza prefrontal izquierda.',
    ],
    bodyEffects:
      'Relajación vascular periférica, sonrisa genuina (músculos cigomático y orbicular), respiración más fluida, mejora transitoria de la variabilidad cardíaca y sensación de energía ligera.',
    mindEffects:
      'Amplía el foco atencional ("teoría de ampliación y construcción" de Fredrickson), impulsa la creatividad, facilita la memoria episódica y aumenta la disposición a cooperar.',
    softSkillBridge: 'Optimismo realista, motivación intrínseca y clima positivo en equipo.',
    evolutionaryRole:
      'Señala que el entorno ofrece recursos o vínculos valiosos, motivándonos a explorar, aprender y repetir conductas beneficiosas.',
    balanceInfo: {
      healthy: 'Energía creativa, disfrute genuino, flexibilidad mental y conexión cálida con otros.',
      excess: 'Euforia impulsiva o búsqueda compulsiva de dopamina rápida que minimiza riesgos reales.',
      regulationTip: 'Practicar el "saboreo consciente" (savoring): detenerse 20 segundos a registrar qué se siente en el cuerpo para consolidar la memoria positiva.',
    },
    functionalLearning:
      'En Habilidades para la Vida aprendimos que la alegría no es solo ausencia de malestar: distinguir entre la dopamina rápida (placer fugaz) y la serotonina ligada a vínculos y propósito nos ayuda a construir bienestar real y sostenible.',
    highlightMeshes: ['left-frontal', 'midbrain', 'left-lateral-ventricle'],
    hotspots: [
      { pos: [0.36, 0.10, 0.56], radius: 0.72 },
      { pos: [0.76, 0.68, 1.18], radius: 0.76 },
      { pos: [0.06, -0.22, 0.08], radius: 0.50 },
    ],
    markers: [
      { code: 'E-01', label: 'Núcleo Accumbens', pos: [0.42, 0.10, 0.58] },
      { code: 'R-01', label: 'Prefrontal Izquierda', pos: [0.84, 0.72, 1.24] },
    ],
    fiberArc: {
      start: [0.06, -0.22, 0.08],
      mid: [0.42, 0.28, 0.62],
      end: [0.76, 0.68, 1.18],
    },
    cameraPos: [3.9, 1.25, 3.4],
  },
  {
    id: 'rabia',
    name: 'Rabia / Ira',
    shortName: 'Rabia',
    category: 'Defensiva · Activación',
    code: 'E-02 / R-02',
    colorHex: '#ff4257',
    colorSecondaryHex: '#ff6e2e',
    rgb: [1.0, 0.22, 0.30],
    rgb2: [1.0, 0.42, 0.14],
    regionTitle: 'Amígdala + Hipotálamo + Corteza Orbitofrontal',
    regionDetail:
      'Activación intensa del complejo amigdalino e hipotálamo con descenso temporal del control inhibitorio en la corteza prefrontal.',
    neurotransmitters: [
      {
        name: 'Adrenalina',
        tag: 'Energía de ataque',
        role: 'Acelera el pulso, dilata bronquios y redirige sangre a brazos y piernas en menos de 2 segundos.',
      },
      {
        name: 'Noradrenalina',
        tag: 'Hiperfoco amenazante',
        role: 'Eleva la vigilancia y estrecha la atención sobre el obstáculo o la injusticia percibida.',
      },
      {
        name: 'Cortisol',
        tag: 'Sostén del estrés',
        role: 'Libera glucosa en sangre para mantener la respuesta energética si el conflicto continúa.',
      },
    ],
    secretionSteps: [
      'La amígdala detecta una transgresión, frustración o injusticia y envía una señal ultrarrápida al hipotálamo.',
      'El hipotálamo activa el sistema nervioso simpático y la médula suprarrenal.',
      'En segundos se liberan adrenalina y noradrenalina al torrente sanguíneo, reduciendo temporalmente la reflexión fría prefrontal.',
    ],
    bodyEffects:
      'Aumento abrupto de frecuencia cardíaca y presión arterial, mandíbula y puños tensos, calor facial (vasodilatación en rostro), voz más intensa y respiración torácica rápida.',
    mindEffects:
      'Efecto túnel cognitivo (cuesta ver matices o la perspectiva ajena), sesgo de atribución hostil, impulso a confrontar y reducción temporal de la empatía cognitiva.',
    softSkillBridge: 'Poner límites firmes, autocontrol emocional y asertividad constructiva.',
    evolutionaryRole:
      'Moviliza energía física y psicológica para defender límites, recursos, dignidad propia o de otros frente a una amenaza o injusticia.',
    balanceInfo: {
      healthy: 'Señal clara de que un límite fue cruzado; motor de cambio y firmeza respetuosa.',
      excess: 'Agresividad verbal/física, decisiones impulsivas lamentables y desgaste cardiovascular por cortisol sostenido.',
      regulationTip: 'Regla de la pausa fisiológica: exhalar más lento de lo que se inhala (ej. inhalar 4s, exhalar 6s) frena el simpático y devuelve el mando al lóbulo frontal.',
    },
    functionalLearning:
      'Ser funcional no significa nunca sentir rabia, sino reconocerla sin dejarnos llevar por el secuestro amigdalino: transformar esa energía defensiva en un límite claro y respetuoso en lugar de una reacción agresiva.',
    highlightMeshes: ['left-hippocampus', 'right-hippocampus', 'midbrain', 'left-frontal'],
    hotspots: [
      { pos: [0.48, -0.18, 0.34], radius: 0.72 },
      { pos: [-0.48, -0.18, 0.34], radius: 0.64 },
      { pos: [0.10, -0.02, 1.38], radius: 0.64 },
    ],
    markers: [
      { code: 'E-02', label: 'Amígdala / Hipotálamo', pos: [0.54, -0.18, 0.36] },
      { code: 'R-02', label: 'Corteza Orbitofrontal', pos: [0.16, 0.02, 1.46] },
    ],
    fiberArc: {
      start: [0.48, -0.18, 0.34],
      mid: [0.42, -0.04, 0.90],
      end: [0.10, -0.02, 1.38],
    },
    cameraPos: [3.6, 0.65, 3.8],
  },
  {
    id: 'compasion',
    name: 'Compasión / Empatía',
    shortName: 'Compasión',
    category: 'Prosocial · Vínculo',
    code: 'E-03 / R-03',
    colorHex: '#2dd4bf',
    colorSecondaryHex: '#0ea5e9',
    rgb: [0.16, 0.86, 0.76],
    rgb2: [0.06, 0.62, 0.94],
    regionTitle: 'Ínsula Anterior + Corteza Cingulada Anterior + Neuronas Espejo',
    regionDetail:
      'La ínsula anterior procesa la resonancia interoceptiva del dolor ajeno mientras el circuito de cuidado (estriado ventral / ACC) impulsa la ayuda activa.',
    neurotransmitters: [
      {
        name: 'Oxitocina',
        tag: 'Apego y cuidado',
        role: 'Reduce la respuesta defensiva de la amígdala y fortalece el impulso de proteger y acompañar.',
      },
      {
        name: 'Dopamina prosocial',
        tag: 'Motivación de ayuda',
        role: 'Diferencia la compasión activa del simple contagio de angustia, generando calidez y propósito.',
      },
      {
        name: 'Endorfinas',
        tag: 'Alivio vincular',
        role: 'Amortiguan el malestar del dolor compartido y refuerzan la cercanía afectiva.',
      },
    ],
    secretionSteps: [
      'El sistema de neuronas espejo y la corteza temporal decodifican el tono de voz, postura y expresión facial del otro.',
      'La ínsula anterior traduce esas señales en una resonancia corporal interna ("siento contigo").',
      'El hipotálamo libera oxitocina y activa circuitos de recompensa social que impulsan conductas de cuidado.',
    ],
    bodyEffects:
      'Desaceleración suave del ritmo cardíaco (activación vagal), suavización del gesto facial, inclinación corporal abierta y descenso de marcadores de estrés defensivo.',
    mindEffects:
      'Disminuye el juicio rígido, mejora la escucha profunda, favorece la conducta altruista y protege contra el agotamiento cuando se diferencia del contagio emocional.',
    softSkillBridge: 'Empatía activa, liderazgo humano, escucha sin juicio y acompañamiento.',
    evolutionaryRole:
      'Garantizó la supervivencia humana al promover el cuidado mutuo, la crianza cooperativa y la cohesión frente a la vulnerabilidad.',
    balanceInfo: {
      healthy: 'Presencia cálida que comprende el dolor ajeno y actúa con claridad para ayudar.',
      excess: 'Fatiga por compasión o sobre-identificación emocional (absorber el sufrimiento ajeno sin autocuidado).',
      regulationTip: 'Anclar la propia respiración mientras se escucha: recordar "acompaño su emoción, no necesito hundirme en ella".',
    },
    functionalLearning:
      'Desde la psicología afectiva comprendimos que la empatía pura al dolor puede agotarnos, mientras la compasión activa redes de cuidado y afiliación: nos permite acompañar al otro con humanidad sin perder nuestro propio equilibrio.',
    highlightMeshes: ['left-frontal', 'left-temporal', 'right-frontal'],
    hotspots: [
      { pos: [0.64, 0.16, 0.56], radius: 0.74 },
      { pos: [0.92, 0.54, -0.18], radius: 0.64 },
      { pos: [-0.62, 0.16, 0.52], radius: 0.54 },
    ],
    markers: [
      { code: 'E-03', label: 'Ínsula Anterior', pos: [0.76, 0.16, 0.58] },
      { code: 'R-03', label: 'Neuronas Espejo', pos: [1.04, 0.58, -0.18] },
    ],
    fiberArc: {
      start: [0.64, 0.16, 0.56],
      mid: [0.96, 0.52, 0.22],
      end: [0.92, 0.54, -0.18],
    },
    cameraPos: [4.5, 1.2, 2.8],
  },
  {
    id: 'simpatia',
    name: 'Simpatía / Afinidad',
    shortName: 'Simpatía',
    category: 'Social · Conexión',
    code: 'E-04 / R-04',
    colorHex: '#34d399',
    colorSecondaryHex: '#84cc16',
    rgb: [0.20, 0.85, 0.58],
    rgb2: [0.54, 0.88, 0.16],
    regionTitle: 'Unión Temporoparietal (TPJ) + Surco Temporal Superior',
    regionDetail:
      'Red de cognición social (Teoría de la Mente), reconocimiento de claves gestuales y sincronización afectiva interpersonal.',
    neurotransmitters: [
      {
        name: 'Oxitocina',
        tag: 'Confianza social',
        role: 'Facilita la lectura de miradas amistosas y aumenta la sensación de seguridad con otras personas.',
      },
      {
        name: 'Dopamina social',
        tag: 'Agrado al interactuar',
        role: 'Hace que conversar, compartir humor o descubrir gustos comunes resulte naturalmente gratificante.',
      },
      {
        name: 'Serotonina',
        tag: 'Armonía grupal',
        role: 'Favorece la amabilidad, el trato cordial y la estabilidad en la convivencia.',
      },
    ],
    secretionSteps: [
      'El surco temporal superior detecta señales de calidez (sonrisa, contacto visual, coincidencia en intereses).',
      'La unión temporoparietal (TPJ) integra la intención positiva del otro ("hay sintonía mutua").',
      'Se liberan micro-dosis de oxitocina y dopamina que refuerzan la sincronía gestual y la confianza.',
    ],
    bodyEffects:
      'Efecto camaleón (imitación inconsciente de postura y ritmo al hablar), rostro relajado, tono de voz más melódico y menor alerta fisiológica.',
    mindEffects:
      'Aumenta la apertura al diálogo, reduce barreras defensivas, potencia la colaboración espontánea y genera efecto halo positivo (que conviene equilibrar con criterio objetivo).',
    softSkillBridge: 'Trabajo en equipo, rapport, comunicación cálida y construcción de redes.',
    evolutionaryRole:
      'Permite formar alianzas rápidas, identificar cooperadores confiables y lubricar la vida comunitaria.',
    balanceInfo: {
      healthy: 'Trato cercano, sentido del humor sano y facilidad para crear puentes con personas diversas.',
      excess: 'Complacencia excesiva por caer bien o sesgo de favoritismo hacia quienes nos resultan simpáticos.',
      regulationTip: 'Disfrutar la afinidad natural recordando mantener criterios justos y escuchar también a quienes tienen un estilo distinto al nuestro.',
    },
    functionalLearning:
      'Diferenciar simpatía (afinidad natural) de empatía (comprender al otro incluso cuando piensa distinto) nos vuelve más funcionales en la convivencia: construimos vínculos cálidos sin caer en favoritismos ni complacencia.',
    highlightMeshes: ['right-parietal', 'right-temporal', 'left-temporal'],
    hotspots: [
      { pos: [-1.10, 0.24, -0.68], radius: 0.78 },
      { pos: [-1.05, -0.18, 0.24], radius: 0.62 },
      { pos: [1.02, 0.20, -0.65], radius: 0.50 },
    ],
    markers: [
      { code: 'E-04', label: 'Unión Temporoparietal', pos: [-1.18, 0.28, -0.70] },
      { code: 'R-04', label: 'Surco Temporal Superior', pos: [-1.16, -0.18, 0.26] },
    ],
    fiberArc: {
      start: [-1.10, 0.24, -0.68],
      mid: [-1.18, 0.12, -0.22],
      end: [-1.05, -0.18, 0.24],
    },
    cameraPos: [-4.6, 1.0, -2.4],
  },
  {
    id: 'orgullo',
    name: 'Orgullo / Logro',
    shortName: 'Orgullo',
    category: 'Autoconsciente · Estatus',
    code: 'E-05 / R-05',
    colorHex: '#a78bfa',
    colorSecondaryHex: '#c084fc',
    rgb: [0.68, 0.50, 1.0],
    rgb2: [0.85, 0.38, 0.98],
    regionTitle: 'Corteza Prefrontal Medial (mPFC) + Corteza Prefrontal Dorsolateral',
    regionDetail:
      'Red de autorreferencia (mPFC), evaluación del mérito personal (dlPFC) y circuitos estriatales de reconocimiento y autoeficacia.',
    neurotransmitters: [
      {
        name: 'Serotonina',
        tag: 'Autoestima y valía',
        role: 'Estabiliza la sensación de competencia personal, dignidad y reconocimiento social merecido.',
      },
      {
        name: 'Dopamina',
        tag: 'Refuerzo del logro',
        role: 'Consolida el vínculo entre esfuerzo sostenido y meta alcanzada, impulsando nuevos retos.',
      },
      {
        name: 'Testosterona (modulación leve)',
        tag: 'Confianza y postura',
        role: 'En dosis equilibradas acompaña la postura erguida, la determinación y la iniciativa.',
      },
    ],
    secretionSteps: [
      'La corteza prefrontal medial compara el resultado obtenido con una meta personal o estándar de valor.',
      'Al atribuir el logro al propio esfuerzo (orgullo auténtico), se activa la vía prefrontal-estriatal.',
      'Se segregan serotonina y dopamina que consolidan la identidad competente y la postura expansiva.',
    ],
    bodyEffects:
      'Postura erguida (pecho abierto, cabeza en alto), mirada sostenida, respiración profunda y sensación física de firmeza y estabilidad.',
    mindEffects:
      'Refuerza la autoeficacia (Bandura) y la perseverancia ante metas difíciles; en su versión arrogante (hubris), puede reducir la autocrítica y la apertura al feedback.',
    softSkillBridge: 'Autoconfianza saludable, liderazgo con propósito y reconocimiento del mérito propio y ajeno.',
    evolutionaryRole:
      'Señala competencia y contribución valiosa al grupo, motivando la excelencia y el aprendizaje de habilidades complejas.',
    balanceInfo: {
      healthy: 'Orgullo auténtico ("lo logré con esfuerzo y dedicación"): inspira humildad, gratitud y superación.',
      excess: 'Orgullo arrogante o defensivo ("soy superior"): bloquea pedir ayuda, oculta errores y distancia vínculos.',
      regulationTip: 'Celebrar el logro nombrando tanto el esfuerzo propio como a las personas o aprendizajes que lo hicieron posible.',
    },
    functionalLearning:
      'Reconocer la diferencia entre el orgullo auténtico (valorar nuestro esfuerzo y crecimiento) y el orgullo hubrístico (creerse superior) fortalece una autoestima sana que acepta feedback y sigue aprendiendo.',
    highlightMeshes: ['left-frontal', 'right-frontal', 'left-parietal'],
    hotspots: [
      { pos: [0.18, 0.92, 1.38], radius: 0.78 },
      { pos: [-0.22, 0.90, 1.32], radius: 0.70 },
      { pos: [0.68, 0.98, 0.42], radius: 0.56 },
    ],
    markers: [
      { code: 'E-05', label: 'Prefrontal Medial (mPFC)', pos: [0.20, 0.96, 1.48] },
      { code: 'R-05', label: 'Red de Autoeficacia', pos: [0.74, 1.06, 0.44] },
    ],
    fiberArc: {
      start: [0.18, 0.92, 1.38],
      mid: [0.54, 1.24, 0.92],
      end: [0.68, 0.98, 0.42],
    },
    cameraPos: [3.0, 2.35, 4.0],
  },
  {
    id: 'miedo',
    name: 'Miedo / Alerta',
    shortName: 'Miedo',
    category: 'Supervivencia · Alarma',
    code: 'E-06 / R-06',
    colorHex: '#fb923c',
    colorSecondaryHex: '#facc15',
    rgb: [1.0, 0.56, 0.16],
    rgb2: [0.98, 0.78, 0.12],
    regionTitle: 'Amígdala Basolateral + Hipocampo + Tronco Encefálico (PAG)',
    regionDetail:
      'Circuito rápido tálamo → amígdala → sustancia gris periacueductal (respuesta de lucha, huida o congelamiento) contrastado por el hipocampo.',
    neurotransmitters: [
      {
        name: 'Adrenalina',
        tag: 'Alarma instantánea',
        role: 'Dispara el estado de alerta máxima: pupilas dilatadas, reflejos rápidos y pulso acelerado.',
      },
      {
        name: 'Cortisol',
        tag: 'Eje HPA de estrés',
        role: 'Moviliza reservas metabólicas y prioriza la supervivencia por encima de funciones no urgentes.',
      },
      {
        name: 'Glutamato',
        tag: 'Grabación de alerta',
        role: 'Acelera la transmisión excitatoria para fijar en el hipocampo el recuerdo del peligro.',
      },
    ],
    secretionSteps: [
      'Ante un estímulo incierto o amenazante, el tálamo envía una "vía rápida" directa a la amígdala (antes de la conciencia plena).',
      'La amígdala activa el tronco encefálico (congelamiento/huida) y el eje Hipotálamo-Hipófisis-Suprarrenal (HPA).',
      'Se liberan adrenalina y cortisol; luego el hipocampo y la corteza frontal evalúan si el peligro es real o falsa alarma.',
    ],
    bodyEffects:
      'Palpitaciones, sudoración fría en palmas, nudo en el estómago (se frena la digestión), pupilas dilatadas, respiración corta o parálisis momentánea.',
    mindEffects:
      'Hipervigilancia hacia posibles amenazas, anticipación catastrófica si se prolonga (ansiedad), y dificultad para acceder a la memoria de trabajo bajo pánico.',
    softSkillBridge: 'Gestión de la incertidumbre, valentía reflexiva y prevención prudente.',
    evolutionaryRole:
      'Es nuestro radar biológico de supervivencia: nos protege del daño físico y anticipa riesgos antes de que ocurran.',
    balanceInfo: {
      healthy: 'Prudencia inteligente, preparación cuidadosa y protección real frente a peligros concretos.',
      excess: 'Ansiedad crónica, evitación paralizante o percepción constante de amenaza donde hay seguridad.',
      regulationTip: 'Anclaje sensorial 5-4-3-2-1 + nombrar la emoción en voz alta ("etiquetado afectivo"): activa la corteza prefrontal ventrolateral y calma la amígdala.',
    },
    functionalLearning:
      'Entender las dos vías de LeDoux (alerta rápida subcortical y evaluación consciente cortical) nos ayuda a usar el miedo como información útil para cuidarnos, sin permitir que la ansiedad paralice nuestras decisiones.',
    highlightMeshes: ['left-hippocampus', 'right-hippocampus', 'midbrain', 'pons'],
    hotspots: [
      { pos: [-0.50, -0.18, 0.30], radius: 0.72 },
      { pos: [0.02, -0.42, -0.05], radius: 0.68 },
      { pos: [0.48, -0.18, 0.30], radius: 0.56 },
    ],
    markers: [
      { code: 'E-06', label: 'Amígdala e Hipocampo', pos: [-0.56, -0.18, 0.32] },
      { code: 'R-06', label: 'Tronco Encefálico (Alerta)', pos: [0.06, -0.52, -0.04] },
    ],
    fiberArc: {
      start: [-0.50, -0.18, 0.30],
      mid: [-0.26, -0.34, 0.14],
      end: [0.02, -0.42, -0.05],
    },
    cameraPos: [-3.7, 0.35, 3.8],
  },
  {
    id: 'tristeza',
    name: 'Tristeza / Reflexión',
    shortName: 'Tristeza',
    category: 'Introspectiva · Duelo',
    code: 'E-07 / R-07',
    colorHex: '#60a5fa',
    colorSecondaryHex: '#818cf8',
    rgb: [0.34, 0.64, 1.0],
    rgb2: [0.50, 0.44, 0.98],
    regionTitle: 'Corteza Cingulada Subgenual (Área 25) + Hipocampo + Ínsula',
    regionDetail:
      'Aumento de actividad en el cíngulo anterior subgenual e ínsula, con menor activación temporal en redes motoras y de recompensa.',
    neurotransmitters: [
      {
        name: 'Serotonina (↓ descenso)',
        tag: 'Repliegue interno',
        role: 'Disminuye temporalmente el impulso de exploración externa para favorecer la introspección.',
      },
      {
        name: 'Dopamina (↓ descenso)',
        tag: 'Ahorro de energía',
        role: 'Reduce la búsqueda de estímulos nuevos mientras se procesa una pérdida o cambio.',
      },
      {
        name: 'Prolactina y Oxitocina (al llorar)',
        tag: 'Descarga emocional',
        role: 'El llanto emocional favorece la autorregulación parasimpática y moviliza apoyo del entorno.',
      },
    ],
    secretionSteps: [
      'Ante una pérdida, despedida o decepción, el hipocampo evoca el vínculo o expectativa perdida.',
      'La corteza cingulada subgenual (Área 25) se intensifica mientras baja transitoriamente el tono dopaminérgico.',
      'El organismo frena su ritmo externo, invita al recogimiento y comunica necesidad de consuelo o apoyo.',
    ],
    bodyEffects:
      'Pesadez en el pecho, disminución de energía motora, voz más baja y pausada, posible lagrimeo y necesidad de descanso o abrigo.',
    mindEffects:
      'Favorece el pensamiento analítico pausado, la reevaluación de prioridades y el procesamiento del duelo; si se cronifica sin apoyo, puede derivar en rumiación.',
    softSkillBridge: 'Resiliencia, vulnerabilidad auténtica, autoconocimiento y petición de apoyo.',
    evolutionaryRole:
      'Conserva energía tras una pérdida, promueve la reintegración psicológica y envía una señal social potente que despierta empatía en la comunidad.',
    balanceInfo: {
      healthy: 'Permite asimilar pérdidas, valorar lo importante y pedir cercanía sin vergüenza.',
      excess: 'Aislamiento prolongado, autocrítica severa o pérdida persistente de sentido (requiere acompañamiento profesional).',
      regulationTip: 'Validar la tristeza sin forzar "positividad tóxica", compartirla con alguien de confianza y mantener pequeñas rutinas físicas suaves (luz natural, caminar).',
    },
    functionalLearning:
      'Aceptar la función adaptativa de la tristeza rompe el mito de que estar bien significa estar siempre alegres: darnos permiso de sentir, reflexionar y pedir apoyo cuando duele también es parte de ser funcionales.',
    highlightMeshes: ['left-hippocampus', 'right-hippocampus', 'left-lateral-ventricle', 'right-lateral-ventricle'],
    hotspots: [
      { pos: [0.12, 0.14, 0.88], radius: 0.72 },
      { pos: [0.46, -0.14, -0.10], radius: 0.68 },
      { pos: [-0.46, -0.14, -0.10], radius: 0.62 },
    ],
    markers: [
      { code: 'E-07', label: 'Cíngulo Subgenual (Área 25)', pos: [0.16, 0.16, 0.96] },
      { code: 'R-07', label: 'Hipocampo (Memoria Afectiva)', pos: [0.54, -0.14, -0.10] },
    ],
    fiberArc: {
      start: [0.12, 0.14, 0.88],
      mid: [0.36, 0.18, 0.36],
      end: [0.46, -0.14, -0.10],
    },
    cameraPos: [4.2, 0.8, 2.9],
  },
  {
    id: 'gratitud',
    name: 'Gratitud / Calma',
    shortName: 'Gratitud',
    category: 'Reguladora · Equilibrio',
    code: 'E-08 / R-08',
    colorHex: '#f472b6',
    colorSecondaryHex: '#fb7185',
    rgb: [0.96, 0.45, 0.72],
    rgb2: [0.98, 0.44, 0.52],
    regionTitle: 'Corteza Prefrontal Ventromedial (vmPFC) + Cíngulo Anterior',
    regionDetail:
      'Integración de valor emocional, reconocimiento de lo recibido y activación del freno parasimpático vagal sobre el estrés.',
    neurotransmitters: [
      {
        name: 'Serotonina',
        tag: 'Plenitud serena',
        role: 'Genera calma interior, satisfacción con el presente y regulación del sueño y el ánimo.',
      },
      {
        name: 'GABA',
        tag: 'Freno neuronal calmante',
        role: 'Principal neurotransmisor inhibidor: reduce el ruido mental y la hiperexcitabilidad ansiosa.',
      },
      {
        name: 'Oxitocina',
        tag: 'Reciprocidad afectiva',
        role: 'Profundiza el aprecio hacia quienes aportan valor a nuestra vida y fortalece el vínculo.',
      },
    ],
    secretionSteps: [
      'La corteza prefrontal ventromedial reconoce conscientemente un gesto de apoyo o un recurso valioso presente.',
      'Se fortalece la señal reguladora hacia el sistema límbico, reduciendo los niveles basales de cortisol.',
      'Aumentan serotonina, GABA y oxitocina, activando el nervio vago y restaurando el equilibrio fisiológico.',
    ],
    bodyEffects:
      'Pulso estable y pausado, descenso de tensión muscular en cuello y hombros, respiración diafragmática profunda y mejor calidad de descanso.',
    mindEffects:
      'Contrarresta el sesgo de negatividad del cerebro, mejora la perspectiva en momentos difíciles y promueve generosidad recíproca.',
    softSkillBridge: 'Regulación emocional, reconocimiento de equipo, resiliencia y bienestar sostenido.',
    evolutionaryRole:
      'Fideliza relaciones cooperativas a largo plazo y permite que el sistema nervioso salga del modo amenaza para reparar y consolidar aprendizajes.',
    balanceInfo: {
      healthy: 'Reconocimiento sincero que convive con el realismo (agradecer lo bueno sin negar lo que duele).',
      excess: 'Usar la gratitud forzada para invalidar problemas reales o evitar reclamar derechos justos.',
      regulationTip: 'Agradecer con especificidad ("gracias por escucharme ayer cuando dudaba") activa mucho más la vmPFC que un "gracias" automático.',
    },
    functionalLearning:
      'Practicar gratitud específica activa la corteza prefrontal ventromedial y regula el cortisol: agradecer de forma consciente a quienes nos guían y acompañan nos conecta con el presente y equilibra nuestra mente.',
    highlightMeshes: ['left-frontal', 'right-frontal', 'left-occipital'],
    hotspots: [
      { pos: [0.16, 0.32, 1.52], radius: 0.78 },
      { pos: [-0.18, 0.32, 1.48], radius: 0.72 },
      { pos: [0.06, 0.42, 0.62], radius: 0.58 },
    ],
    markers: [
      { code: 'E-08', label: 'Prefrontal vmPFC', pos: [0.22, 0.36, 1.58] },
      { code: 'R-08', label: 'Cíngulo Anterior (Calma)', pos: [0.10, 0.48, 0.66] },
    ],
    fiberArc: {
      start: [0.16, 0.32, 1.52],
      mid: [0.18, 0.56, 1.08],
      end: [0.06, 0.42, 0.62],
    },
    cameraPos: [3.2, 0.95, 4.3],
  },
];

export const EMOTIONS_BY_ID = Object.fromEntries(EMOTIONS.map((e) => [e.id, e]));

// Juego General de Situaciones Cotidianas (10 escenarios universales que exploran emociones reales)
export const GAME_SCENARIOS = [
  {
    id: 's1',
    context: 'Injusticia cotidiana',
    scenario:
      'Llevas días haciendo fila para un trámite importante y, justo cuando llega tu turno, alguien se cuela delante de ti ignorando tu reclamo.',
    prompt: '¿Qué emoción se enciende primero con más fuerza en ti?',
    options: [
      {
        label: 'Siento un golpe de calor, tensión en la mandíbula y el impulso inmediato de encarar la injusticia.',
        emotionId: 'rabia',
        insight: 'Tu amígdala detectó una violación de límites y disparó adrenalina en segundos para defender lo justo.',
      },
      {
        label: 'Me incomoda, pero respiro lento, evalúo si vale la pena escalar el conflicto y pongo un límite sereno.',
        emotionId: 'gratitud',
        insight: 'Tu corteza prefrontal ventromedial aplicó freno parasimpático (GABA/serotonina) antes de actuar por impulso.',
      },
      {
        label: 'Pienso que quizá esa persona viene angustiada por una urgencia real y trato de entender qué le pasa.',
        emotionId: 'compasion',
        insight: 'Tu ínsula anterior y neuronas espejo priorizaron comprender el posible estado interno del otro.',
      },
    ],
  },
  {
    id: 's2',
    context: 'Meta alcanzada',
    scenario:
      'Después de meses de estudio y varios tropiezos, recibes la confirmación oficial de que lograste ese objetivo que tanto te costó.',
    prompt: '¿Qué sensación corporal y mental predomina al leer la noticia?',
    options: [
      {
        label: 'Una explosión de energía luminosa, sonrisa espontánea y ganas inmediatas de saltar y celebrar.',
        emotionId: 'alegria',
        insight: 'Tu núcleo accumbens liberó una ola de dopamina y endorfinas celebrando la recompensa alcanzada.',
      },
      {
        label: 'Me yergo con firmeza interior: reconozco cada hora de disciplina que puse para demostrarme de lo que soy capaz.',
        emotionId: 'orgullo',
        insight: 'Tu corteza prefrontal medial (mPFC) consolidó serotonina y autoeficacia por el mérito de tu esfuerzo.',
      },
      {
        label: 'Me invade una calma cálida pensando en las personas que me sostuvieron cuando quise rendirme.',
        emotionId: 'gratitud',
        insight: 'Tu corteza ventromedial integró el logro con el vínculo afectivo, segregando serotonina y oxitocina.',
      },
    ],
  },
  {
    id: 's3',
    context: 'Vulnerabilidad ajena',
    scenario:
      'En una cafetería ves a un conocido intentar contener las lágrimas mientras mira su teléfono, claramente superado por una mala noticia.',
    prompt: '¿Cuál es tu reacción emocional más natural?',
    options: [
      {
        label: 'Siento una punzada cálida en el pecho y me acerco despacio a ofrecerle compañía sin presionarlo a hablar.',
        emotionId: 'compasion',
        insight: 'Tu ínsula anterior resonó con su dolor y la oxitocina activó el circuito de cuidado y acompañamiento.',
      },
      {
        label: 'Me contagio de su melancolía y me quedo pensativo recordando momentos duros que también he vivido.',
        emotionId: 'tristeza',
        insight: 'El hipocampo y el cíngulo subgenual (Área 25) conectaron su pérdida con tu propia memoria afectiva.',
      },
      {
        label: 'Me acerco con una sonrisa suave y trato de sacarle una pequeña chispa de alivio con algo amable y cercano.',
        emotionId: 'simpatia',
        insight: 'Tu unión temporoparietal y circuito de afinidad buscaron aliviar la tensión desde la calidez social.',
      },
    ],
  },
  {
    id: 's4',
    context: 'Encuentro inesperado',
    scenario:
      'Llegas a una reunión donde no conoces a nadie y alguien inicia una charla espontánea contigo con gran humor y coincidencias increíbles.',
    prompt: '¿Qué se despierta en tu cerebro durante esa conversación?',
    options: [
      {
        label: 'Una conexión inmediata y ligera: siento confianza, nos reímos y sin darme cuenta imitamos gestos parecidos.',
        emotionId: 'simpatia',
        insight: 'El surco temporal superior y la TPJ sincronizaron señales sociales liberando oxitocina y dopamina social.',
      },
      {
        label: 'Un entusiasmo vibrante que me hace sentir despierto, creativo y con ganas de conocer a más personas.',
        emotionId: 'alegria',
        insight: 'La vía dopaminérgica mesolímbica amplificó tu apertura mental y vitalidad.',
      },
      {
        label: 'Al inicio siento cierta cautela interna evaluando si puedo relajarme y confiar en un entorno nuevo.',
        emotionId: 'miedo',
        insight: 'Tu amígdala mantuvo un escaneo preventivo de seguridad mientras el hipocampo evaluaba el nuevo contexto.',
      },
    ],
  },
  {
    id: 's5',
    context: 'Sobresalto repentino',
    scenario:
      'Caminas de noche por una calle muy silenciosa y de pronto escuchas pasos rápidos y un ruido metálico fuerte justo detrás de ti.',
    prompt: '¿Qué ocurre en tu organismo en esa fracción de segundo?',
    options: [
      {
        label: 'El corazón se dispara, mi cuerpo se tensa al instante y giro alerta midiendo rutas de escape.',
        emotionId: 'miedo',
        insight: 'La vía rápida tálamo-amígdala liberó adrenalina y activó tu tronco encefálico antes de pensarlo racionalmente.',
      },
      {
        label: 'Me pongo inmediatamente a la defensiva, con un impulso intenso de plantar cara si alguien intenta intimidarme.',
        emotionId: 'rabia',
        insight: 'La descarga de adrenalina y noradrenalina inclinó la respuesta simpática hacia la defensa activa.',
      },
      {
        label: 'Al confirmar un segundo después que solo era un gato tirando una lata, exhalo profundo y me río del susto.',
        emotionId: 'alegria',
        insight: 'Tu corteza frontal desactivó la alarma y las endorfinas liberaron la tensión acumulada mediante la risa.',
      },
    ],
  },
  {
    id: 's6',
    context: 'Cierre de una etapa',
    scenario:
      'Es el último día en un lugar donde compartiste años importantes; al recoger tus cosas sientes el silencio del espacio vacío.',
    prompt: '¿Qué emoción acompaña ese cierre?',
    options: [
      {
        label: 'Un nudo suave en el pecho y lentitud interior: necesito un momento en silencio para asimilar la despedida.',
        emotionId: 'tristeza',
        insight: 'El cíngulo subgenual y el hipocampo desaceleran el ritmo para procesar el duelo y honrar el vínculo.',
      },
      {
        label: 'Una sensación serena de plenitud al repasar todo lo que aprendí y las personas valiosas que conocí allí.',
        emotionId: 'gratitud',
        insight: 'Tu corteza prefrontal ventromedial transformó el cierre en reconocimiento, elevando serotonina y calma.',
      },
      {
        label: 'Mirar atrás y reconocer cuánto crecí desde el primer día hasta hoy me llena de firmeza personal.',
        emotionId: 'orgullo',
        insight: 'La corteza prefrontal medial integró tu evolución personal consolidando autoestima y valía.',
      },
    ],
  },
  {
    id: 's7',
    context: 'Reconocimiento público',
    scenario:
      'En un evento importante alguien menciona tu trabajo como ejemplo de dedicación y toda la sala aplaude sinceramente.',
    prompt: '¿Qué emoción se ilumina con más claridad en ese instante?',
    options: [
      {
        label: 'Siento el pecho expandido y una profunda satisfacción por ver validado mi esfuerzo constante.',
        emotionId: 'orgullo',
        insight: 'Serotonina y dopamina reforzaron tu circuito de autoeficacia en la corteza prefrontal medial.',
      },
      {
        label: 'Me emociona pensar en quienes confiaron en mí y quiero devolver ese reconocimiento agradeciéndoles.',
        emotionId: 'gratitud',
        insight: 'La oxitocina y serotonina activaron la reciprocidad afectiva y la humildad conectada.',
      },
      {
        label: 'Siento un cosquilleo de nervios por ser el centro de todas las miradas de repente.',
        emotionId: 'miedo',
        insight: 'La exposición social intensa puede activar la amígdala (alerta evaluativa) incluso ante aplausos.',
      },
    ],
  },
  {
    id: 's8',
    context: 'Crítica dura en grupo',
    scenario:
      'Alguien desestima una idea que propusiste con sarcasmo frente a varias personas, provocando algunas risas incómodas.',
    prompt: '¿Qué respuesta emocional predomina por dentro?',
    options: [
      {
        label: 'Siento una chispa ardiente de indignación: me hierve la sangre ante la falta de respeto.',
        emotionId: 'rabia',
        insight: 'Adrenalina y noradrenalina encendieron tu circuito defensivo frente a la agresión verbal.',
      },
      {
        label: 'Siento un bajón repentino de ánimo y ganas de encogerme o retirarme de la conversación.',
        emotionId: 'tristeza',
        insight: 'El dolor social comparte rutas con el cíngulo anterior y la ínsula, provocando repliegue protector.',
      },
      {
        label: 'Me inquieta qué estarán pensando los demás de mí y me pongo hiperalerta para evitar otro comentario.',
        emotionId: 'miedo',
        insight: 'La amígdala activó cortisol y vigilancia social ante el riesgo percibido de rechazo grupal.',
      },
    ],
  },
  {
    id: 's9',
    context: 'Gesto inesperado de bondad',
    scenario:
      'En un día caótico en que todo parecía salir mal, alguien recuerda un pequeño detalle que te gusta y te ayuda sin pedir nada a cambio.',
    prompt: '¿Qué emoción transforma tu estado de ánimo?',
    options: [
      {
        label: 'Una calma profunda que baja mis hombros al instante: siento alivio y ganas sinceras de retribuirlo.',
        emotionId: 'gratitud',
        insight: 'La vmPFC redujo el cortisol acumulado y liberó serotonina, GABA y oxitocina.',
      },
      {
        label: 'Me brota una sonrisa enorme y una chispa de buen humor que le da la vuelta al resto del día.',
        emotionId: 'alegria',
        insight: 'Tu núcleo accumbens disparó dopamina y endorfinas, cambiando tu química cerebral en minutos.',
      },
      {
        label: 'Siento una cercanía entrañable hacia esa persona y una admiración cálida por su forma de ser.',
        emotionId: 'simpatia',
        insight: 'Tu red de afinidad social (TPJ) y oxitocina fortalecieron el lazo de confianza interpersonal.',
      },
    ],
  },
  {
    id: 's10',
    context: 'Alguien pide perdón con honestidad',
    scenario:
      'Una persona que te falló hace tiempo se acerca vulnerable, reconoce su error sin excusas y te pide disculpas de corazón.',
    prompt: '¿Qué circuito emocional sientes que se activa en ti?',
    options: [
      {
        label: 'Percibo su sinceridad y su propio dolor; la dureza se disuelve y nace el deseo de comprender y sanar.',
        emotionId: 'compasion',
        insight: 'La oxitocina calmó la reactividad de la amígdala mientras la ínsula anterior habilitó la compasión.',
      },
      {
        label: 'Siento una liberación serena y paz interior al soltar un peso que cargaba desde hace tiempo.',
        emotionId: 'gratitud',
        insight: 'El sistema parasimpático (GABA y serotonina) disolvió la tensión crónica del resentimiento.',
      },
      {
        label: 'Aunque valoro el gesto, noto todavía una resistencia interna protegiendo mi dignidad antes de volver a confiar.',
        emotionId: 'orgullo',
        insight: 'Tu corteza prefrontal medial evaluó límites de autoprotección y dignidad personal antes de abrir la puerta.',
      },
    ],
  },
];

// Agrupa los neurotransmisores más activados durante una partida
export function computeNeurochemicalSummary(answers) {
  const counts = {};
  answers.forEach((ans) => {
    const emo = EMOTIONS_BY_ID[ans.emotionId];
    if (!emo) return;
    emo.neurotransmitters.forEach((nt) => {
      // Normalizar nombres clave
      let key = nt.name;
      if (key.includes('Dopamina')) key = 'Dopamina';
      else if (key.includes('Serotonina')) key = 'Serotonina';
      else if (key.includes('Oxitocina')) key = 'Oxitocina';
      else if (key.includes('Adrenalina')) key = 'Adrenalina';
      else if (key.includes('Cortisol')) key = 'Cortisol';
      else if (key.includes('GABA')) key = 'GABA';
      else if (key.includes('Endorfinas')) key = 'Endorfinas';
      else if (key.includes('Noradrenalina')) key = 'Noradrenalina';
      counts[key] = (counts[key] || 0) + 1;
    });
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));
}
