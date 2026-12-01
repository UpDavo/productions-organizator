import type { Produccion } from "@/lib/rodaje";

/**
 * Producción cargada en la app. Para reutilizar con otra producción, reemplazar este objeto:
 * - reels en orden del Canva (la app los agrupa sola por "personas", respetando este orden dentro de cada grupo).
 * - numero: número que se muestra (ej. el del Canva). Si falta, se numera por posición.
 * - personas: quién está en set ("Hombre", "Mujer", "Modelo 1"…). Sin personas → se muestra "Reel N".
 * - looks: vestuario por persona (con foto opcional en /public) y líneas del guion.
 * Hablantes: HOOK, M, H, A (ambos), M1, M2, VO, CTA, ACC (acción).
 * Fuente: Canva "Navidad" (https://canva.link/50gd5goxlmsp0lk). Fotos recortadas del Canva en /public/outfits.
 */
export const PRODUCCION: Produccion = {
  "titulo": "Navidad · CH MODA",
  "reels": [
    {
      "id": "navidad-01",
      "numero": 1,
      "titulo": "5 outfits casuales navideños",
      "personas": [
        "Hombre",
        "Mujer"
      ],
      "desc": "5 outfits casuales para diferenciarte en los eventos navideños. Para hombre y mujer.",
      "edicion": "Transiciones sincronizadas entre ambos, planos de cuerpo completo, detalles de prendas y nombres de productos en pantalla.",
      "referencias": [
        "https://www.tiktok.com/@rome_store.pe/video/7583370480757804308"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Blusa Yulia marrón",
                  "foto": "/outfits/r01/blusa-yulia-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Si tu agenda de diciembre está llena de compromisos, pero tu clóset dice lo contrario, este video es para ti."
            ],
            [
              "M",
              "Diciembre llegó y, con él, las invitaciones a todas partes."
            ],
            [
              "H",
              "Y obviamente no vamos a llegar vestidos igual a todas las reuniones."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Aixa blanco",
                  "foto": "/outfits/r01/enterizo-aixa-blanco.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camiseta Kael rojo",
                  "foto": "/outfits/r01/camiseta-kael-rojo.jpg"
                },
                {
                  "nombre": "Pantalón gabardina Elzho champagne",
                  "foto": "/outfits/r01/pantalon-gabardina-elzho-reposicion-champagne.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Para un almuerzo navideño, un enterizo blanco es una opción fresca y elegante."
            ],
            [
              "H",
              "Y una camiseta roja con un pantalón champagne combina perfecto con la temporada."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Zuri mostaza",
                  "foto": "/outfits/r01/enterizo-zuri-mostaza.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/L Jaxon blanco",
                  "foto": "/outfits/r01/camisa-m-l-jaxon-blanco.jpg"
                },
                {
                  "nombre": "Pantalón Kapaz gabardina Kam azul marino",
                  "foto": "/outfits/r01/antalon-kapaz-gabardina-regular-kam-azul-marino.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si quieres salir de los colores tradicionales, prueba nuestro enterizo Zuri mostaza."
            ],
            [
              "H",
              "O una camisa blanca con pantalón azul marino. Una combinación que nunca falla."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek rojo",
                  "foto": "/outfits/r01/enterizo-ipek-rojo.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro marrón",
                  "foto": "/outfits/r01/camisa-m-c-tayro-marron.jpg"
                },
                {
                  "nombre": "Pantalón gabardina marrón",
                  "foto": "/outfits/r01/pantalon-gabardinamarron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Para una cena especial, un enterizo rojo que se robe todas las miradas."
            ],
            [
              "H",
              "Y los tonos tierra, que siempre te hacen ver bien vestido."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Marthyx verde oscuro",
                  "foto": "/outfits/r01/vestido-marthyx-verde-oscuro.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Milan champagne",
                  "foto": "/outfits/r01/camisa-m-c-milan-champagne.jpg"
                },
                {
                  "nombre": "Pantalón Kapaz gabardina Kam verde oscuro",
                  "foto": "/outfits/r01/pantalon-kapaz-gabardina-regular-kam-verde-oscuro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y si la invitación dice elegante, nuestro vestido Marthyx verde oscuro es el indicado."
            ],
            [
              "H",
              "Porque en diciembre sobran los motivos para vestir bien."
            ],
            [
              "A",
              "Encuentra tu próximo look navideño en CH MODA."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-02",
      "numero": 2,
      "titulo": "Vestido Norhi: 5 invitaciones, 1 vestido",
      "personas": [
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@empoderada_store/video/7710083976341245205"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Blusa Lesly marrón",
                  "foto": "/outfits/r02/blusa-lesly-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "¿Tienes una cena navideña y no sabes qué ponerte? Te voy a resolver cinco invitaciones con un solo vestido."
            ],
            [
              "M",
              "Este es nuestro vestido Norhi y, cuando veas todos sus colores, vas a entender por qué no me puedo decidir."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Norhi verde",
                  "foto": "/outfits/r02/vestido-norhi-verde.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "En verde, para ese almuerzo navideño con la familia."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Norhi marrón",
                  "foto": "/outfits/r02/vestido-norhi-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "En marrón, para una cena con tus amigas."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Norhi blanco",
                  "foto": "/outfits/r02/vestido-norhi-blanco.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "En blanco, para las que aman los looks frescos y elegantes."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Norhi champagne",
                  "foto": "/outfits/r02/vestido-norhi-champagne.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "En champagne, para una ocasión especial."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Norhi terracota",
                  "foto": "/outfits/r02/vestido-norhi-terracota.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y en terracota, para las que quieren salir de los colores tradicionales de Navidad."
            ],
            [
              "M",
              "Lo complicado no es encontrar tu vestido ideal… ¡es decidir en qué color llevártelo! ¿En qué color usarías nuestro Norhi?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-03",
      "numero": 3,
      "titulo": "Cómo empezar a encontrar tu estilo",
      "personas": [
        "Hombre",
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@fabiangaitangf/video/7705114676786482439"
      ],
      "looks": [
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Camiseta Kael blanco",
                  "foto": "/outfits/r03/camiseta-kael-blanco.jpg"
                },
                {
                  "nombre": "Bermuda Matiu gris ceniza",
                  "foto": "/outfits/r03/bermuda-matiu-gris-ceniza.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Este es el estilo que muchas personas quieren conseguir, pero nadie sabe por dónde empezar."
            ],
            [
              "H",
              "Y no, no necesitas tener veinte prendas ni gastar horas eligiendo qué ponerte."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Ivara blanco",
                  "foto": "/outfits/r03/vestido-ivara-blano.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/L Jaxon verde oscuro",
                  "foto": "/outfits/r03/camisa-m-l-jaxon-verde-oscuro.jpg"
                },
                {
                  "nombre": "Pantalón Kapaz gabardina Kam plomo oscuro",
                  "foto": "/outfits/r03/pantalon-kam-plomo-oscuro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Primero, elige prendas que tengan personalidad por sí solas, como nuestro vestido Ivara blanco."
            ],
            [
              "H",
              "Segundo, aprende a combinar colores como esta camisa verde oscuro y pantalón plomo, que es una excelente opción para empezar."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Marthyx rojo",
                  "foto": "/outfits/r03/vestido-marthyx-rojo.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro taupe",
                  "foto": "/outfits/r03/camisa-m-c-tayro-taupe.jpg"
                },
                {
                  "nombre": "Pantalón gabardina Elzho champagne",
                  "foto": "/outfits/r03/pantalon-gabardina-elzho-reposicion-champagne.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Tercero, atrévete a utilizar colores que destaquen, como este vestido Marthyx rojo."
            ],
            [
              "H",
              "Una camisa en tonos tierra con un pantalón champagne también puede elevar completamente tu look."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Jaxi terracota",
                  "foto": "/outfits/r03/vestido-jaxi-terracota.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Milan marrón",
                  "foto": "/outfits/r03/camisa-m-c-milan-marron.jpg"
                },
                {
                  "nombre": "Pantalón gabardina Elzho marrón",
                  "foto": "/outfits/r03/pantalon-gabardina-elzho-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y, por último, elige prendas que te hagan sentir segura. Este vestido Jaxi terracota es uno de mis favoritos."
            ],
            [
              "H",
              "Y esta infaltable camisa a rayas y pantalón del mismo tono, combinando perfecto."
            ],
            [
              "H",
              "Porque vestir bien no es cuestión de talla."
            ],
            [
              "M",
              "Es cuestión de encontrar tu estilo."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-04",
      "numero": 4,
      "titulo": "Vestidos para NO pasar desapercibida",
      "personas": [
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@daysinavarroc/video/7708410901535149333"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Conjunto Tinea palo rosa",
                  "foto": "/outfits/r04/conjunto-tinea-palo-rosa.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Estos son los vestidos que necesitas si tu plan para esta Navidad es NO pasar desapercibida."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Xira rojo",
                  "foto": "/outfits/r04/vestido-xira-rojo.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si quieres llegar y que todo el mundo pregunte de dónde es tu vestido, el Xira rojo es para ti."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Maxhy blanco",
                  "foto": "/outfits/r04/vestido-maxhy-blanco.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si eres más de una elegancia delicada, nuestro Maxhy blanco es una belleza."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Jaxi verde oscuro",
                  "foto": "/outfits/r04/vestido-jaxi-verde-oscuro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y si lo tuyo es verte sofisticada, el Jaxi verde oscuro tiene ese toque que hace que no necesites demasiados accesorios."
            ],
            [
              "M",
              "Tres vestidos, tres personalidades y una sola misión: verte espectacular esta Navidad. ¿Cuál sería tu elección?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-05",
      "numero": 5,
      "titulo": "Frase + baile (30 seg)",
      "personas": [
        "Mujer"
      ],
      "edicion": "Empezar con música emotiva navideña, interrumpirla con un efecto de sonido y pasar a una canción divertida. Texto final: «Santa, tú ya sabes dónde comprar».",
      "referencias": [
        "https://www.tiktok.com/@ayiahsoufi_/video/7704075812365962527",
        "https://www.tiktok.com/@ashleyguijt/video/7710637562162859286"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Cozu verde claro",
                  "foto": "/outfits/r05/vestido-cozu-verde-claro.jpg"
                },
                {
                  "nombre": "Vestido Maxhy borgoña",
                  "foto": "/outfits/r05/vestido-maxhy-borgona.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Lo único que quiero esta Navidad es amor, salud y felicidad para todos los míos…"
            ],
            [
              "ACC",
              "Pausa dramática. Mira a cámara."
            ],
            [
              "M",
              "Y bueno… unos cuantos vestiditos más de CH MODA tampoco estarían nada mal."
            ],
            [
              "ACC",
              "Comienza la música y el baile."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-06",
      "numero": 6,
      "titulo": "Hombre plus: camisas que no son negras",
      "personas": [
        "Hombre"
      ],
      "referencias": [
        "https://www.tiktok.com/@nelsonaguayoec/video/7668114375466650900"
      ],
      "looks": [
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro marrón",
                  "foto": "/outfits/r06/camisa-m-c-tayro-marron.jpg"
                },
                {
                  "nombre": "Pantalón claro"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Hermano, si eres talla grande y todas tus camisas son negras, tenemos que hablar."
            ],
            [
              "H",
              "Vestir bien siendo un hombre plus size no significa esconderte detrás de ropa enorme o utilizar siempre los mismos colores."
            ],
            [
              "H",
              "Por ejemplo, nuestra camisa Tayro marrón queda increíble con pantalones claros."
            ]
          ]
        },
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro verde claro",
                  "foto": "/outfits/r06/camisa-m-c-tayro-verde-claro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "H",
              "La verde clara es perfecta para un look fresco y relajado."
            ]
          ]
        },
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro taupe",
                  "foto": "/outfits/r06/camisa-m-c-tayro-taupe.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "H",
              "La taupe es de esas camisas que puedes combinar prácticamente con todo."
            ]
          ]
        },
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro azul marino",
                  "foto": "/outfits/r06/camisa-m-c-tairo-azul-marino.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "H",
              "Y la azul marino es una excelente alternativa cuando quieres verte más elegante sin recurrir al típico negro."
            ],
            [
              "H",
              "Mi recomendación: busca una camisa con un corte que te permita moverte cómodamente y que puedas combinar de diferentes maneras."
            ],
            [
              "H",
              "En CH MODA también hacemos moda pensando en nosotros, los hombres plus. ¿Cuál de estos colores agregarías a tu clóset?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-07",
      "numero": 7,
      "titulo": "Combinados (no igualitos) para Navidad",
      "personas": [
        "Hombre",
        "Mujer"
      ],
      "referencias": [],
      "looks": [
        {
          "w": [
            [
              "Ambos",
              [
                {
                  "nombre": "Ropa inicial (no especificada en Canva)"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Amor, ¿y si combinamos los outfits para la cena de Navidad?"
            ],
            [
              "H",
              "No, no, no. Yo no voy a andar vestido igualito a ti."
            ],
            [
              "M",
              "¿Y quién dijo igualitos? Dije COMBINADOS."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo short Mave marrón",
                  "foto": "/outfits/r07/enterizo-short-mave-marron.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Conjunto Riven champagne",
                  "foto": "/outfits/r07/conjunto-riven-champgane.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¿Ves? Tú con tu estilo, yo con el mío, pero nos vemos increíbles juntos."
            ],
            [
              "H",
              "Bueno… sí nos vemos bastante bien."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Zuri verde oscuro",
                  "foto": "/outfits/r07/enterizo-zuri-verde-oscuro.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/L Jaxon marrón",
                  "foto": "/outfits/r07/camisa-m-l-jaxon-marron.jpg"
                },
                {
                  "nombre": "Pantalón Kapaz gabardina Kam taupe",
                  "foto": "/outfits/r07/pantalon-kapaz-gabardina-regular-kam-taupe.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "H",
              "Amor, ¿y si también combinamos para Año Nuevo?"
            ],
            [
              "M",
              "¡AHORA SÍ, NO!"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-08",
      "numero": 8,
      "titulo": "Bermuda Matiu: 2 looks",
      "personas": [
        "Hombre"
      ],
      "referencias": [
        "https://www.tiktok.com/@nicolasacevedo.3c/video/7702504653937757470"
      ],
      "looks": [
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Bermuda Matiu champagne",
                  "foto": "/outfits/r08/bermuda-matiu-champagne.jpg"
                },
                {
                  "nombre": "Camiseta Kael verde oscuro",
                  "foto": "/outfits/r08/camiseta-kael-verde-oscuro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Si eres hombre plus y piensas que una bermuda solo sirve para ir a la playa, mira esto."
            ],
            [
              "H",
              "Esta es nuestra bermuda Matiu champagne y te voy a enseñar dos maneras de combinarla."
            ],
            [
              "H",
              "Primera opción: camiseta Kael verde oscuro. Un look relajado para un almuerzo, una salida con amigos o una reunión familiar."
            ]
          ]
        },
        {
          "w": [
            [
              "Hombre",
              [
                {
                  "nombre": "Bermuda Matiu champagne",
                  "foto": "/outfits/r08/bermuda-matiu-champagne.jpg"
                },
                {
                  "nombre": "Camisa M/C Milan marrón",
                  "foto": "/outfits/r08/camisa-m-c-milan-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "H",
              "Segunda opción: camisa Milan marrón. Con solo cambiar la parte de arriba, ya tienes un outfit mucho más arreglado."
            ],
            [
              "H",
              "¿El secreto? Elegir colores que combinen fácilmente y prendas que puedas utilizar en diferentes ocasiones."
            ],
            [
              "H",
              "Una bermuda, dos looks y cero complicaciones. ¿Eres más de camiseta o de camisa?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-09",
      "numero": 9,
      "titulo": "POV: un evento diferente cada día",
      "personas": [
        "Hombre",
        "Mujer"
      ],
      "desc": "POV: Es diciembre y tienes un evento diferente todos los días. Sin diálogo.",
      "edicion": "Texto final: «Para todos esos momentos que vas a recordar».",
      "verificar": true,
      "referencias": [
        "https://www.tiktok.com/@tgifridayscoventry/video/7445682948176629025"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Zuri rojo",
                  "foto": "/outfits/r09/enterizo-zuri-rojo.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Conjunto Riven azul marino",
                  "foto": "/outfits/r09/conjunto-riven-azul-marino.jpg"
                }
              ]
            ]
          ],
          "l": []
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Jaxi blanco",
                  "foto": "/outfits/r09/vestido-jaxi-blanco.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro verde claro",
                  "foto": "/outfits/r09/camisa-m-c-tayro-verde-claro.jpg"
                },
                {
                  "nombre": "Pantalón Kapaz gabardina Kam taupe",
                  "foto": "/outfits/r09/pantalon-kapaz-gabardina-regular-kam-taupe.jpg"
                }
              ]
            ]
          ],
          "l": []
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Ivara verde",
                  "foto": "/outfits/r09/vestido-ivara-verde.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/L Jaxon negro",
                  "foto": "/outfits/r09/camisa-m-l-jaxon-negro.jpg"
                },
                {
                  "nombre": "Pantalón Kam plomo claro",
                  "foto": "/outfits/r09/plomo-claro.jpg"
                }
              ]
            ]
          ],
          "l": []
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek palo rosa",
                  "foto": "/outfits/r09/enterizo-ipek-palo-rosa.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camiseta Kael marrón",
                  "foto": "/outfits/r09/camiseta-kael-marron.jpg"
                },
                {
                  "nombre": "Bermuda Matiu champagne",
                  "foto": "/outfits/r09/bermuda-matiu-champagne.jpg"
                }
              ]
            ]
          ],
          "l": []
        }
      ]
    },
    {
      "id": "navidad-10",
      "numero": 10,
      "titulo": "Cosas que solo entendemos los gorditos",
      "personas": [
        "Hombre",
        "Mujer"
      ],
      "verificar": true,
      "referencias": [
        "https://www.tiktok.com/@el.gollooo/video/7699203908211625237"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo short Farea champagne",
                  "foto": "/outfits/r10/enterizo-short-farea-champagne.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Conjunto Riven marrón",
                  "foto": "/outfits/r10/conjunto-riven-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Cosas que solo entendemos los gorditos y que ustedes todavía no comprenden."
            ],
            [
              "H",
              "Y que ya estamos cansados de escuchar…"
            ],
            [
              "M",
              "Que porque eres gordita tienes que vestirte con lo que te queda y no con lo que te gusta. ¿Perdón? Yo también quiero estar en tendencia."
            ],
            [
              "H",
              "Que tienes que vestirte de negro para verte más delgado."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Aixa verde",
                  "foto": "/outfits/r10/enterizo-aixa-verde.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Bermuda Matiu verde oscuro",
                  "foto": "/outfits/r10/bermuda-matiu-verde-oscuro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "O que no puedes usar estampados porque te hacen ver más grande. PUFF, solo miren el look."
            ],
            [
              "H",
              "Que mejor no compres ropa hasta que bajes de peso."
            ],
            [
              "M",
              "¡Como si tuviera que esperar a tener otro cuerpo para disfrutar mi vida!"
            ],
            [
              "H",
              "¿Y desde cuándo vestirse bien depende de una talla?"
            ],
            [
              "M",
              "¡Nosotros también queremos estar en tendencia, sentirnos cómodos y vernos espectaculares!"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-11",
      "numero": 11,
      "titulo": "¿Qué ponerse en Año Nuevo?",
      "personas": [
        "Hombre",
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@manuarroyo06/video/7710615112842759446"
      ],
      "looks": [
        {
          "w": [
            [
              "Ambos",
              [
                {
                  "nombre": "Ropa inicial (no especificada en Canva)"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Tengo una duda existencial. ¿Cómo hacen ustedes para decidir qué ponerse en Año Nuevo?"
            ],
            [
              "H",
              "Fácil. Yo me pongo lo que encuentro primero."
            ],
            [
              "M",
              "¡Por eso estamos aquí, para ayudarte!"
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Anya palo rosa",
                  "foto": "/outfits/r11/enterizo-anya-palo-rosa.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/C Tayro azul marino",
                  "foto": "/outfits/r11/camisa-m-c-tairo-azul-marino.jpg"
                },
                {
                  "nombre": "Pantalón marrón",
                  "foto": "/outfits/r11/marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si quieres empezar el año con un look relajado, pero arreglado, esta combinación es perfecta."
            ],
            [
              "H",
              "Y si quieres algo más elegante…"
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Marthyx verde oscuro",
                  "foto": "/outfits/r11/vestido-marthyx-verde-oscuro.jpg"
                }
              ]
            ],
            [
              "Hombre",
              [
                {
                  "nombre": "Camisa M/L Jaxon blanco",
                  "foto": "/outfits/r11/camisa-m-l-jaxon-blanco.jpg"
                },
                {
                  "nombre": "Pantalón plomo claro",
                  "foto": "/outfits/r11/plomo-claro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¡Este vestido! Porque si voy a despedir el año, lo voy a despedir bien vestida."
            ],
            [
              "H",
              "Y una camisa blanca siempre te salva. Combínala con un buen pantalón y listo."
            ],
            [
              "M",
              "Ya tenemos el outfit…"
            ],
            [
              "H",
              "Ahora solo nos falta cumplir los propósitos."
            ],
            [
              "ACC",
              "Ambos se miran y se ríen."
            ],
            [
              "CTA",
              "¿Ya tienes tu outfit para recibir el 2027?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-12",
      "numero": 12,
      "titulo": "Las chicas de CH MODA: favoritos",
      "personas": [
        "Modelo 1",
        "Modelo 2"
      ],
      "referencias": [
        "https://www.tiktok.com/@sorellasthebrand/video/7703149800232881430"
      ],
      "looks": [
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Vestido Marthyx terracota",
                  "foto": "/outfits/r12/vestido-marthyx-terracota.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Vestido Maxhy marrón",
                  "foto": "/outfits/r12/vestido-maxhy-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "A",
              "¡Somos las chicas de CH MODA y estos son nuestros outfits favoritos de la colección navideña!"
            ],
            [
              "M1",
              "Yo soy [nombre] y mi favorito es el Marthyx terracota. Porque si hay una fiesta, yo quiero llegar como protagonista."
            ],
            [
              "M2",
              "Yo soy [nombre] y me quedo con el Maxhy marrón. Elegante, femenino y perfecto para una cena especial."
            ]
          ]
        },
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Vestido Cozu azul",
                  "foto": "/outfits/r12/vestido-cozu-azul.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Vestido Xira blanco",
                  "foto": "/outfits/r12/vestido-xira-blanco.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M1",
              "Aunque este Cozu azul también está compitiendo por el primer lugar."
            ],
            [
              "M2",
              "Y yo cambio mi voto por el Xira blanco. ¡Es demasiado lindo!"
            ],
            [
              "M1",
              "Bueno, claramente no sabemos escoger."
            ],
            [
              "M2",
              "¡Pero para eso están ustedes!"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-13",
      "numero": 13,
      "titulo": "Permiso para sentirnos bonitas",
      "personas": [
        "Mujer"
      ],
      "desc": "Monólogo. Los cambios de look van en transiciones; el reparto del texto por look es sugerido.",
      "verificar": true,
      "referencias": [
        "https://www.tiktok.com/@soygabrielaifinanzas/video/7711515805845884166"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Outfit intro",
                  "foto": "/outfits/r13/intro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "¿En qué momento nos hicieron creer que teníamos que pedir permiso para sentirnos bonitas?"
            ],
            [
              "M",
              "Durante mucho tiempo, ser gordita era un tema del que nadie quería hablar. La ropa que encontrábamos era limitada y parecía que la única opción era intentar esconder nuestro cuerpo."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo short Farea marrón",
                  "foto": "/outfits/r13/enterizo-short-farea-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y crecimos escuchando consejos que nadie había pedido: no uses esto, no te pongas aquello, eso no es para tu talla."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek azul eléctrico",
                  "foto": "/outfits/r13/enterizo-ipek-azul-electrico.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Pero con el tiempo entendí algo: amarme no significa que tenga que sentirme perfecta todos los días. Significa que mi cuerpo merece respeto, cuidado y que puedo disfrutar mi vida tal como soy hoy."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Ivara borgoña",
                  "foto": "/outfits/r13/vestido-ivara-borgona.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "También significa poder usar ese estampado que me encanta, ese color que siempre quise probar o ese vestido que antes no me atrevía a ponerme."
            ],
            [
              "M",
              "Porque no tienes que esperar a tener otro cuerpo para empezar a quererte."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-14",
      "numero": 14,
      "titulo": "Si me hubiera dejado llevar…",
      "personas": [
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@coucoustudiomx/video/7711513085852372245"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "(Intro: ver Canva)"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si yo me hubiera dejado llevar por la opinión de los demás…"
            ],
            [
              "M",
              "Jamás me habría atrevido a usar un escote."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Anya champagne",
                  "foto": "/outfits/r14/enterizo-anya-champgane.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Nunca me habría puesto ese vestido que tanto me gustaba."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Jaxi terracota",
                  "foto": "/outfits/r14/vestido-jaxi-terracota.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y seguramente seguiría creyendo que la ropa corta no es para mí."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo short Mave rojo",
                  "foto": "/outfits/r14/enterizo-short-mave-rojo.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Menos mal que decidí escucharme a mí."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-15",
      "numero": 15,
      "titulo": "La policía de la moda plus size",
      "personas": [
        "Mujer"
      ],
      "edicion": "Texto final: «Menos opiniones, más outfits».",
      "referencias": [
        "https://www.tiktok.com/@hoydescubri/video/7711900809348336917"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Blusa Afree",
                  "foto": "/outfits/r15/blusa-afree.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Hoy vamos a escuchar los consejos de la policía de la moda plus size."
            ],
            [
              "VO",
              "No uses ropa ajustada."
            ],
            [
              "M",
              "Ah, bueno…"
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Anya marrón",
                  "foto": "/outfits/r15/enterizo-anya-marron.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "ACC",
              "Aparece con el enterizo Anya marrón."
            ],
            [
              "VO",
              "Tampoco deberías mostrar mucho las piernas."
            ],
            [
              "M",
              "Clarísimo."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo short Farea negro",
                  "foto": "/outfits/r15/enterizo-short-farea-negro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "ACC",
              "Aparece con el enterizo Farea negro."
            ],
            [
              "VO",
              "Y nada de llamar demasiado la atención."
            ],
            [
              "M",
              "¡Entendido, perfectamente!"
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Norhi terracota",
                  "foto": "/outfits/r15/vestido-norhi-terracota.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "ACC",
              "Aparece modelando el vestido Norhi terracota."
            ],
            [
              "VO",
              "¿Pero tú me estás escuchando?"
            ],
            [
              "M",
              "Sí, pero no te estoy haciendo caso."
            ],
            [
              "ACC",
              "Sonríe y continúa modelando."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-16",
      "numero": 16,
      "titulo": "Qué color usar para atraer el 2027",
      "personas": [
        "Mujer"
      ],
      "edicion": "Palabras animadas sobre cada look: NUEVOS COMIENZOS, SEGURIDAD, AMOR y PASIÓN. Efectos de brillo, confeti y música festiva.",
      "referencias": [
        "https://www.tiktok.com/@angel.asto/video/7588335925147471125"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek azul eléctrico",
                  "foto": "/outfits/r16/enterizo-ipek-azul-electrico.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Dime qué quieres atraer este 2027 y te digo de qué color deberías vestirte."
            ],
            [
              "M",
              "Si quieres un año lleno de oportunidades, cambios y nuevas aventuras, nuestro enterizo Ipek azul eléctrico."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek negro",
                  "foto": "/outfits/r16/enterizo-ipek-negro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si quieres elegancia, seguridad y dejar atrás todo el drama del 2026, el negro."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek palo rosa",
                  "foto": "/outfits/r16/enterizo-ipek-palo-rosa.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Si quieres amor, tranquilidad y que por fin te llegue alguien que sí valga la pena… palo rosa."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Ipek rojo",
                  "foto": "/outfits/r16/enterizo-ipek-rojo.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y si quieres pasión, intensidad y un año en el que definitivamente no pases desapercibida, rojo."
            ],
            [
              "M",
              "Aunque, para atraer todo eso junto… ¿será que me llevo los cuatro?"
            ],
            [
              "CTA",
              "¿Qué color vas a usar para recibir el 2027?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-17",
      "numero": 17,
      "titulo": "La historia de CH MODA (parte 1)",
      "personas": [
        "Mujer"
      ],
      "desc": "Monólogo a cámara. Sin prendas asignadas en Canva.",
      "referencias": [
        "https://www.tiktok.com/@milochequer/video/7709327054482738452"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "(Libre: no especificado en Canva)"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¿Ustedes creen que CH MODA nació con un plan de negocios, inversionistas y todo perfectamente organizado? ¡JA! Si supieran…"
            ],
            [
              "M",
              "Esta historia comienza con una mujer de un sector rural que decidió venir a Guayaquil a buscar nuevas oportunidades. ¿Ahorros? Cero. ¿Apoyo familiar? Tampoco. ¿Ganas de comerse el mundo? ¡Le sobraban!"
            ],
            [
              "M",
              "Y entre tantas posibilidades surgió una gran idea: vender ropa de tallas grandes. Porque, seamos sinceros, encontrar ropa bonita en tallas grandes antes era casi una misión imposible. ¡Y vestirse como señora de 80 años tampoco era la solución!"
            ],
            [
              "M",
              "En el camino cambiamos de nombre, nos fuimos formalizando y nos tocó estudiar. Cursos, congresos, ferias… ¡Porque las ganas de emprender venían de fábrica, pero el manual de instrucciones no!"
            ],
            [
              "M",
              "Y así, entre aprendizajes, errores y muchísima perseverancia, fuimos construyendo lo que hoy conocen como CH MODA."
            ],
            [
              "M",
              "Aunque, si les contáramos todo lo que pasó para llegar hasta aquí… ¡nos alcanza para una serie de Netflix!"
            ],
            [
              "M",
              "Pero no les vamos a contar todo el chisme hoy. Si quieren saber cómo continuó esta historia, déjennos su like y nos vemos en la segunda parte."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-18",
      "numero": 18,
      "titulo": "¿Todavía no conoces CH MODA?",
      "personas": [
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@thesmartroll/video/7708925901454576903"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Outfit intro",
                  "foto": "/outfits/r18/intro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¿Todavía no conoces CH MODA? Amiga, ¿en qué mundo estás viviendo?"
            ],
            [
              "M",
              "Somos una marca de moda plus size que diseña y confecciona sus propias colecciones con manos ecuatorianas, pensando en tu comodidad, en cada detalle y, sobre todo, en romper los estereotipos de la moda curvy."
            ],
            [
              "M",
              "¿No me crees? ¡Ven, que te muestro!"
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Conjunto Tinea",
                  "foto": "/outfits/r18/tinea.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¿Buscas algo fresco, cómodo y femenino? Este conjunto es perfecto para esos días en los que quieres verte arreglada sin complicarte demasiado."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Zuri taupe",
                  "foto": "/outfits/r18/enterizo-zuri-taupe.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¿No sabes qué ponerte? Un enterizo y problema resuelto. Una sola prenda, un look completo y, lo mejor, ¡tiene bolsillos!"
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo Aixa rojo",
                  "foto": "/outfits/r18/enterizo-aixa-rojo.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "¿Quieres robarte todas las miradas? Este enterizo rojo es perfecto para una salida con amigas, una cita o simplemente porque hoy te quieres sentir espectacular."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Marthyx negro",
                  "foto": "/outfits/r18/vestido-marthyx-negro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y si tienes un evento elegante… ¡prepárate para ser la protagonista! Porque las gorditas también usamos escotes, mostramos pierna y nos vemos fabulosas."
            ],
            [
              "M",
              "¿Viste? Aquí no tienes que conformarte con lo que te queda, puedes elegir lo que realmente te gusta."
            ],
            [
              "M",
              "Diseñamos, confeccionamos y creamos moda pensando en ti, en tus curvas y en tu estilo."
            ],
            [
              "M",
              "¡Esto es CH MODA! Moda ecuatoriana que rompe esquemas, no tus ganas de vestir bien."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-19",
      "numero": 19,
      "titulo": "Tendencias para empezar el 2027",
      "personas": [
        "Mujer"
      ],
      "referencias": [
        "https://www.tiktok.com/@mafevillanueva19/video/7575566133546208519"
      ],
      "looks": [
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "(Intro: ver Canva)"
                }
              ]
            ]
          ],
          "l": [
            [
              "HOOK",
              "Si quieres empezar el 2027 renovando tu estilo, guarda este video antes de salir de compras."
            ],
            [
              "M",
              "Te voy a enseñar cuatro propuestas de moda que puedes incorporar a tu clóset este nuevo año."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Cozu verde claro",
                  "foto": "/outfits/r19/vestido-cozu-verde-claro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Primero, los tonos naturales. Este vestido Cozu verde claro tiene ese toque fresco y femenino que puedes combinar fácilmente."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Enterizo short Mave blanco",
                  "foto": "/outfits/r19/enterizo-short-mave-blanco.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Segundo, los looks monocromáticos. Nuestro enterizo Mave blanco demuestra que no necesitas demasiados elementos para verte espectacular."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Xira marrón",
                  "foto": "/outfits/r19/vestido-xira-marron.jpg"
                },
                {
                  "nombre": "Accesorios dorados"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Tercero, los tonos tierra. Este vestido Xira marrón es ideal para crear un look sofisticado con accesorios dorados."
            ]
          ]
        },
        {
          "w": [
            [
              "Mujer",
              [
                {
                  "nombre": "Vestido Jaxi negro",
                  "foto": "/outfits/r19/vestido-jaxi-negro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M",
              "Y cuarto, los vestidos con drapeados y aberturas. Como nuestro Jaxi negro, perfecto para las que aman las prendas con personalidad."
            ],
            [
              "M",
              "Pero recuerda: no tienes que seguir todas las tendencias. Quédate con las que te hagan sentir tú."
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-20",
      "numero": 20,
      "titulo": "¿Team enterizo o team vestido?",
      "personas": [
        "Modelo 1",
        "Modelo 2"
      ],
      "referencias": [
        "https://www.tiktok.com/@leoobalys/video/7685413651930549537"
      ],
      "looks": [
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Outfit intro",
                  "foto": "/outfits/r20/intro-modelo-1.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Outfit intro",
                  "foto": "/outfits/r20/intro-modelo-2.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M1",
              "Amiga, no entiendo cómo puedes preferir un vestido antes que un enterizo."
            ],
            [
              "M2",
              "¡¿Perdón?! ¿Tú me estás hablando en serio?"
            ],
            [
              "M1",
              "A ver, déjame explicarte…"
            ]
          ]
        },
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Enterizo Anya champagne",
                  "foto": "/outfits/r20/enterizo-anya-champgane.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Vestido Jaxi blanco",
                  "foto": "/outfits/r20/vestido-jaxi-blanco.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M1",
              "Con mi enterizo Anya estoy cómoda, elegante y lista con una sola prenda. ¡No tengo que pensar en nada más!"
            ],
            [
              "M2",
              "¿Y tú crees que yo me demoré tres horas poniéndome este vestido? ¡Mírame, por favor!"
            ],
            [
              "ACC",
              "Modela exageradamente mientras su amiga se ríe."
            ]
          ]
        },
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Enterizo Anya palo rosa",
                  "foto": "/outfits/r20/enterizo-anya-palo-rosa.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Vestido Jaxi verde oscuro",
                  "foto": "/outfits/r20/vestido-jaxi-verde-oscuro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M1",
              "Además, puedo sentarme, bailar, moverme y hacer lo que me dé la gana."
            ],
            [
              "M2",
              "¡Ay, como si yo viniera con movilidad reducida!"
            ],
            [
              "ACC",
              "Ambas empiezan a bailar para demostrarlo."
            ]
          ]
        },
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Enterizo Anya negro",
                  "foto": "/outfits/r20/enterizo-anya-negro.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Vestido Jaxi negro",
                  "foto": "/outfits/r20/vestido-jaxi-negro.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M1",
              "Mira estos botones, este escote, la caída del pantalón… ¡Una belleza!"
            ],
            [
              "M2",
              "¿Y este recogido? ¿Y esta abertura? ¡La pierna, amiga, LA PIERNA!"
            ],
            [
              "ACC",
              "Posan exageradamente, intentando opacarse entre ellas."
            ]
          ]
        },
        {
          "w": [
            [
              "Modelo 1",
              [
                {
                  "nombre": "Enterizo Anya marrón",
                  "foto": "/outfits/r20/enterizo-anya-marron.jpg"
                }
              ]
            ],
            [
              "Modelo 2",
              [
                {
                  "nombre": "Vestido Jaxi terracota",
                  "foto": "/outfits/r20/vestido-jaxi-terracota.jpg"
                }
              ]
            ]
          ],
          "l": [
            [
              "M1",
              "Bueno, ya… tengo que admitir que ese vestido te queda espectacular."
            ],
            [
              "M2",
              "Y a ti ese enterizo te queda DIVINO. ¡Hasta te lo pediría prestado!"
            ],
            [
              "M1",
              "¡Prestado dice! Anda a comprarte el tuyo a CH MODA."
            ],
            [
              "ACC",
              "Ambas se ríen, se abrazan y modelan juntas. Cierre: ambas mirando a cámara."
            ],
            [
              "M1",
              "Bueno, nosotras ya defendimos nuestros favoritos…"
            ],
            [
              "M2",
              "Ahora te toca a ti. ¿Cuál te gustó más?"
            ],
            [
              "A",
              "¿Team enterizo o team vestido?"
            ]
          ]
        }
      ]
    },
    {
      "id": "navidad-21",
      "numero": 21,
      "titulo": "Guion extra: voz en off + modelos modelando",
      "personas": [
        "Voz en off"
      ],
      "desc": "Grabar la voz en off limpia (audio aparte) y tomas de modelos modelando como B-roll.",
      "referencias": [],
      "looks": [
        {
          "w": [
            [
              "Audio",
              [
                {
                  "nombre": "Micrófono / ambiente silencioso"
                }
              ]
            ]
          ],
          "l": [
            [
              "VO",
              "Quienes somos gorditos sabemos lo que significa entrar a una tienda, enamorarnos de una prenda y escuchar: «No tenemos en tu talla»."
            ],
            [
              "VO",
              "Sabemos lo que es acompañar a nuestros amigos de compras y terminar comprando solamente accesorios."
            ],
            [
              "VO",
              "Lo que es tener una invitación a una fiesta y, en lugar de emocionarnos, preocuparnos por encontrar algo que nos quede."
            ],
            [
              "VO",
              "Y muchas veces terminamos diciéndonos: «Cuando baje de peso, me voy a comprar esa ropa. Cuando baje de peso, me voy a tomar más fotos. Cuando baje de peso, me voy a sentir bonito»."
            ],
            [
              "VO",
              "Pero… ¿por qué poner nuestra vida en pausa?"
            ],
            [
              "VO",
              "Amar nuestro cuerpo no significa dejar de cuidar nuestra salud. Significa entender que también merecemos sentirnos bien durante el proceso."
            ],
            [
              "VO",
              "Y ese es uno de los motivos por los que existe CH MODA. Para que comprar ropa vuelva a ser una experiencia bonita, para que puedas elegir por gusto y no por obligación."
            ],
            [
              "VO",
              "Porque esta Navidad mereces salir en las fotos, disfrutar con tu familia, bailar con tus amigos y crear momentos para recordar."
            ],
            [
              "VO",
              "No cuando tengas otra talla. Hoy."
            ],
            [
              "VO",
              "No pospongas tus mejores momentos por una talla."
            ]
          ]
        },
        {
          "w": [
            [
              "Modelos",
              [
                {
                  "nombre": "Aprovechar outfits del día"
                }
              ]
            ]
          ],
          "l": [
            [
              "ACC",
              "Tomas de modelos modelando para cubrir la voz en off. Grabar al final de cada bloque con el outfit puesto."
            ]
          ]
        }
      ]
    }
  ]
};
