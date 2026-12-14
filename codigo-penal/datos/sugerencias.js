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
  "105": {
    "titulo": "Homicidio doloso",
    "urlOficial": "/codigo-penal/index.html#articulo=105",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Homicidio doloso simple",
        "elementos": [
          "Acción de matar a otro",
          "Resultado muerte de la víctima",
          "Nexo causal entre la conducta y la muerte",
          "Dolo (conocimiento y voluntad de matar)"
        ],
        "diligencias": [
          "Protocolo de autopsia / informe médico forense",
          "Inspección ocular del lugar del hecho",
          "Declaración de testigos presenciales",
          "Informe de balística (si corresponde)",
          "Antecedentes de conflicto entre víctima e imputado"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Homicidio doloso agravado",
        "elementos": [
          "Todos los elementos del inciso 1°",
          "Concurrencia de alguna de las circunstancias agravantes del numeral 1 al 8 (parentesco, peligro común, alevosía, ánimo de lucro, etc.)"
        ],
        "diligencias": [
          "Partida de nacimiento o matrimonio (para acreditar parentesco)",
          "Informe pericial sobre el grado de indefensión de la víctima",
          "Documentación que acredite el ánimo de lucro (transferencias, deudas, etc.)",
          "Testimonial sobre el modus operandi (alevosía, ensañamiento)"
        ]
      },
      "3": {
        "titulo": "Inc. 3° – Homicidio atenuado",
        "elementos": [
          "Todos los elementos del inciso 1°",
          "Circunstancias atenuantes: excitación emotiva, compasión, desesperación, o madre que mata a su hijo durante o inmediatamente después del parto"
        ],
        "diligencias": [
          "Informe psicológico o psiquiátrico del imputado",
          "Historia clínica del parto (en el caso de la madre)",
          "Testimonial sobre el estado emocional del autor al momento del hecho"
        ]
      }
    }
  },

  "106": {
    "titulo": "Homicidio motivado por súplica de la víctima",
    "urlOficial": "/codigo-penal/index.html#articulo=106",
    "elementos": [
      "Acción de matar a otro",
      "Víctima gravemente enferma o herida",
      "Súplicas serias, reiteradas e insistentes de la víctima",
      "Nexo causal y dolo"
    ],
    "diligencias": [
      "Historia clínica de la víctima (gravedad de la enfermedad o herida)",
      "Testimonial de familiares o personal médico sobre las súplicas de la víctima",
      "Informe médico forense sobre el estado de la víctima"
    ]
  },

  "107": {
    "titulo": "Homicidio culposo",
    "urlOficial": "/codigo-penal/index.html#articulo=107",
    "elementos": [
      "Acción u omisión negligente, imprudente o imperita",
      "Resultado muerte de la víctima",
      "Nexo causal entre la conducta culposa y la muerte",
      "Previsibilidad del resultado (deber objetivo de cuidado)"
    ],
    "diligencias": [
      "Acta de intervención policial / inspección del lugar",
      "Pericia accidentológica (en casos de tránsito)",
      "Protocolo de autopsia",
      "Declaración de testigos presenciales",
      "Informe de antecedentes de tránsito o licencia del imputado"
    ]
  },

  "108": {
    "titulo": "Suicidio (incitación o ayuda)",
    "urlOficial": "/codigo-penal/index.html#articulo=108",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Incitación o ayuda al suicidio",
        "elementos": [
          "Conducta de incitar a otro a cometer suicidio o de ayudarlo",
          "Resultado de suicidio o tentativa",
          "Dolo"
        ],
        "diligencias": [
          "Mensajes, cartas o comunicaciones que acrediten la incitación o ayuda",
          "Testimonial de testigos que hayan presenciado la conducta",
          "Informe psicológico o psiquiátrico de la víctima y del imputado"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Omisión de impedir el suicidio",
        "elementos": [
          "Conocimiento de la intención suicida de la víctima",
          "Posibilidad de impedir el suicidio sin riesgo para la propia vida",
          "Omisión de actuar",
          "Dolo"
        ],
        "diligencias": [
          "Testimonial sobre el conocimiento previo del imputado",
          "Informe médico sobre la posibilidad de intervención",
          "Análisis de las circunstancias del lugar y tiempo"
        ]
      }
    }
  },

  "109": {
    "titulo": "Muerte indirecta por estado de necesidad en el parto",
    "urlOficial": "/codigo-penal/index.html#articulo=109",
    "elementos": [
      "Conducta de causar indirectamente la muerte del feto mediante actos propios del parto",
      "Estado de necesidad: peligro serio para la vida o salud de la madre",
      "Inevitabilidad del resultado según el arte médico",
      "Eximente de responsabilidad penal"
    ],
    "diligencias": [
      "Historia clínica del parto y del embarazo",
      "Informe de peritos médicos sobre la necesidad e inevitabilidad del procedimiento",
      "Testimonial del personal médico interviniente"
    ]
  },

  "110": {
    "titulo": "Maltrato físico",
    "urlOficial": "/codigo-penal/index.html#articulo=110",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Maltrato físico básico",
        "elementos": [
          "Acción de maltratar físicamente a otro",
          "Resultado de daño físico (no constitutivo de lesión grave)"
        ],
        "diligencias": [
          "Certificado médico forense",
          "Declaración de la víctima",
          "Testimonial de testigos",
          "Informe de asistencia social si corresponde"
        ]
      }
    }
  },

  "111": {
    "titulo": "Lesión",
    "urlOficial": "/codigo-penal/index.html#articulo=111",
    "elementos": [
      "Acción u omisión que daña la salud de otro",
      "Resultado de lesión",
      "Nexo causal",
      "Dolo"
    ],
    "diligencias": [
      "Certificado médico forense (determinación del tiempo de curación)",
      "Declaración de la víctima y testigos",
      "Informe de atención médica o historia clínica",
      "Inspección ocular del lugar"
    ]
  },

  "112": {
    "titulo": "Lesión grave",
    "urlOficial": "/codigo-penal/index.html#articulo=112",
    "elementos": [
      "Acción u omisión que daña la salud de otro",
      "Resultado de lesión grave (enfermedad grave, debilitamiento permanente, pérdida de miembro u órgano, etc.)",
      "Nexo causal",
      "Dolo"
    ],
    "diligencias": [
      "Certificado médico forense detallado",
      "Informe de peritos médicos sobre la gravedad y secuelas",
      "Historia clínica completa",
      "Declaración de la víctima y testigos"
    ]
  },

  "113": {
    "titulo": "Lesión culposa",
    "urlOficial": "/codigo-penal/index.html#articulo=113",
    "elementos": [
      "Acción u omisión negligente, imprudente o imperita",
      "Resultado de lesión",
      "Nexo causal",
      "Previsibilidad del resultado"
    ],
    "diligencias": [
      "Certificado médico forense",
      "Pericia accidentológica (si es de tránsito)",
      "Declaración de testigos",
      "Inspección ocular del lugar"
    ]
  },

  "114": {
    "titulo": "Consentimiento",
    "urlOficial": "/codigo-penal/index.html#articulo=114",
    "elementos": [
      "Consentimiento válido de la víctima para la lesión",
      "Capacidad de la víctima para consentir",
      "Ausencia de dolo o culpa del autor (eximente o atenuante)"
    ],
    "diligencias": [
      "Documento de consentimiento informado (si existe)",
      "Testimonial sobre la forma en que se otorgó el consentimiento",
      "Informe psicológico de la víctima"
    ]
  },

  "115": {
    "titulo": "Riña tumultuaria",
    "urlOficial": "/codigo-penal/index.html#articulo=115",
    "elementos": [
      "Participación en una riña tumultuaria",
      "Resultado de lesión o muerte de alguna persona",
      "Imposibilidad de determinar la conducta individual de cada partícipe"
    ],
    "diligencias": [
      "Informe policial sobre la riña",
      "Declaración de testigos y partícipes",
      "Certificados médicos de las lesiones",
      "Inspección ocular del lugar"
    ]
  },

  "116": {
    "titulo": "Exposición a peligro de muerte o de lesión grave",
    "urlOficial": "/codigo-penal/index.html#articulo=116",
    "elementos": [
      "Conducta de exponer a otro a peligro de muerte o lesión grave",
      "Peligro concreto",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe pericial sobre el grado de peligro",
      "Testimonial de testigos",
      "Inspección ocular del lugar",
      "Informe médico si hubo lesiones"
    ]
  },

  "117": {
    "titulo": "Abandono de persona",
    "urlOficial": "/codigo-penal/index.html#articulo=117",
    "elementos": [
      "Conducta de abandonar a una persona",
      "Persona incapaz de valerse por sí misma",
      "Peligro para la vida o salud del abandonado",
      "Dolo"
    ],
    "diligencias": [
      "Informe de asistencia social sobre la situación de la víctima",
      "Testimonial de testigos",
      "Certificado médico de la víctima",
      "Informe policial sobre las circunstancias del abandono"
    ]
  },

  "118": {
    "titulo": "Omisión de auxilio",
    "urlOficial": "/codigo-penal/index.html#articulo=118",
    "elementos": [
      "Conocimiento de una situación de peligro para otro",
      "Posibilidad de auxiliar sin riesgo personal",
      "Omisión de prestar auxilio",
      "Dolo"
    ],
    "diligencias": [
      "Testimonial de testigos sobre la presencia del imputado en el lugar",
      "Informe médico sobre la necesidad de auxilio",
      "Análisis de las circunstancias que permitían el auxilio"
    ]
  },

  "119": {
    "titulo": "Coacción",
    "urlOficial": "/codigo-penal/index.html#articulo=119",
    "elementos": [
      "Conducta de coaccionar a otro",
      "Amenaza de un mal grave o violencia",
      "Ánimo de obligar a hacer, dejar de hacer o tolerar algo",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Mensajes, audios o testigos de la coacción",
      "Informe psicológico si afectó la libertad de decisión"
    ]
  },

  "120": {
    "titulo": "Amenaza",
    "urlOficial": "/codigo-penal/index.html#articulo=120",
    "elementos": [
      "Anuncio de un mal a la víctima o a terceros",
      "Idoneidad y seriedad de la amenaza",
      "Intención de causar temor o intimidación",
      "Conocimiento de la víctima sobre la amenaza"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Capturas de mensajes, audios o testigos de la amenaza",
      "Denuncias previas o historial de conflicto",
      "Informe psicológico si afectó la tranquilidad de la víctima"
    ]
  }
  "121": {
    "titulo": "Coacción grave",
    "urlOficial": "/codigo-penal/index.html#articulo=121",
    "elementos": [
      "Conducta de coaccionar a otro (constreñir gravemente a hacer, no hacer o tolerar algo)",
      "Empleo de amenaza con peligro para la vida o la integridad física, o abuso considerable de una función pública",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Testimonial de testigos",
      "Mensajes, audios o documentos que acrediten la amenaza o el abuso de función pública",
      "Informe psicológico si afectó la libertad de decisión"
    ]
  },

  "122": {
    "titulo": "Amenaza",
    "urlOficial": "/codigo-penal/index.html#articulo=122",
    "elementos": [
      "Anuncio de un mal a la víctima o a terceros",
      "Idoneidad y seriedad de la amenaza",
      "Intención de causar temor o intimidación",
      "Conocimiento de la víctima sobre la amenaza"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Capturas de mensajes, audios o testigos de la amenaza",
      "Denuncias previas o historial de conflicto",
      "Informe psicológico si afectó la tranquilidad de la víctima"
    ]
  },

  "123": {
    "titulo": "Tratamiento médico sin consentimiento",
    "urlOficial": "/codigo-penal/index.html#articulo=123",
    "elementos": [
      "Realización de un tratamiento médico sin consentimiento del paciente",
      "Ausencia de autorización legal o judicial que lo justifique",
      "Dolo o culpa del profesional"
    ],
    "diligencias": [
      "Historia clínica y consentimiento informado (o su ausencia)",
      "Testimonial del paciente y del personal médico",
      "Informe pericial sobre la necesidad y consecuencias del tratamiento"
    ]
  },

  "124": {
    "titulo": "Privación de libertad",
    "urlOficial": "/codigo-penal/index.html#articulo=124",
    "elementos": [
      "Conducta de privar a otro de su libertad ambulatoria",
      "Ausencia de causa de justificación (detención legal, estado de necesidad, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Testimonial de testigos",
      "Informe policial o de seguridad sobre la detención",
      "Análisis de la legalidad de la privación de libertad"
    ]
  },

  "125": {
    "titulo": "Extrañamiento de personas",
    "urlOficial": "/codigo-penal/index.html#articulo=125",
    "elementos": [
      "Conducta de expulsar del país a una persona",
      "Ausencia de autorización legal",
      "Dolo"
    ],
    "diligencias": [
      "Documentación migratoria y de identidad",
      "Testimonial de la víctima y de testigos",
      "Informe de la Dirección General de Migraciones"
    ]
  },

  "126": {
    "titulo": "Secuestro",
    "urlOficial": "/codigo-penal/index.html#articulo=126",
    "elementos": [
      "Privación de libertad de una persona",
      "Conducta de secuestro (apoderarse o retener a la víctima)",
      "Dolo",
      "Ánimo de obtener rescate, ventaja indebida o causar angustia (según inciso)"
    ],
    "diligencias": [
      "Denuncia y declaración de familiares o testigos",
      "Informe policial sobre las circunstancias del secuestro",
      "Análisis de comunicaciones (llamadas, mensajes) para identificar a los autores",
      "Informe psicológico de la víctima (si es liberada)",
      "Pericia de ADN o rastros en el lugar de retención"
    ]
  },

  "127": {
    "titulo": "Toma de rehenes",
    "urlOficial": "/codigo-penal/index.html#articulo=127",
    "elementos": [
      "Conducta de tomar a una o más personas como rehenes",
      "Amenaza de matar o causar lesiones graves a los rehenes",
      "Dolo",
      "Finalidad de obligar a un tercero (Estado, organización, persona) a realizar u omitir un acto"
    ],
    "diligencias": [
      "Informe policial sobre la negociación y las circunstancias",
      "Testimonial de los rehenes liberados y de testigos",
      "Análisis de las comunicaciones con los autores",
      "Informe psicológico de las víctimas"
    ]
  },

  "128": {
    "titulo": "Coacción sexual y violación",
    "urlOficial": "/codigo-penal/index.html#articulo=128",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Coacción sexual",
        "elementos": [
          "Conducta de coaccionar a otro a padecer actos sexuales o a realizarlos en sí mismo o con terceros",
          "Empleo de fuerza o amenaza con peligro presente para la vida o la integridad física",
          "Dolo"
        ],
        "diligencias": [
          "Declaración de la víctima",
          "Informe médico forense y psicológico",
          "Testimonial de testigos",
          "Análisis de comunicaciones o evidencia digital"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Violación",
        "elementos": [
          "Coacción sexual que culmina en coito (acceso carnal por vía vaginal, anal o bucal)",
          "Empleo de fuerza o amenaza",
          "Dolo"
        ],
        "diligencias": [
          "Informe médico forense (lesiones, hisopados, ADN)",
          "Declaración de la víctima",
          "Informe psicológico",
          "Testimonial de testigos y análisis de evidencia digital"
        ]
      }
    }
  },

  "129": {
    "titulo": "Trata de personas",
    "urlOficial": "/codigo-penal/index.html#articulo=129",
    "elementos": [
      "Conducta de captar, transportar, trasladar o recibir personas",
      "Empleo de fuerza, amenaza, engaño o abuso de vulnerabilidad",
      "Finalidad de explotación (prostitución, trabajo forzado, extracción de órganos, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima y de testigos",
      "Informe de la Secretaría de Lucha contra la Trata de Personas",
      "Análisis de documentos de viaje y comunicaciones",
      "Informe psicológico de la víctima",
      "Pericia de evidencia digital"
    ]
  },

  "130": {
    "titulo": "Proxenetismo",
    "urlOficial": "/codigo-penal/index.html#articulo=130",
    "elementos": [
      "Conducta de promover, facilitar o explotar la prostitución de otra persona",
      "Ánimo de lucro",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Informe policial sobre el lugar y las circunstancias",
      "Análisis de comunicaciones y evidencia digital",
      "Informe de la CODENI o de la Secretaría de la Niñez (si hay menores)"
    ]
  },

  "131": {
    "titulo": "Rufianería",
    "urlOficial": "/codigo-penal/index.html#articulo=131",
    "elementos": [
      "Conducta de explotar la prostitución de otra persona",
      "Ánimo de lucro",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Informe policial y de testigos",
      "Análisis de evidencia digital y comunicaciones"
    ]
  },

  "132": {
    "titulo": "Explotación sexual infantil",
    "urlOficial": "/codigo-penal/index.html#articulo=132",
    "elementos": [
      "Conducta de explotar sexualmente a un niño o adolescente",
      "Finalidad de lucro o satisfacción sexual",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de testigos",
      "Informe de la CODENI y de la Defensoría de la Niñez",
      "Pericia psicológica y médica",
      "Análisis de evidencia digital (imágenes, videos, comunicaciones)"
    ]
  },

  "133": {
    "titulo": "Acoso sexual",
    "urlOficial": "/codigo-penal/index.html#articulo=133",
    "elementos": [
      "Conducta de hostigar sexualmente a otra persona",
      "Abuso de autoridad o influencia que confieren las funciones",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Testimonial de testigos",
      "Mensajes, correos o evidencia digital",
      "Informe psicológico si afectó la dignidad de la víctima"
    ]
  },

  "134": {
    "titulo": "Estupro",
    "urlOficial": "/codigo-penal/index.html#articulo=134",
    "elementos": [
      "Conducta de realizar actos sexuales con una persona menor de edad",
      "Aprovechamiento de la inexperiencia sexual o de la relación de dependencia",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Informe psicológico y médico forense",
      "Testimonial de testigos",
      "Análisis de evidencia digital"
    ]
  },

  "135": {
    "titulo": "Abuso sexual en niños",
    "urlOficial": "/codigo-penal/index.html#articulo=135",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Abuso sexual básico",
        "elementos": [
          "Realización de actos sexuales con un niño o inducción a realizarlos",
          "Dolo"
        ],
        "diligencias": [
          "Denuncia y declaración de la madre/padre/tutor",
          "Cámara Gessell (prueba anticipada)",
          "Informe psicológico y médico forense",
          "Informe de la CODENI o Defensoría de la Niñez"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Abuso sexual agravado",
        "elementos": [
          "Todos los elementos del inciso 1°",
          "Concurrencia de circunstancias agravantes (maltrato físico o psicológico, abuso en más de una ocasión, relación de parentesco o guarda, etc.)"
        ],
        "diligencias": [
          "Informe médico forense detallado",
          "Informe psicológico de la víctima",
          "Testimonial de testigos y familiares",
          "Análisis de evidencia digital (si existe)"
        ]
      }
    }
  },

  "136": {
    "titulo": "Abuso sexual en personas bajo tutela",
    "urlOficial": "/codigo-penal/index.html#articulo=136",
    "elementos": [
      "Realización de actos sexuales con una persona bajo tutela, guarda o curatela",
      "Aprovechamiento de la relación de dependencia",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Informe psicológico y médico forense",
      "Testimonial de testigos y familiares",
      "Documentación que acredite la relación de tutela o guarda"
    ]
  },

  "137": {
    "titulo": "Abuso sexual en personas internadas",
    "urlOficial": "/codigo-penal/index.html#articulo=137",
    "elementos": [
      "Realización de actos sexuales con una persona internada en un establecimiento de salud o similar",
      "Aprovechamiento de la situación de vulnerabilidad",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima",
      "Informe psicológico y médico forense",
      "Testimonial de testigos y personal del establecimiento",
      "Documentación sobre la internación"
    ]
  },

  "138": {
    "titulo": "Abuso sexual en personas con discapacidad",
    "urlOficial": "/codigo-penal/index.html#articulo=138",
    "elementos": [
      "Realización de actos sexuales con una persona con discapacidad",
      "Aprovechamiento de la situación de vulnerabilidad",
      "Dolo"
    ],
    "diligencias": [
      "Declaración de la víctima (con apoyo de intérprete o profesional)",
      "Informe psicológico y médico forense",
      "Testimonial de testigos y cuidadores",
      "Documentación sobre la discapacidad"
    ]
  },

  "139": {
    "titulo": "Prostitución de menores",
    "urlOficial": "/codigo-penal/index.html#articulo=139",
    "elementos": [
      "Conducta de inducir, facilitar o explotar la prostitución de un menor de edad",
      "Ánimo de lucro",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de testigos",
      "Informe de la CODENI y de la Defensoría de la Niñez",
      "Informe psicológico y médico forense",
      "Análisis de evidencia digital"
    ]
  },

  "140": {
    "titulo": "Pornografía infantil",
    "urlOficial": "/codigo-penal/index.html#articulo=140",
    "elementos": [
      "Conducta de producir, distribuir, difundir o poseer material pornográfico con menores de edad",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de testigos",
      "Pericia informática forense (dispositivos, redes)",
      "Análisis de evidencia digital",
      "Informe de la CODENI y de la Defensoría de la Niñez"
    ]
  },

  "160": {
    "titulo": "Apropiación",
    "urlOficial": "/codigo-penal/index.html#articulo=160",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Apropiación simple",
        "elementos": [
          "Apropiación de una cosa mueble ajena",
          "Desplazamiento del propietario en el ejercicio de sus derechos",
          "Dolo"
        ],
        "diligencias": [
          "Denuncia y declaración de la víctima",
          "Documentación de propiedad del bien",
          "Testimonial de testigos",
          "Inspección ocular del lugar"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Apropiación con abuso de confianza",
        "elementos": [
          "Apropiación de cosa mueble ajena recibida en confianza o con obligación de devolver",
          "Dolo"
        ],
        "diligencias": [
          "Documento que acredite la entrega en confianza (contrato, recibo, etc.)",
          "Declaración de la víctima",
          "Testimonial de testigos",
          "Análisis de comunicaciones"
        ]
      }
    }
  },

  "161": {
    "titulo": "Hurto",
    "urlOficial": "/codigo-penal/index.html#articulo=161",
    "elementos": [
      "Sustracción de una cosa mueble ajena",
      "Ánimo de apropiación",
      "Inexistencia de fuerza o violencia (para distinguir de robo)"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima con detalle de bienes",
      "Acta de inspección ocular del lugar",
      "Imágenes de cámaras de seguridad / testigos",
      "Facturas o documentos de propiedad de los bienes sustraídos",
      "Informe pericial de valoración de los bienes"
    ]
  }
  "162": {
    "titulo": "Hurto agravado",
    "urlOficial": "/codigo-penal/index.html#articulo=162",
    "elementos": [
      "Sustracción de una cosa mueble ajena con ánimo de apropiación (elementos básicos del hurto, Art. 161)",
      "Concurrencia de alguna de las circunstancias agravantes específicas: lugar (iglesia, edificio de culto), objeto (cosa de valor artístico, cultural o científico), medios comisivos (escalamiento, llave falsa, permanecer oculto), o aprovechamiento de desamparo o peligro común"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Acta de inspección ocular del lugar (para acreditar el escalamiento, la llave falsa o el lugar cerrado)",
      "Informe pericial sobre el valor y la naturaleza del objeto sustraído",
      "Imágenes de cámaras de seguridad",
      "Testimonial de testigos"
    ]
  },

  "163": {
    "titulo": "Abigeato",
    "urlOficial": "/codigo-penal/index.html#articulo=163",
    "elementos": [
      "Sustracción de una o más cabezas de ganado menor o mayor",
      "Ánimo de apropiación",
      "El ganado se encontraba en un establecimiento rural, granja, quinta, casa o campo abierto[reference:2]"
    ],
    "diligencias": [
      "Denuncia del propietario o encargado del ganado",
      "Documentación que acredite la propiedad y las características del ganado (marcas, hierros, etc.)",
      "Inspección ocular del lugar del hecho (campo, establo, etc.)",
      "Testimonial de testigos (vecinos, peones)",
      "Informe de la Policía o de la Asociación Rural sobre el movimiento de ganado en la zona"
    ]
  },

  "164": {
    "titulo": "Hurto especialmente grave",
    "urlOficial": "/codigo-penal/index.html#articulo=164",
    "elementos": [
      "Sustracción de una cosa mueble ajena con ánimo de apropiación",
      "Concurrencia de una circunstancia especialmente grave: que el objeto sea un arma de fuego o explosivo; que el autor o partícipe porte un arma; que se utilice un instrumento para vencer la resistencia; o que se actúe como miembro de una banda organizada para robos y hurtos[reference:3]"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Acta de inspección ocular y secuestro del arma o instrumento utilizado",
      "Informe pericial sobre el arma o el explosivo (si corresponde)",
      "Testimonial de testigos",
      "Informe de inteligencia policial sobre la banda (si se alega el numeral 4)"
    ]
  },

  "165": {
    "titulo": "Hurto agravado en banda",
    "urlOficial": "/codigo-penal/index.html#articulo=165",
    "elementos": [
      "Sustracción de una cosa mueble ajena bajo las presupuestos de los artículos 162, 163 o de los numerales 1 al 3 del artículo 164",
      "El autor actúa como miembro de una banda formada para la realización continuada de robos y hurtos",
      "Con la intervención de otro miembro de la misma banda[reference:4]"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Informe policial sobre la existencia y estructura de la banda",
      "Testimonial de testigos y de otros miembros de la banda (si los hay)",
      "Análisis de comunicaciones y evidencia digital entre los miembros",
      "Vigilancia y seguimiento policial (si se realizó)"
    ]
  },

  "166": {
    "titulo": "Robo",
    "urlOficial": "/codigo-penal/index.html#articulo=166",
    "elementos": [
      "Sustracción de una cosa mueble ajena con ánimo de apropiación",
      "Empleo de fuerza contra una persona o amenaza con peligro presente para la vida o la integridad física[reference:5]"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Certificado médico forense (si hubo violencia física)",
      "Acta de inspección ocular del lugar",
      "Testimonial de testigos",
      "Imágenes de cámaras de seguridad",
      "Informe pericial de valoración de los bienes sustraídos"
    ]
  },

  "167": {
    "titulo": "Robo agravado",
    "urlOficial": "/codigo-penal/index.html#articulo=167",
    "elementos": [
      "Robo (fuerza o amenaza) con concurrencia de circunstancias agravantes: portar arma de fuego; portar arma o instrumento para vencer la resistencia; exponer a un tercero a peligro de muerte o lesión grave; o actuar como miembro de una banda[reference:6]"
    ],
    "diligencias": [
      "Las mismas del robo (Art. 166)",
      "Acta de secuestro del arma o instrumento utilizado",
      "Informe pericial sobre el arma",
      "Testimonial sobre la exposición de terceros a peligro",
      "Informe de inteligencia sobre la banda (si corresponde)"
    ]
  },

  "168": {
    "titulo": "Robo con resultado de muerte o lesión grave",
    "urlOficial": "/codigo-penal/index.html#articulo=168",
    "elementos": [
      "Robo (fuerza o amenaza)",
      "Resultado de muerte o lesión grave (Art. 112) de la víctima o de un tercero",
      "Nexo causal entre el robo y el resultado",
      "Dolo (al menos respecto del robo)"[reference:7]"
    ],
    "diligencias": [
      "Las mismas del robo (Art. 166)",
      "Protocolo de autopsia (si hubo muerte)",
      "Certificado médico forense detallado (si hubo lesión grave)",
      "Informe pericial sobre la relación causal entre la violencia y el resultado"
    ]
  },

  "169": {
    "titulo": "Disposición de bienes propios para perjudicar a terceros",
    "urlOficial": "/codigo-penal/index.html#articulo=169",
    "elementos": [
      "Conducta de disponer de bienes propios (venta, donación, etc.)",
      "Intención de perjudicar a un tercero (acreedor, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Documentación de la disposición del bien (escritura, contrato)",
      "Informe de la situación patrimonial del autor",
      "Testimonial sobre la intención de perjudicar",
      "Informe de un perito en materia contable o financiera (si es necesario)"
    ]
  },

  "170": {
    "titulo": "Sustracción de un bien propio",
    "urlOficial": "/codigo-penal/index.html#articulo=170",
    "elementos": [
      "Sustracción de un bien propio que se encontraba en posesión legítima de otro",
      "Dolo"
    ],
    "diligencias": [
      "Documentación que acredite la propiedad del bien",
      "Prueba de la posesión legítima del bien por parte de un tercero (contrato, depósito, etc.)",
      "Testimonial de testigos"
    ]
  },

  "171": {
    "titulo": "Excusa absolutoria",
    "urlOficial": "/codigo-penal/index.html#articulo=171",
    "elementos": [
      "Hechos punibles contra el patrimonio cometidos en perjuicio de un pariente o de una persona con la que se convive",
      "Excusa absolutoria que exime de pena (no de responsabilidad civil)"
    ],
    "diligencias": [
      "Documentación que acredite el parentesco o la convivencia (partida de nacimiento, certificado de convivencia, etc.)",
      "Declaración del imputado y de la víctima"
    ]
  },

  "172": {
    "titulo": "Actos preparatorios",
    "urlOficial": "/codigo-penal/index.html#articulo=172",
    "elementos": [
      "Realización de actos preparatorios para cometer un hecho punible contra el patrimonio",
      "Dolo"
    ],
    "diligencias": [
      "Informe policial sobre los actos preparatorios (vigilancia, seguimiento)",
      "Testimonial de testigos",
      "Análisis de comunicaciones o evidencia digital"
    ]
  },

  "173": {
    "titulo": "Hurto",
    "urlOficial": "/codigo-penal/index.html#articulo=173",
    "elementos": [
      "Sustracción de una cosa mueble ajena",
      "Ánimo de apropiación",
      "Inexistencia de fuerza o violencia en las personas o cosas (para distinguir de robo)"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima con detalle de bienes",
      "Acta de inspección ocular del lugar",
      "Imágenes de cámaras de seguridad / testigos",
      "Facturas o documentos de propiedad de los bienes sustraídos",
      "Informe pericial de valoración de los bienes"
    ]
  },

  "174": {
    "titulo": "Hurto de uso",
    "urlOficial": "/codigo-penal/index.html#articulo=174",
    "elementos": [
      "Sustracción de una cosa mueble ajena",
      "Uso temporal de la cosa (no ánimo de apropiación definitiva)",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Acta de inspección ocular y recuperación del bien (si se encontró)",
      "Testimonial de testigos"
    ]
  },

  "175": {
    "titulo": "Hurto de energía eléctrica u otros",
    "urlOficial": "/codigo-penal/index.html#articulo=175",
    "elementos": [
      "Sustracción de energía eléctrica, gas, agua u otro recurso",
      "Ánimo de apropiación",
      "Dolo"
    ],
    "diligencias": [
      "Informe técnico de la empresa suministradora (ANDEE, ESSAP, etc.) sobre la conexión clandestina",
      "Acta de inspección ocular",
      "Testimonial de testigos",
      "Informe pericial sobre el monto de la energía sustraída"
    ]
  },

  "176": {
    "titulo": "Daño",
    "urlOficial": "/codigo-penal/index.html#articulo=176",
    "elementos": [
      "Destrucción, daño o inutilización de una cosa ajena",
      "Dolo o culpa (según el inciso)",
      "Perjuicio patrimonial"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Acta de inspección ocular",
      "Informe pericial de valoración del daño",
      "Testimonial de testigos",
      "Imágenes o videos del daño"
    ]
  },

  "177": {
    "titulo": "Daño de obras construidas o medios técnicos de trabajo",
    "urlOficial": "/codigo-penal/index.html#articulo=177",
    "elementos": [
      "Destrucción total o parcial de edificios, buques, canales, puentes, vías de transporte o medios técnicos de valor considerable",
      "Dolo o culpa",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe técnico de peritos sobre el daño y su valoración",
      "Acta de inspección ocular",
      "Testimonial de testigos",
      "Documentación sobre la propiedad y la importancia de la obra o medio técnico"
    ]
  },

  "178": {
    "titulo": "Daño a cosas de valor artístico, científico o histórico",
    "urlOficial": "/codigo-penal/index.html#articulo=178",
    "elementos": [
      "Destrucción o daño de una cosa de valor artístico, científico, histórico o cultural",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe de un perito en arte o historia sobre el valor y la naturaleza de la cosa dañada",
      "Acta de inspección ocular",
      "Testimonial de testigos",
      "Documentación sobre la propiedad o la exposición pública de la cosa"
    ]
  },

  "179": {
    "titulo": "Daño a instalaciones de seguridad",
    "urlOficial": "/codigo-penal/index.html#articulo=179",
    "elementos": [
      "Destrucción o inutilización de una instalación de seguridad (alarma, cerradura, reja, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Acta de inspección ocular",
      "Informe técnico sobre la instalación dañada",
      "Testimonial de testigos",
      "Imágenes de cámaras de seguridad"
    ]
  },

  "180": {
    "titulo": "Daño en cosa propia",
    "urlOficial": "/codigo-penal/index.html#articulo=180",
    "elementos": [
      "Daño causado en una cosa propia",
      "El daño perjudica a un tercero (acreedor, usufructuario, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Documentación que acredite el derecho del tercero sobre la cosa",
      "Informe pericial sobre el daño causado",
      "Testimonial de testigos"
    ]
  },

  "181": {
    "titulo": "Favorecimiento de acreedores",
    "urlOficial": "/codigo-penal/index.html#articulo=181",
    "elementos": [
      "Realización de actos en perjuicio de los acreedores (pago de deudas no exigibles, constitución de garantías, etc.)",
      "Conocimiento de la situación de insolvencia o cesación de pagos",
      "Dolo"
    ],
    "diligencias": [
      "Informe contable o financiero de la situación patrimonial del deudor",
      "Documentación de los actos realizados (contratos, transferencias)",
      "Testimonial de acreedores y del deudor"
    ]
  },

  "182": {
    "titulo": "Favorecimiento del deudor",
    "urlOficial": "/codigo-penal/index.html#articulo=182",
    "elementos": [
      "Remoción, destrucción o inutilización de parte del patrimonio del deudor",
      "Con el consentimiento del deudor o en su favor",
      "Conocimiento de la inminente cesación de pagos o en convocatoria de acreedores[reference:8]"
    ],
    "diligencias": [
      "Informe contable o financiero de la situación patrimonial del deudor",
      "Documentación de los actos de disposición patrimonial",
      "Testimonial de acreedores y del deudor",
      "Informe pericial sobre el valor de los bienes removidos o destruidos"
    ]
  },

  "183": {
    "titulo": "Quiebra fraudulenta",
    "urlOficial": "/codigo-penal/index.html#articulo=183",
    "elementos": [
      "Declaración de quiebra",
      "Conducta fraudulenta del deudor (ocultación de bienes, simulación de deudas, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Informe contable y financiero de la quiebra",
      "Documentación de los actos fraudulentos",
      "Testimonial de acreedores y del síndico de la quiebra",
      "Informe pericial sobre el pasivo y el activo del deudor"
    ]
  },

  "184a": {
    "titulo": "Violación del derecho de autor y derechos conexos",
    "urlOficial": "/codigo-penal/index.html#articulo=184a",
    "elementos": [
      "Realización de actos de reproducción, distribución, comunicación pública o retransmisión de obras protegidas sin autorización del titular",
      "Dolo",
      "Ánimo de lucro (en algunos casos)"
    ],
    "diligencias": [
      "Denuncia del titular de los derechos de autor",
      "Informe pericial sobre la obra y su protección",
      "Acta de secuestro de las copias ilegales",
      "Análisis de la evidencia digital (páginas web, redes, etc.)"
    ]
  },

  "185": {
    "titulo": "Extorsión",
    "urlOficial": "/codigo-penal/index.html#articulo=185",
    "elementos": [
      "Conducta de constreñir a otro a disponer de su patrimonio o del de un tercero",
      "Empleo de fuerza o amenaza considerable",
      "Intención de obtener para sí o para un tercero un beneficio patrimonial indebido[reference:9]"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Mensajes, audios o testigos de la amenaza",
      "Análisis de comunicaciones (llamadas, mensajes)",
      "Informe psicológico si afectó la libertad de decisión de la víctima"
    ]
  },

  "186": {
    "titulo": "Extorsión agravada",
    "urlOficial": "/codigo-penal/index.html#articulo=186",
    "elementos": [
      "Extorsión (Art. 185)",
      "Empleo de fuerza contra una persona o amenaza con peligro presente para su vida o integridad física",
      "Se aplica la pena prevista para el robo (arts. 166 y 167)[reference:10]"
    ],
    "diligencias": [
      "Las mismas de la extorsión (Art. 185)",
      "Certificado médico forense (si hubo violencia física)",
      "Testimonial sobre la naturaleza de la amenaza"
    ]
  },

  "187": {
    "titulo": "Estafa",
    "urlOficial": "/codigo-penal/index.html#articulo=187",
    "elementos": [
      "Conducta engañosa (declaración falsa sobre un hecho)",
      "Error en la víctima provocado por el engaño",
      "Disposición patrimonial de la víctima perjudicial para su patrimonio",
      "Perjuicio patrimonial y ánimo de lucro del autor[reference:11]"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Documentos, contratos, comprobantes de transferencias o mensajes",
      "Informe bancario o financiero de movimientos",
      "Informe de cámaras o rastreo de comunicaciones",
      "Identificación de testigos que presenciaron el engaño"
    ]
  },

  "188": {
    "titulo": "Estafa mediante sistemas informáticos",
    "urlOficial": "/codigo-penal/index.html#articulo=188",
    "elementos": [
      "Influir sobre el resultado de un procesamiento de datos mediante programación incorrecta, uso de datos falsos, uso indebido de datos u otra maniobra no autorizada",
      "Causar un perjuicio patrimonial a otro",
      "Intención de obtener un beneficio patrimonial indebido[reference:12]"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Informe pericial informático (análisis de sistemas, logs, etc.)",
      "Documentación de las transacciones o movimientos patrimoniales",
      "Análisis de la evidencia digital"
    ]
  },

  "189": {
    "titulo": "Aprovechamiento clandestino de una prestación",
    "urlOficial": "/codigo-penal/index.html#articulo=189",
    "elementos": [
      "Aprovechamiento clandestino de un servicio (aparato automático, red de telecomunicaciones, medio de transporte, evento o instalación)",
      "Intención de evitar el pago de la prestación",
      "Dolo[reference:13]"
    ],
    "diligencias": [
      "Informe técnico de la empresa o entidad afectada",
      "Acta de inspección ocular",
      "Testimonial de testigos",
      "Análisis de la evidencia digital (registros de acceso, etc.)"
    ]
  },

  "190": {
    "titulo": "Siniestro con intención de estafa",
    "urlOficial": "/codigo-penal/index.html#articulo=190",
    "elementos": [
      "Causar un siniestro en un bien asegurado",
      "Intención de obtener para sí o para otro la indemnización del seguro",
      "Dolo[reference:14]"
    ],
    "diligencias": [
      "Denuncia de la aseguradora",
      "Informe pericial sobre el origen del siniestro (accidental o provocado)",
      "Documentación de la póliza de seguro",
      "Testimonial de testigos y de peritos"
    ]
  },

  "191": {
    "titulo": "Promoción fraudulenta de inversiones",
    "urlOficial": "/codigo-penal/index.html#articulo=191",
    "elementos": [
      "Promoción de inversiones en valores bursátiles o certificados",
      "Proporcionar información falsa o engañosa sobre la situación de la empresa o la inversión",
      "Dolo"
    ],
    "diligencias": [
      "Documentación de la oferta de inversión (prospectos, contratos)",
      "Informe pericial contable o financiero",
      "Testimonial de los inversores afectados",
      "Análisis de la información difundida (folletos, páginas web, etc.)"
    ]
  },

  "192": {
    "titulo": "Usura",
    "urlOficial": "/codigo-penal/index.html#articulo=192",
    "elementos": [
      "Concesión de un préstamo con intereses o ventajas económicas desproporcionadas",
      "Aprovechamiento de la situación de necesidad o inexperiencia de la víctima",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Documentación del préstamo (contrato, recibos, pagos)",
      "Informe pericial sobre la tasa de interés y las condiciones del préstamo",
      "Testimonial de testigos"
    ]
  },

  "193": {
    "titulo": "Cheque sin fondo",
    "urlOficial": "/codigo-penal/index.html#articulo=193",
    "elementos": [
      "Emisión de un cheque sin la provisión de fondos necesarios",
      "Conocimiento de la falta de fondos",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Cheque original y constancia de rechazo bancario",
      "Informe del banco sobre la falta de fondos",
      "Testimonial de testigos"
    ]
  },

  "194": {
    "titulo": "Libramiento de cheque sin fondo",
    "urlOficial": "/codigo-penal/index.html#articulo=194",
    "elementos": [
      "Libramiento de un cheque sin la provisión de fondos",
      "Conocimiento de la falta de fondos",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Cheque original y constancia de rechazo bancario",
      "Informe del banco sobre la falta de fondos"
    ]
  },

  "195": {
    "titulo": "Uso de cheque ajeno",
    "urlOficial": "/codigo-penal/index.html#articulo=195",
    "elementos": [
      "Uso de un cheque ajeno (firmado por otro) sin autorización",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración del titular de la cuenta",
      "Cheque original",
      "Informe del banco sobre la firma y la identidad del librador",
      "Testimonial de testigos"
    ]
  },

  "196": {
    "titulo": "Alteración de cheque",
    "urlOficial": "/codigo-penal/index.html#articulo=196",
    "elementos": [
      "Alteración del contenido de un cheque (monto, beneficiario, fecha, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Cheque original y informe pericial caligráfico",
      "Testimonial de testigos"
    ]
  },

  "197": {
    "titulo": "Falsificación de cheque",
    "urlOficial": "/codigo-penal/index.html#articulo=197",
    "elementos": [
      "Falsificación de un cheque (firma, sello, etc.)",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Cheque original y informe pericial caligráfico",
      "Testimonial de testigos"
    ]
  },

  "198": {
    "titulo": "Sustracción de cheque",
    "urlOficial": "/codigo-penal/index.html#articulo=198",
    "elementos": [
      "Sustracción de un cheque ajeno",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima",
      "Cheque original o constancia de su extravío",
      "Testimonial de testigos"
    ]
  },

  "199": {
    "titulo": "Receptación",
    "urlOficial": "/codigo-penal/index.html#articulo=199",
    "elementos": [
      "Adquisición, recepción u ocultación de una cosa proveniente de un hecho punible",
      "Conocimiento del origen ilícito de la cosa",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia y declaración de la víctima del hecho original",
      "Acta de secuestro de la cosa",
      "Informe pericial sobre el origen y el valor de la cosa",
      "Testimonial de testigos"
    ]
  },

  "200": {
    "titulo": "Lavado de dinero",
    "urlOficial": "/codigo-penal/index.html#articulo=200",
    "elementos": [
      "Realización de actos de conversión, transferencia, ocultación o adquisición de bienes provenientes de un hecho punible",
      "Conocimiento del origen ilícito de los bienes",
      "Dolo"
    ],
    "diligencias": [
      "Informe de la Secretaría de Prevención de Lavado de Dinero (SEPRELAD)",
      "Informe pericial contable y financiero",
      "Análisis de flujos de dinero y de la evidencia documental",
      "Testimonial de testigos y de peritos"
    ]
  }
  "201": {
    "titulo": "Ingreso de sustancias nocivas en el territorio nacional",
    "urlOficial": "/codigo-penal/index.html#articulo=201",
    "elementos": [
      "Ingreso, recepción, depósito, utilización o distribución de residuos o desechos peligrosos, basuras tóxicas o radioactivas en el territorio nacional",
      "Dolo",
      "Intención de enriquecimiento (agravante del inciso 3°)"
    ],
    "diligencias": [
      "Informe técnico de la autoridad ambiental (MADES) sobre la naturaleza de las sustancias",
      "Acta de inspección ocular y secuestro de las sustancias",
      "Documentación de importación o transporte de las sustancias",
      "Testimonial de testigos y de responsables de la empresa involucrada"
    ]
  },

  "202": {
    "titulo": "Puesta en peligro de áreas naturales",
    "urlOficial": "/codigo-penal/index.html#articulo=202",
    "elementos": [
      "Realización de conductas dentro de una reserva natural, parque nacional u otras zonas de igual protección",
      "Mediante: 1. destrucción o daño de partes esenciales del lugar; 2. realización de actividades prohibidas; 3. otros hechos que perjudiquen la conservación del lugar",
      "Dolo"
    ],
    "diligencias": [
      "Informe técnico de la autoridad ambiental sobre el daño causado",
      "Acta de inspección ocular del lugar",
      "Testimonial de guardaparques o testigos",
      "Documentación sobre la categoría de protección del área"
    ]
  },

  "203": {
    "titulo": "Hechos punibles mediante explosivos",
    "urlOficial": "/codigo-penal/index.html#articulo=203",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Puesta en peligro de la vida o integridad física mediante explosivos",
        "elementos": [
          "Empleo de explosivos u otros medios de destrucción masiva",
          "Puesta en peligro de la vida o integridad física de otros",
          "Dolo"
        ],
        "diligencias": [
          "Informe pericial de explosivos (análisis de residuos, mecha, etc.)",
          "Acta de inspección ocular del lugar de la explosión",
          "Testimonial de testigos",
          "Análisis de la evidencia digital (comunicaciones, compras de materiales)"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Explosión con resultado de muerte o lesión grave",
        "elementos": [
          "Empleo de explosivos",
          "Resultado de muerte o lesión grave (Art. 112)",
          "Nexo causal",
          "Dolo (al menos respecto de la puesta en peligro)"
        ],
        "diligencias": [
          "Protocolo de autopsia (si hubo muerte)",
          "Certificado médico forense detallado (si hubo lesión grave)",
          "Informe pericial de explosivos",
          "Testimonial de testigos y de las víctimas sobrevivientes"
        ]
      }
    }
  },

  "204": {
    "titulo": "Puesta en peligro de la vida o integridad física en la construcción",
    "urlOficial": "/codigo-penal/index.html#articulo=204",
    "elementos": [
      "Modificación o derrumbe de una obra construida",
      "En relación con actividades mercantiles o profesionales de construcción",
      "Puesta en peligro de la vida o integridad física de otros",
      "Dolo o culpa (según el inciso)"
    ],
    "diligencias": [
      "Informe pericial de ingeniería o arquitectura sobre el estado de la obra",
      "Acta de inspección ocular",
      "Documentación del proyecto y permisos de construcción",
      "Testimonial de trabajadores y testigos"
    ]
  },

  "205": {
    "titulo": "Exposición de personas a lugares de trabajo peligrosos",
    "urlOficial": "/codigo-penal/index.html#articulo=205",
    "elementos": [
      "Exposición de personas a un lugar de trabajo peligroso",
      "Peligro para la vida o integridad física de otros",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe técnico de la autoridad laboral (MTESS) sobre las condiciones de seguridad",
      "Acta de inspección ocular del lugar de trabajo",
      "Testimonial de los trabajadores afectados",
      "Documentación sobre las medidas de seguridad implementadas (o su ausencia)"
    ]
  },

  "206": {
    "titulo": "Comercialización de objetos peligrosos",
    "urlOficial": "/codigo-penal/index.html#articulo=206",
    "elementos": [
      "Puesta en circulación o intermediación de objetos fabricados en serie",
      "Objetos peligrosos para la vida, integridad física o salud (medicamentos, productos del hogar, de recreo, etc.)",
      "Dolo o culpa",
      "Peligro para otros"
    ],
    "diligencias": [
      "Informe pericial sobre la peligrosidad del objeto",
      "Acta de secuestro de los objetos comercializados",
      "Documentación de la cadena de comercialización (facturas, proveedores)",
      "Testimonial de consumidores afectados y del responsable del establecimiento"
    ]
  },

  "208": {
    "titulo": "Puesta en peligro de la vida o integridad física mediante la fabricación o venta de medicamentos",
    "urlOficial": "/codigo-penal/index.html#articulo=208",
    "elementos": [
      "Fabricación, venta o suministro de medicamentos u otros productos farmacéuticos",
      "Peligro para la vida o integridad física de otros",
      "Dolo o culpa",
      "Incumplimiento de las normas sanitarias"
    ],
    "diligencias": [
      "Informe de la Dirección Nacional de Vigilancia Sanitaria (DINAVISA)",
      "Acta de secuestro de los medicamentos",
      "Informe pericial sobre la composición y efectos del medicamento",
      "Testimonial de las víctimas y de los responsables de la farmacia o laboratorio"
    ]
  },

  "209": {
    "titulo": "Puesta en peligro de la vida o integridad física mediante la adulteración de alimentos o medicamentos",
    "urlOficial": "/codigo-penal/index.html#articulo=209",
    "elementos": [
      "Adulteración de alimentos, bebidas, medicamentos o productos de uso doméstico",
      "Peligro para la vida o integridad física de otros",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe pericial químico o bromatológico sobre la adulteración",
      "Acta de secuestro de los productos adulterados",
      "Documentación del proceso de producción o distribución",
      "Testimonial de consumidores afectados y del responsable del establecimiento"
    ]
  },

  "210": {
    "titulo": "Puesta en peligro de la vida o integridad física mediante la alteración de datos relevantes para la prueba",
    "urlOficial": "/codigo-penal/index.html#articulo=210",
    "elementos": [
      "Alteración de datos relevantes para la prueba",
      "Peligro para la vida o integridad física de otros",
      "Dolo"
    ],
    "diligencias": [
      "Informe pericial informático sobre la alteración de los datos",
      "Acta de secuestro de los dispositivos o sistemas afectados",
      "Testimonial de los responsables del sistema o de los datos",
      "Análisis de logs y registros de acceso"
    ]
  },

  "212": {
    "titulo": "Envenenamiento de cosas de uso común",
    "urlOficial": "/codigo-penal/index.html#articulo=212",
    "elementos": [
      "Envenenamiento o adulteración con sustancias nocivas de agua, medicamentos, alimentos u objetos de uso común",
      "Peligro para la vida o integridad física de otros",
      "Dolo"
    ],
    "diligencias": [
      "Informe pericial toxicológico sobre las sustancias utilizadas",
      "Acta de secuestro de las cosas envenenadas",
      "Testimonial de testigos y de las posibles víctimas",
      "Inspección ocular del lugar donde se encontraban los objetos"
    ]
  },

  "213": {
    "titulo": "Atentados al tráfico civil aéreo y naval",
    "urlOficial": "/codigo-penal/index.html#articulo=213",
    "elementos": [
      "Realización de actos que pongan en peligro la seguridad del tráfico aéreo o naval",
      "Conductas como: destrucción de instalaciones, interferencia en la navegación, comunicación de falsas señales, etc.",
      "Dolo o culpa (según el inciso)"
    ],
    "diligencias": [
      "Informe técnico de la autoridad aeronáutica o naval",
      "Acta de inspección ocular del lugar o de la aeronave/buque",
      "Testimonial de testigos y de la tripulación",
      "Análisis de las comunicaciones y registros de vuelo o navegación"
    ]
  },

  "214": {
    "titulo": "Intervenciones peligrosas en el tráfico aéreo, naval y ferroviario",
    "urlOficial": "/codigo-penal/index.html#articulo=214",
    "elementos": [
      "Realización de intervenciones peligrosas en el tráfico aéreo, naval o ferroviario",
      "Conductas como: destrucción de instalaciones, obstaculización de la vía, etc.",
      "Peligro para la seguridad del tráfico",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe técnico de la autoridad competente (ANAC, etc.)",
      "Acta de inspección ocular de las instalaciones o vías afectadas",
      "Testimonial de testigos y de personal de la empresa de transporte",
      "Análisis de la evidencia digital o documental"
    ]
  },

  "215": {
    "titulo": "Exposición a peligro del tráfico aéreo, naval y ferroviario",
    "urlOficial": "/codigo-penal/index.html#articulo=215",
    "elementos": [
      "Conducción de una aeronave, buque o medio de transporte ferroviario en condiciones peligrosas",
      "Circunstancias como: no autorizado, bajo influencia de alcohol o drogas, sin licencia, etc.",
      "Peligro para la seguridad del tráfico",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe técnico sobre las condiciones de la aeronave/buque/tren",
      "Testimonial de testigos y de la tripulación",
      "Análisis de los registros de conducción y de las licencias",
      "Informe pericial sobre el estado del conductor (alcohol, drogas)"
    ]
  },

  "216": {
    "titulo": "Intervenciones peligrosas en el tránsito terrestre",
    "urlOficial": "/codigo-penal/index.html#articulo=216",
    "elementos": [
      "Realización de intervenciones peligrosas en el tránsito terrestre",
      "Conductas como: destrucción de instalaciones, obstáculos en la vía, manipulación de vehículos, etc.",
      "Peligro para la seguridad del tránsito terrestre",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe técnico de la autoridad de tránsito o de vialidad",
      "Acta de inspección ocular del lugar",
      "Testimonial de testigos y de conductores afectados",
      "Análisis de la evidencia digital o documental"
    ]
  },

  "217": {
    "titulo": "Exposición a peligro del tránsito terrestre",
    "urlOficial": "/codigo-penal/index.html#articulo=217",
    "elementos": [
      "Conducción de un vehículo en la vía pública en condiciones peligrosas",
      "Circunstancias como: bajo influencia de alcohol o drogas, sin licencia, con prohibición de conducir, etc.",
      "Peligro para la seguridad del tránsito terrestre",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe pericial sobre el estado del conductor (alcohol, drogas)",
      "Testimonial de testigos y de otros conductores",
      "Análisis de la licencia de conducir y de los antecedentes",
      "Acta de inspección ocular del vehículo y del lugar"
    ]
  },

  "218": {
    "titulo": "Puesta en peligro del tránsito terrestre por manipulación de vehículos",
    "urlOficial": "/codigo-penal/index.html#articulo=218",
    "elementos": [
      "Manipulación de un vehículo ajeno",
      "Reducción considerable de su seguridad para el tránsito",
      "Peligro para la seguridad del tránsito terrestre",
      "Dolo"
    ],
    "diligencias": [
      "Informe pericial mecánico sobre la manipulación del vehículo",
      "Acta de inspección ocular del vehículo",
      "Testimonial del propietario y de testigos",
      "Análisis de la evidencia digital o documental"
    ]
  },

  "219": {
    "titulo": "Puesta en peligro del tránsito terrestre por conducción temeraria",
    "urlOficial": "/codigo-penal/index.html#articulo=219",
    "elementos": [
      "Conducción temeraria de un vehículo en la vía pública",
      "Peligro para la vida o integridad física de otros",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Testimonial de testigos y de otros conductores",
      "Informe pericial sobre la velocidad y las maniobras peligrosas",
      "Acta de inspección ocular del lugar",
      "Análisis de la evidencia digital (cámaras de tránsito, etc.)"
    ]
  },

  "220": {
    "titulo": "Puesta en peligro del tránsito terrestre por conducción bajo influencia de alcohol o drogas",
    "urlOficial": "/codigo-penal/index.html#articulo=220",
    "elementos": [
      "Conducción de un vehículo en la vía pública bajo influencia de alcohol o drogas",
      "Peligro para la vida o integridad física de otros",
      "Dolo o culpa"
    ],
    "diligencias": [
      "Informe pericial toxicológico (alcoholemia, dosaje etílico)",
      "Testimonial de testigos y de otros conductores",
      "Acta de inspección ocular del lugar",
      "Análisis de la evidencia digital (cámaras de tránsito, etc.)"
    ]
  },

  "221": {
    "titulo": "Falseamiento del estado civil",
    "urlOficial": "/codigo-penal/index.html#articulo=221",
    "elementos": [
      "Falseamiento del estado civil de una persona",
      "Conductas como: dar falsas señas, ocultar la verdadera filiación, etc.",
      "Dolo",
      "Intención de obtener un beneficio económico (agravante del inciso 2°)"
    ],
    "diligencias": [
      "Documentación del registro civil (partidas de nacimiento, matrimonio, etc.)",
      "Informe pericial documental o caligráfico",
      "Testimonial de testigos y de los afectados",
      "Análisis de la evidencia digital o documental"
    ]
  },

  "222": {
    "titulo": "Bigamia",
    "urlOficial": "/codigo-penal/index.html#articulo=222",
    "elementos": [
      "Contraer matrimonio estando casado",
      "O contraer matrimonio a sabiendas con una persona casada",
      "Dolo"
    ],
    "diligencias": [
      "Partidas de matrimonio (el anterior y el nuevo)",
      "Testimonial de testigos y de los cónyuges",
      "Documentación de identidad de los contrayentes",
      "Informe del Registro Civil"
    ]
  },

  "223": {
    "titulo": "Matrimonio ilegal",
    "urlOficial": "/codigo-penal/index.html#articulo=223",
    "elementos": [
      "Celebración de un matrimonio ilegal",
      "Conductas como: matrimonio entre personas con parentesco prohibido, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Partidas de nacimiento y de matrimonio",
      "Informe del Registro Civil",
      "Testimonial de testigos y de los contrayentes",
      "Documentación de identidad"
    ]
  },

  "224": {
    "titulo": "Suposición de nacimiento",
    "urlOficial": "/codigo-penal/index.html#articulo=224",
    "elementos": [
      "Suposición de un nacimiento que no existió",
      "Conductas como: simular un parto, inscribir un nacimiento falso, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Partida de nacimiento cuestionada",
      "Informe pericial médico o de obstetricia",
      "Testimonial de testigos y de los involucrados",
      "Documentación del registro civil"
    ]
  },

  "225": {
    "titulo": "Incumplimiento del deber legal alimentario",
    "urlOficial": "/codigo-penal/index.html#articulo=225",
    "incisos": {
      "1": {
        "titulo": "Inc. 1° – Incumplimiento con resultado de empeoramiento",
        "elementos": [
          "Existencia de un deber legal alimentario",
          "Incumplimiento de la prestación debida",
          "Empeoramiento de las condiciones básicas de vida del titular",
          "Capacidad del obligado para cumplir",
          "Dolo"
        ],
        "diligencias": [
          "Partida de nacimiento del titular",
          "Informe de asistente social sobre las condiciones de vida",
          "Informe de ingresos y bienes del obligado",
          "Testimonial de la persona cuidadora",
          "Informe escolar o médico sobre el deterioro"
        ]
      },
      "2": {
        "titulo": "Inc. 2° – Incumplimiento de deber establecido en convenio o resolución judicial",
        "elementos": [
          "Existencia de convenio judicialmente aprobado o resolución judicial que fije alimentos",
          "Incumplimiento de la prestación ordenada",
          "Capacidad de pago del obligado",
          "Conocimiento del obligado (notificación)"
        ],
        "diligencias": [
          "Copia autenticada del convenio o resolución judicial",
          "Certificación de la Secretaría del Juzgado sobre cuotas impagas",
          "Informe del REDAM",
          "Extractos bancarios o constancia de falta de depósito",
          "Informe de ingresos y bienes del obligado",
          "Constancia de notificación personal"
        ]
      }
    }
  },

  "226": {
    "titulo": "Incumplimiento del deber de asistencia",
    "urlOficial": "/codigo-penal/index.html#articulo=226",
    "elementos": [
      "Incumplimiento del deber de asistencia a un ascendiente o cónyuge",
      "Conducta omisiva",
      "Dolo"
    ],
    "diligencias": [
      "Testimonial de testigos y del afectado",
      "Informe de asistente social",
      "Documentación que acredite el vínculo (parentesco, matrimonio)",
      "Informe de ingresos del obligado"
    ]
  },

  "227": {
    "titulo": "Sustracción de un menor",
    "urlOficial": "/codigo-penal/index.html#articulo=227",
    "elementos": [
      "Sustracción de un menor de edad",
      "Conductas como: retención del menor contra la voluntad de quien tiene su guarda, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia del padre, madre o tutor",
      "Testimonial de testigos",
      "Documentación sobre la guarda o patria potestad",
      "Informe de la CODENI o de la Defensoría de la Niñez",
      "Análisis de comunicaciones y evidencia digital"
    ]
  },

  "228": {
    "titulo": "Sustracción de un menor por un pariente",
    "urlOficial": "/codigo-penal/index.html#articulo=228",
    "elementos": [
      "Sustracción de un menor por un pariente",
      "Conducta omisiva o activa",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia del padre, madre o tutor",
      "Testimonial de testigos",
      "Documentación sobre la guarda o patria potestad",
      "Informe de la CODENI o de la Defensoría de la Niñez"
    ]
  },

  "229": {
    "titulo": "Violencia familiar",
    "urlOficial": "/codigo-penal/index.html#articulo=229",
    "elementos": [
      "Relación de parentesco, matrimonio, convivencia o dependencia",
      "Conducta de violencia física, psíquica o sexual",
      "Ánimo de dominación o sometimiento",
      "Resultado lesivo o afectación a la integridad de la víctima"
    ],
    "diligencias": [
      "Acta de denuncia y declaración de la víctima",
      "Certificado médico forense",
      "Informe psicológico o psiquiátrico",
      "Cuestionario de riesgo",
      "Denuncias previas o medidas cautelares anteriores",
      "Testimonial de testigos"
    ]
  },

  "230": {
    "titulo": "Incesto",
    "urlOficial": "/codigo-penal/index.html#articulo=230",
    "elementos": [
      "Realización del coito entre ascendientes consanguíneos o hermanos",
      "Dolo"
    ],
    "diligencias": [
      "Partidas de nacimiento que acrediten el parentesco",
      "Informe pericial biológico (ADN) si es necesario",
      "Testimonial de testigos",
      "Informe psicológico de los involucrados"
    ],
    "nota": "Artículo anulado por Resolución de la Sala Constitucional Nº 11/2020, según la fuente consultada[reference:3]. Verificar vigencia en el catálogo oficial."
  },

  "231": {
    "titulo": "Perturbación de la paz de los difuntos",
    "urlOficial": "/codigo-penal/index.html#articulo=231",
    "elementos": [
      "Sustracción de un cadáver, partes del mismo o sus cenizas",
      "Conductas como: profanación de tumbas, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Acta de inspección ocular del lugar",
      "Informe pericial sobre los restos o el cadáver",
      "Testimonial de testigos y de familiares del difunto",
      "Documentación sobre la custodia del cadáver o de la tumba"
    ]
  },

  "232": {
    "titulo": "Perturbación de ceremonias fúnebres",
    "urlOficial": "/codigo-penal/index.html#articulo=232",
    "elementos": [
      "Perturbación de una ceremonia fúnebre",
      "Conductas como: realizar actos violentos, proferir insultos, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Testimonial de testigos y de los participantes de la ceremonia",
      "Acta de inspección ocular del lugar",
      "Análisis de la evidencia digital (videos, audios)"
    ]
  },

  "233": {
    "titulo": "Ultraje a la profesión de creencias",
    "urlOficial": "/codigo-penal/index.html#articulo=233",
    "elementos": [
      "Ultraje a otro por sus creencias religiosas",
      "Conductas como: burla, desprecio, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Testimonial de testigos y de la víctima",
      "Análisis de la evidencia digital (publicaciones, mensajes)",
      "Informe psicológico si afectó la dignidad de la víctima"
    ]
  },

  "234": {
    "titulo": "Sedición",
    "urlOficial": "/codigo-penal/index.html#articulo=234",
    "elementos": [
      "Seducción de tropas o usurpación del mando de ellas",
      "Conductas como: retener ilegalmente un mando político o militar",
      "Dolo",
      "Finalidad de cometer una rebelión o sedición"
    ],
    "diligencias": [
      "Informe militar o policial sobre los hechos",
      "Testimonial de testigos y de los involucrados",
      "Análisis de comunicaciones y documentación militar",
      "Informe de inteligencia"
    ]
  },

  "235": {
    "titulo": "Asociación criminal",
    "urlOficial": "/codigo-penal/index.html#articulo=235",
    "elementos": [
      "Asociación de tres o más personas",
      "Con la finalidad de cometer hechos punibles",
      "Dolo"
    ],
    "diligencias": [
      "Informe policial o de inteligencia sobre la estructura de la banda",
      "Testimonial de testigos y de miembros de la banda (si los hay)",
      "Análisis de comunicaciones y evidencia digital",
      "Vigilancia y seguimiento policial"
    ]
  },

  "236": {
    "titulo": "Financiamiento del terrorismo",
    "urlOficial": "/codigo-penal/index.html#articulo=236",
    "elementos": [
      "Provisión o recaudación de fondos",
      "Con la intención de financiar actos de terrorismo",
      "Dolo"
    ],
    "diligencias": [
      "Informe de la SEPRELAD o de la UIF",
      "Análisis de flujos financieros y bancarios",
      "Testimonial de testigos y de peritos",
      "Análisis de la evidencia digital"
    ]
  },

  "237": {
    "titulo": "Terrorismo",
    "urlOficial": "/codigo-penal/index.html#articulo=237",
    "elementos": [
      "Realización de actos de violencia",
      "Con la finalidad de infundir terror en la población o en un sector de ella",
      "Dolo"
    ],
    "diligencias": [
      "Informe policial o de inteligencia",
      "Pericia sobre los actos de violencia",
      "Testimonial de testigos y de las víctimas",
      "Análisis de comunicaciones y evidencia digital"
    ]
  },

  "238": {
    "titulo": "Organización terrorista",
    "urlOficial": "/codigo-penal/index.html#articulo=238",
    "elementos": [
      "Organización de un grupo o banda",
      "Con la finalidad de cometer actos de terrorismo",
      "Dolo"
    ],
    "diligencias": [
      "Informe policial o de inteligencia sobre la organización",
      "Testimonial de testigos y de miembros (si los hay)",
      "Análisis de comunicaciones y evidencia digital",
      "Vigilancia y seguimiento"
    ]
  },

  "239": {
    "titulo": "Asociación criminal (agravada)",
    "urlOficial": "/codigo-penal/index.html#articulo=239",
    "elementos": [
      "Asociación de tres o más personas",
      "Con la finalidad de cometer hechos punibles graves",
      "Dolo"
    ],
    "diligencias": [
      "Informe policial o de inteligencia sobre la estructura de la banda",
      "Testimonial de testigos y de miembros de la banda",
      "Análisis de comunicaciones y evidencia digital",
      "Vigilancia y seguimiento policial"
    ]
  },

  "240": {
    "titulo": "Omisión de aviso de un hecho punible",
    "urlOficial": "/codigo-penal/index.html#articulo=240",
    "elementos": [
      "Conocimiento de la comisión de un hecho punible",
      "Omisión de dar aviso a las autoridades",
      "Dolo o culpa (según el inciso)"
    ],
    "diligencias": [
      "Testimonial sobre el conocimiento del hecho",
      "Análisis de las circunstancias que permitían el aviso",
      "Documentación de la omisión (comunicaciones, etc.)"
    ]
  },

  "241": {
    "titulo": "Encubrimiento",
    "urlOficial": "/codigo-penal/index.html#articulo=241",
    "elementos": [
      "Ayuda al autor de un hecho punible para eludir la persecución penal",
      "Conductas como: ocultar al autor, ocultar pruebas, etc.",
      "Dolo"
    ],
    "diligencias": [
      "Testimonial de testigos",
      "Análisis de la evidencia digital (comunicaciones, transferencias)",
      "Informe policial sobre las acciones de encubrimiento",
      "Documentación de los bienes o pruebas ocultadas"
    ]
  },

  "242": {
    "titulo": "Testimonio falso",
    "urlOficial": "/codigo-penal/index.html#articulo=242",
    "elementos": [
      "Formulación de un testimonio falso",
      "Ante un tribunal u otro ente facultado para recibir testimonio jurado",
      "Dolo o culpa (según el inciso)"
    ],
    "diligencias": [
      "Transcripción del testimonio",
      "Testimonial de testigos y de peritos",
      "Análisis de la evidencia documental o digital",
      "Informe psicológico si es necesario"
    ]
  },

  "243": {
    "titulo": "Declaración falsa",
    "urlOficial": "/codigo-penal/index.html#articulo=243",
    "elementos": [
      "Presentación de una declaración jurada falsa",
      "Ante un ente facultado para recibirla",
      "Dolo"
    ],
    "diligencias": [
      "Documento de la declaración jurada",
      "Informe pericial documental o caligráfico",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "244": {
    "titulo": "Perjurio",
    "urlOficial": "/codigo-penal/index.html#articulo=244",
    "elementos": [
      "Falta a la verdad en una declaración jurada",
      "Ante un ente facultado",
      "Dolo"
    ],
    "diligencias": [
      "Documento de la declaración jurada",
      "Informe pericial documental",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "245": {
    "titulo": "Falsedad documental",
    "urlOficial": "/codigo-penal/index.html#articulo=245",
    "elementos": [
      "Alteración de un documento",
      "Con la intención de inducir a error",
      "Dolo"
    ],
    "diligencias": [
      "Documento original y presuntamente falso",
      "Informe pericial documental o caligráfico",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "246": {
    "titulo": "Falsedad ideológica",
    "urlOficial": "/codigo-penal/index.html#articulo=246",
    "elementos": [
      "Inserción de declaraciones falsas en un documento",
      "Con la intención de inducir a error",
      "Dolo"
    ],
    "diligencias": [
      "Documento original",
      "Informe pericial documental",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "247": {
    "titulo": "Falsedad en instrumento privado",
    "urlOficial": "/codigo-penal/index.html#articulo=247",
    "elementos": [
      "Alteración de un instrumento privado",
      "Con la intención de inducir a error",
      "Dolo"
    ],
    "diligencias": [
      "Documento original",
      "Informe pericial documental o caligráfico",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "248": {
    "titulo": "Alteración de datos relevantes para la prueba",
    "urlOficial": "/codigo-penal/index.html#articulo=248",
    "elementos": [
      "Alteración de datos relevantes para la prueba",
      "Con la intención de inducir a error en las relaciones jurídicas",
      "Dolo"
    ],
    "diligencias": [
      "Informe pericial informático sobre la alteración",
      "Acta de secuestro de los dispositivos o sistemas",
      "Testimonial de los responsables del sistema",
      "Análisis de logs y registros de acceso"
    ]
  },

  "249": {
    "titulo": "Equiparación para el procesamiento de datos",
    "urlOficial": "/codigo-penal/index.html#articulo=249",
    "elementos": [
      "Manipulación que perturbe un procesamiento de datos",
      "Equiparada a la inducción al error en las relaciones jurídicas",
      "Dolo"
    ],
    "diligencias": [
      "Informe pericial informático",
      "Análisis de los sistemas y datos afectados",
      "Testimonial de los responsables del sistema",
      "Evidencia digital"
    ]
  },

  "250": {
    "titulo": "Producción inmediata de documentos públicos de contenido falso",
    "urlOficial": "/codigo-penal/index.html#articulo=250",
    "elementos": [
      "Funcionario facultado para elaborar un documento público",
      "Certificación falsa de un hecho de relevancia jurídica",
      "Dolo"
    ],
    "diligencias": [
      "Documento público cuestionado",
      "Informe pericial documental",
      "Testimonial de testigos y del funcionario",
      "Análisis de la evidencia digital"
    ]
  },

  "251": {
    "titulo": "Producción mediata de documentos públicos de contenido falso",
    "urlOficial": "/codigo-penal/index.html#articulo=251",
    "elementos": [
      "Hacer dejar constancia falsa de declaraciones, actos o hechos",
      "En documentos, libros, archivos o registros públicos",
      "Dolo",
      "Intención de obtener un beneficio patrimonial o causar daño (agravante)"
    ],
    "diligencias": [
      "Documento público cuestionado",
      "Informe pericial documental",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "252": {
    "titulo": "Uso de documentos públicos de contenido falso",
    "urlOficial": "/codigo-penal/index.html#articulo=252",
    "elementos": [
      "Utilización de un documento público de contenido falso",
      "Con la intención de inducir a error",
      "Dolo"
    ],
    "diligencias": [
      "Documento público utilizado",
      "Informe pericial documental",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "253": {
    "titulo": "Destrucción o daño a documentos o señales",
    "urlOficial": "/codigo-penal/index.html#articulo=253",
    "elementos": [
      "Destrucción, daño, ocultación o supresión de un documento o señal",
      "Con la intención de perjudicar a otro",
      "Dolo"
    ],
    "diligencias": [
      "Acta de inspección ocular",
      "Informe pericial sobre el documento o señal dañada",
      "Testimonial de testigos",
      "Análisis de la evidencia digital"
    ]
  },

  "254": {
    "titulo": "Expedición de certificados de salud de contenido falso",
    "urlOficial": "/codigo-penal/index.html#articulo=254",
    "elementos": [
      "Expedición de un certificado de salud falso",
      "Por un médico u otro personal sanitario habilitado",
      "Dolo"
    ],
    "diligencias": [
      "Certificado de salud cuestionado",
      "Informe pericial médico",
      "Testimonial de testigos y del profesional",
      "Análisis de la evidencia documental"
    ]
  },

  "255": {
    "titulo": "Uso de certificados de salud de contenido falso",
    "urlOficial": "/codigo-penal/index.html#articulo=255",
    "elementos": [
      "Utilización de un certificado de salud falso",
      "Con la intención de inducir a error",
      "Dolo"
    ],
    "diligencias": [
      "Certificado de salud utilizado",
      "Informe pericial médico",
      "Testimonial de testigos",
      "Análisis de la evidencia documental"
    ]
  },

  "256": {
    "titulo": "Producción indebida de certificados de salud",
    "urlOficial": "/codigo-penal/index.html#articulo=256",
    "elementos": [
      "Producción de un certificado de salud sin la autorización correspondiente",
      "Dolo"
    ],
    "diligencias": [
      "Certificado de salud cuestionado",
      "Informe pericial médico",
      "Testimonial de testigos",
      "Análisis de la evidencia documental"
    ]
  },

  "257": {
    "titulo": "Expedición de certificados sobre méritos y servicios de contenido falso",
    "urlOficial": "/codigo-penal/index.html#articulo=257",
    "elementos": [
      "Expedición de un certificado falso sobre méritos o servicios",
      "Por un funcionario público",
      "Dolo"
    ],
    "diligencias": [
      "Certificado cuestionado",
      "Informe pericial documental",
      "Testimonial de testigos y del funcionario",
      "Análisis de la evidencia documental"
    ]
  },

  "258": {
    "titulo": "Abuso de documentos de identidad",
    "urlOficial": "/codigo-penal/index.html#articulo=258",
    "elementos": [
      "Uso de un documento de identidad ajeno",
      "Con la intención de inducir a error",
      "Dolo"
    ],
    "diligencias": [
      "Documento de identidad utilizado",
      "Informe pericial documental",
      "Testimonial de testigos y del titular del documento",
      "Análisis de la evidencia digital"
    ]
  },

  "259": {
    "titulo": "Sustracción de documentos de identidad",
    "urlOficial": "/codigo-penal/index.html#articulo=259",
    "elementos": [
      "Sustracción de un documento de identidad ajeno",
      "Dolo"
    ],
    "diligencias": [
      "Denuncia del titular del documento",
      "Testimonial de testigos",
      "Acta de inspección ocular",
      "Análisis de la evidencia digital"
    ]
  },

  "260": {
    "titulo": "Falsificación de documentos de identidad",
    "urlOficial": "/codigo-penal/index.html#articulo=260",
    "elementos": [
      "Falsificación de un documento de identidad",
      "Dolo"
    ],
    "diligencias": [
      "Documento de identidad cuestionado",
      "Informe pericial documental",
      "Testimonial de testigos",
      "Análisis de la evidencia documental"
    ]
  }
