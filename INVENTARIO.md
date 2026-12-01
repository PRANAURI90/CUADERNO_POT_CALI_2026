# Inventario de recuperación del cuaderno — propuesta 2026

La unidad de control es el componente original (apartado, figura, tabla, simulador o archivo), no la mera existencia de un capítulo. Los dos chats no se recuperaron como transcripciones completas: se dispone de los apartados visibles de la conversación, referencias recuperadas del historial y archivos originales. No se certifica migración literal al 100%.

## Revisión por capítulo

| Capítulo | Recuperado en esta edición | Aún pendiente de cotejo o recuperación |
|---|---|---|
| 01 Soporte | Modelo art. 12–13; EEP/EEC; nueve corredores; sección territorial; clasificación y expansión; visor real clasificación; esquemas conectividad y secuencia | Texto literal completo de primer chat; geometrías oficiales EED y protección; sketch original de capas seleccionables exacto |
| 02 Socioeconomía | Prototipo HTML original íntegro; CSV barrial completo; JSON normalizado 346 registros; CSV 22 comunas; atlas vectorial real con predominio y porcentajes; tablas, gráfico, selector por comuna y búsqueda barrial | PNG originales como archivos binarios en repositorio; unión validada con barrios 2026; texto literal completo de primer chat |
| 03 Transformación | Tabla modalidades; mapa GeoJSON tratamientos 102 entidades; visor redensificación; matrices exploratorias y denominadores; formas de actuación, cesiones; gráficos | PNG original binario; verificar superficies sobre GDB original; texto y todos los esquemas originales |
| 04 Intensidad | Tablas ICI/ICA; IO vs IC; volumetría, C3/C4, restricciones; modelador ICI/ICA/ICP e ICT; EPA; aportes; intensidad ponderada y distribución relativa; comparaciones arquitectónicas | Cotejo literal de todos los párrafos y formas exactas de cada SVG; validar matriz territorial |
| 05 Economía | Cargas, beneficios, cesiones, aportes y plusvalía; PGHAB; transferencia; VIS/VIP; sustitución; comparaciones financieras; esquemas propiedad, cargas, captura y VIP | Reproducción exacta de todos los diagramas originales, cuadros y texto; revisar exenciones y alcance de liquidación |
| 06 Inversión | Costos por escala/política, proyectos, PUI, RUTA, Mariano Ramos, coronas, equipamientos, curva financiera, simulador distribución, visor planes e instrumentos | Mapa oficial CG-24; georreferenciación de cada intervención y presupuesto; texto e ilustraciones exactos; verificar cuarta corona |
| 07 Seguridad | Mapa comunal corregido reconstruido; visores ACA/ACR, AHDI y tratamientos; multiamenaza, fenómenos, Jarillón, franjas, cuenca, sismo, reasentamiento, estudios, escorrentía y restricción de área útil; selector AHDI; comparación socioeconómica | Capa completa de amenaza, riesgo categorizado, microzonificación, protección, intersecciones definitivas; PNG binario original y reproducción literal de todos los esquemas |
| Síntesis | Tensiones del modelo | Cotejo de texto y sketch maestro original |

## Archivos originales recuperados

- `archivo/modelo-estratos-original.html`: contenido íntegro de la versión HTML original. Es un archivo histórico que conserva sus dependencias originales y mecanismo de carga manual; el atlas principal es independiente.
- `data/estratos-barrios-2015.csv`: fuente de estratificación por barrio, 369 registros (346 con código y 23 agregados).
- `data/estratos-barrios-2015.json`: los 346 registros normalizados del prototipo.
- `data/estratos-comunas-2015.csv`: 22 comunas, 41.421 lados clasificados.
- `data/comunas-svg.js`: reconstrucción vectorial de límites reales del shapefile pdt_dpa_comunas.zip, simplificación de 65 m.
- GeoJSON copiados del repositorio de origen: clasificación (7), tratamientos (102), redensificación (5), planes parciales (42), instrumentos (107), condición de amenaza (759), condición de riesgo (526), asentamientos (258). Son geometrías simplificadas, no certificación de cartografía normativa.

## Imágenes originales localizadas

