// /codigo-penal/datos/sugerencias.js
// Base estática de sugerencias de investigación penal (sin IA, sin backend)
window.CP_SUGERENCIAS = {
  "225": {
    titulo: "Incumplimiento del deber legal alimentario",
    urlOficial: "/codigo-penal/index.html#articulo=225",
    incisos: {
      "1": {
        titulo: "Inc. 1° – Incumplimiento con empeoramiento de condiciones básicas",
        elementos: [
          "Existencia del deber legal alimentario (filiación, matrimonio, tutela, guarda o resolución)",
          "Conducta omisiva: falta de pago o de provisión directa de alimentos",
          "Resultado típico: empeoramiento de las condiciones básicas de vida del titular (o producción de no haber cumplido otro)",
          "Capacidad real de acción del obligado (poder económico/físico para cumplir)",
          "Dolo: conocimiento del deber legal y de la situación de necesidad del titular"
        ],
        diligencias: [
          "Partida de nacimiento del titular (acredita filiación)",
          "Informe de asistente social sobre condiciones de vida, vivienda y alimentación",
          "Informe de ingresos, propiedades y estilo de vida del obligado",
          "Testimonial de la persona cuidadora sobre la falta de prestación",
          "Informe escolar / médico sobre deterioro de salud o educación"
        ]
      },
      "2": {
        titulo: "Inc. 2° – Incumplimiento de deber en convenio o resolución judicial",
        elementos: [
          "Existencia de convenio judicialmente aprobado o resolución judicial firme que fije alimentos",
          "Incumplimiento de la cuota o prestación ordenada",
          "Capacidad de pago del obligado",
          "Conocimiento del obligado (notificación personal del título)"
        ],
        diligencias: [
          "Copia autenticada del convenio o resolución judicial",
          "Certificación de la Secretaría del Juzgado sobre cuotas impagas",
          "Informe del REDAM (Registro de Deudores Alimentarios Morosos)",
          "Extractos bancarios o constancia de falta de depósito",
          "Informe de ingresos y bienes del obligado",
          "Constancia de notificación personal de la resolución al obligado"
        ]
      }
    }
  },

  "229": {
    titulo: "Violencia familiar",
    urlOficial: "/codigo-penal/index.html#articulo=229",
    elementos: [
      "Relación de parentesco, matrimonio, convivencia o dependencia entre víctima y agresor",
      "Conducta de violencia física, psíquica o sexual",
      "Ánimo de dominación o sometimiento (según doctrina/jurisprudencia)",
      "Resultado lesivo o afectación a la integridad de la víctima"
    ],
    diligencias: [
      "Acta de denuncia y declaración de la víctima",
      "Certificado médico forense / lesiones",
      "Informe psicológico o psiquiátrico de la víctima",
      "Cuestionario de riesgo (Pestaña 3)",
      "Denuncias previas o medidas cautelares anteriores",
      "Testimonial de testigos y/o familiares"
    ]
  },

  "173": {
    titulo: "Hurto",
    urlOficial: "/codigo-penal/index.html#articulo=173",
    elementos: [
      "Sustracción de una cosa mueble ajena",
      "Ánimo de apropiación (animus lucrandi)",
      "Inexistencia de fuerza o violencia en las personas o cosas (para distinguir de robo)"
    ],
    diligencias: [
      "Denuncia y declaración de la víctima con detalle de bienes",
      "Acta de inspección ocular del lugar",
      "Imágenes de cámaras de seguridad / testigos",
      "Facturas o documentos de propiedad de los bienes sustraídos",
      "Informe pericial de valoración de los bienes"
    ]
  },

  "187": {
    titulo: "Estafa",
    urlOficial: "/codigo-penal/index.html#articulo=187",
    elementos: [
      "Conducta engañosa (ardid, maniobra o fraude)",
      "Error en la víctima provocado por el engaño",
      "Disposición patrimonial de la víctima perjudicial para su patrimonio",
      "Perjuicio patrimonial y ánimo de lucro del autor"
    ],
    diligencias: [
      "Denuncia y declaración de la víctima",
      "Documentos, contratos, comprobantes de transferencias o mensajes",
      "Informe bancario o financiero de movimientos",
      "Informe de cámaras o rastreo de comunicaciones",
      "Identificación de testigos que presenciaron el engaño"
    ]
  },

  "112": {
    titulo: "Lesión",
    urlOficial: "/codigo-penal/index.html#articulo=112",
    elementos: [
      "Acción u omisión que cause daño a la salud o integridad corporal",
      "Dolo o culpa (según el inciso)",
      "Nexo causal entre la conducta y la lesión",
      "Grado de afectación o tiempo de curación (si corresponde)"
    ],
    diligencias: [
      "Certificado médico forense",
      "Declaración de la víctima y testigos",
      "Informe de atención médica o historia clínica",
      "Inspección ocular del lugar"
    ]
  },

  "120": {
    titulo: "Amenaza",
    urlOficial: "/codigo-penal/index.html#articulo=120",
    elementos: [
      "Anuncio de un mal a la víctima o a terceros",
      "Idoneidad y seriedad de la amenaza",
      "Intención de causar temor o intimidación",
      "Conocimiento de la víctima sobre la amenaza"
    ],
    diligencias: [
      "Declaración de la víctima",
      "Capturas de mensajes, audios o testigos de la amenaza",
      "Denuncias previas o historial de conflicto",
      "Informe psicológico si afectó la tranquilidad de la víctima"
    ]
  },

  "107": {
    titulo: "Homicidio culposo",
    urlOficial: "/codigo-penal/index.html#articulo=107",
    elementos: [
      "Acción u omisión negligente, imprudente o imperita",
      "Producción del resultado muerte",
      "Nexo causal entre la conducta culposa y la muerte",
      "Previsibilidad del resultado (deber objetivo de cuidado)"
    ],
    diligencias: [
      "Acta de intervención policial / inspección del lugar",
      "Informe de pericia accidentológica (en casos de tránsito)",
      "Protocolo de autopsia",
      "Declaración de testigos presenciales",
      "Informe de antecedentes de tránsito o licencia del imputado"
    ]
  },

  "135": {
    titulo: "Abuso sexual en niños",
    urlOficial: "/codigo-penal/index.html#articulo=135",
    elementos: [
      "Menor de 14 años (o edad según tipo)",
      "Conducta sexualizada del autor",
      "Ánimo de satisfacción sexual",
      "Ausencia de consentimiento válido por minoría de edad"
    ],
    diligencias: [
      "Denuncia y declaración de la madre/padre/tutor",
      "Cámara Gessell (prueba anticipada)",
      "Informe psicológico y médico forense",
      "Informe de la CODENI o Defensoría de la Niñez",
      "Inspección ocular y pericias si corresponde"
    ]
  },

  "168": {
    titulo: "Robo",
    urlOficial: "/codigo-penal/index.html#articulo=168",
    elementos: [
      "Sustracción de cosa mueble ajena",
      "Empleo de fuerza o violencia en las personas o cosas",
      "Ánimo de apropiación"
    ],
    diligencias: [
      "Declaración de la víctima y testigos",
      "Certificado médico si hubo violencia física",
      "Inspección ocular y acta de secuestro de evidencias",
      "Imágenes de cámaras de seguridad",
      "Informe de valoración de bienes"
    ]
  }
};