1. mapa_comunas_cali_estratos_2015_corregido.png — reconstruido en atlas interactivo.
2. estadistica_estratos_por_comuna_cali_2015.png — datos y gráfico reconstruidos.
3. cali_tratamientos_2026_mapa.png — capa y visor recuperados.
4. cali_2026_riesgo_comunas_norte.png — mapa reconstruido en atlas con norte correcto.
5. mapa_esquematico_modelo_ocupacion_cali_pot2026.png — referencia histórica conceptual, no cartografía SIG. No debe utilizarse como evidencia geográfica.

Se excluyen de las figuras principales las versiones erróneas o preliminares del mapa de estratos y del símbolo de norte del mapa de riesgo. No se han transferido los binarios PNG originales: la conexión devuelve referencias de imagen, no bytes; las reconstrucciones no son copias pixel a pixel.

## Validación pendiente

- Prueba integral de navegador y cotejo literal con los dos chats originales.
- Distinguir datos oficiales, cálculos exploratorios, ejemplos y preguntas críticas.
- Validar identificación de barrios antes de cruzar: Prados del Limonar aparece con código 1794 en CSV histórico; no sustituir automáticamente por otro código.
- No confundir ACA/ACR con zonificación de amenaza ni riesgo categorizado.
- No presentar presupuestos por estrato, intersecciones prediales ni impactos sobre hogares sin fuente y método verificables.
- No modificar POT_CALI_2: las copias efectuadas son lecturas del repositorio de origen y escrituras en el repositorio independiente.


## Auditoría del 1 de diciembre de 2026 — prioridad: esquemas preexistentes

No se hizo una nueva espacialización ni se recalcularon intersecciones. Se retiraron los visores adicionales de la revisión y se preservaron las matrices originales del observatorio como soporte documental (clasificación y perímetro 2014–2026, transiciones de tratamientos y actividad, cruces exploratorios ya calculados de ACA/ACR y microzonas). El índice visual enlaza directamente los esquemas y talleres existentes por capítulo, sin sustituirlos por cartografía.

| Capítulo | Esquemas y talleres identificados en el código actual |
|---|---|
| 01 | Sección oeste–este; conectividad EEP/EEC; secuencia de expansión |
| 02 | Prototipo HTML original íntegro; mapa y estadística de estratos por comuna; consulta barrial |
| 03 | Operaciones morfológicas; actuación predial / Plan Manzana / Plan Parcial |
| 04 | Igual IC y distintas volumetrías; IO frente a IC; restricciones de altura; ICI/ICA/ICP; cesión adicional; transferencia ICT |
| 05 | Cesiones y propiedad; cargas generales y locales; área privada de vocación pública; captura de valor; VIP e ICA |
| 06 | Tiempos de infraestructura y transformación; perfil vial RUTA; equipamientos multifuncionales; ejercicio de inversión |
| 07 | Amenaza y exposición; fenómenos físicos; concurrencia multiamenaza; Jarillón; franjas; cuenca; respuesta sísmica; escorrentía; AHDI; reasentamiento y recuperación; composición socioeconómica |

Los 22 esquemas estáticos y 10 talleres identificados en los archivos JS actuales son reproducciones o reconstrucciones salvo el prototipo histórico explícitamente conservado. La biblioteca identifica el ZIP original (1.082.530 bytes), el SVG download(2).svg y los PNG corregidos, pero sus archivos binarios no pudieron materializarse en esta sesión. No se certifica recuperación literal de todos los esquemas ni de todos los mensajes. Los resultados de riesgo por barrio pendientes no se sustituyen por nuevas estimaciones. Sin cambios al repositorio del observatorio POT_CALI_2.

## Ampliación pedagógica — 1 de diciembre de 2026

Se incorporó `laminas-pedagogicas.js`: 22 tarjetas SVG explicativas (3 por capítulo, 4 en socioeconomía), un gráfico interactivo con la matriz recuperada de 10 tratamientos, selección de denominador (por tratamiento, por grupo dentro de la matriz, o hectáreas), índices ponderados a partir de la misma matriz y un esquema de síntesis. Las miniaturas conceptuales inspiradas en la captura aportada no representan geografías reales. No se ejecutaron nuevos cruces espaciales. El código pasó prueba de sintaxis y ejecución con DOM simulado; queda pendiente prueba visual integral en navegador y cotejo con todos los originales. Los 113 componentes del inventario conversacional no se declaran recuperados íntegramente; las láminas nuevas son reconstrucciones pedagógicas, no recuperación literal de todos los gráficos.
