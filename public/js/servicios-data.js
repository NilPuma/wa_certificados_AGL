// ============================================================
// DATOS DE SERVICIOS - AGL INTEGRITY S.A.C.
// Contenido dinámico para el modal de servicios
// ============================================================

const serviciosData = {
  // ============================================================
  // 1. INTEGRIDAD MECÁNICA DE RECIPIENTES A PRESIÓN
  // ============================================================
  'integridad-recipientes-presion': {
    titulo: 'Integridad Mecánica de Recipientes a Presión',
    imagen: '/img/servicios/1.jpeg',
    posicionImagen: 'center 40%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el conjunto de inspecciones y evaluaciones que permiten conocer el estado real de un recipiente a presión durante todo su ciclo de vida, para confirmar que opera de forma segura, anticipar fallas y definir cuándo inspeccionarlo, repararlo o ajustar sus condiciones de operación.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Fabricación según ASME Sec. VIII:</strong> Verificamos el diseño, la soldadura, la examinación y la prueba de presión antes de la puesta en servicio.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Inspección en Servicio según API 510:</strong> Planificamos y ejecutamos inspecciones internas, externas y en operación, identificando los mecanismos de daño activos.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Cálculo de Vida Remanente y MAWP:</strong> A partir de la medición de espesores por ultrasonido, determinamos la velocidad de corrosión, la vida remanente y la presión máxima de trabajo admisible para definir los intervalos de inspección.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Reparaciones, Alteraciones y Recalificación:</strong> Definimos y verificamos reparaciones, alteraciones y cambios en condiciones de diseño conforme a API 510 y ASME PCC-2, de forma segura y trazable.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Oil &amp; Gas y GLP, Minería, Energía, Industria Química e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 2. INTEGRIDAD MECÁNICA DE TUBERÍAS INDUSTRIALES
  // ============================================================
  'integridad-tuberias-ductos': {
    titulo: 'Integridad Mecánica de Tuberías Industriales',
    imagen: '/img/servicios/2.jpeg',
    posicionImagen: 'center 35%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el conjunto de inspecciones y evaluaciones que permiten conocer el estado real de las tuberías de proceso y de servicios durante todo su ciclo de vida, para confirmar que operan de forma segura, anticipar fallas y definir cuándo inspeccionarlas, repararlas o ajustar sus condiciones de operación.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Fabricación y Montaje según ASME B31.3:</strong> Verificamos la soldadura, la examinación y la prueba de presión antes de la puesta en servicio.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Inspección en Servicio según API 570:</strong> Planificamos y ejecutamos inspecciones por circuitos, priorizando las zonas con mayor riesgo de corrosión.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Cálculo de Vida Remanente y MAWP:</strong> A partir de la medición de espesores por ultrasonido, determinamos la velocidad de corrosión, la vida remanente y la presión máxima de trabajo admisible para definir los intervalos de inspección.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Evaluación de Pérdida de Metal:</strong> Evaluamos zonas con corrosión localizada según API 579-1, sustentando decisiones de operación, reducción de presión o reparación.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Reparaciones y Alteraciones:</strong> Definimos y verificamos reparaciones conforme a API 570 y ASME PCC-2, de forma segura y trazable.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Oil &amp; Gas, Minería, Energía, Industria Química e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 3. ENSAYOS NO DESTRUCTIVOS CONVENCIONALES
  // ============================================================
  'ultrasonido-convencional': {
    titulo: 'Ensayos No Destructivos Convencionales',
    imagen: '/img/servicios/3.jpeg',
    posicionImagen: 'center 35%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué son?</h4>
      <p class="lh-lg nosotros-texto">Son técnicas de inspección que detectan discontinuidades superficiales e internas en soldaduras, componentes y equipos sin dañarlos, lo que permite anticipar fallas, verificar la calidad de fabricaciones y reparaciones, y programar el mantenimiento con información real del estado del equipo.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Ultrasonido Industrial (UT):</strong> Detectamos discontinuidades internas en soldaduras y materiales.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Medición de Espesores y Mapeo de Corrosión:</strong> Medimos espesores por ultrasonido en puntos y mallas definidas sobre el equipo, generando mapas de corrosión que muestran la pérdida de espesor y las zonas críticas.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Inspección Visual (VT):</strong> Evaluamos soldaduras y superficies para identificar discontinuidades, corrosión, deformaciones y defectos de fabricación.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Líquidos Penetrantes (PT):</strong> Detectamos discontinuidades abiertas a la superficie, como fisuras y porosidades, en materiales no porosos.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Partículas Magnéticas (MT):</strong> Detectamos discontinuidades superficiales y cercanas a la superficie en materiales ferromagnéticos, como fisuras en soldaduras y zonas sometidas a fatiga.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Radiografía Industrial (RT):</strong> Obtenemos imágenes del interior de soldaduras y componentes para detectar porosidades, inclusiones, falta de fusión y otras discontinuidades internas.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Informe de Resultados:</strong> Entregamos informes elaborados por personal certificado, con registro fotográfico, ubicación de las indicaciones y su aceptación o rechazo según el código de referencia del proyecto.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Oil &amp; Gas, Minería, Energía, Industria Química e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 4. ENSAYOS NO DESTRUCTIVOS AVANZADOS
  // ============================================================
  'ultrasonido-avanzado': {
    titulo: 'Ensayos No Destructivos Avanzados',
    imagen: '/img/servicios/4.jpeg',
    posicionImagen: 'center 40%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué son?</h4>
      <p class="lh-lg nosotros-texto">Son técnicas de inspección de mayor alcance y precisión que los ensayos convencionales: permiten detectar, dimensionar y monitorear discontinuidades con registro digital, reduciendo los tiempos de inspección y, en muchos casos, sin detener la operación del equipo.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Ultrasonido Phased Array (PAUT):</strong> Inspeccionamos soldaduras y componentes con múltiples ángulos en un solo barrido, obteniendo imágenes del interior del material y mapas de corrosión con registro digital.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Difracción de Tiempo de Vuelo (TOFD):</strong> Detectamos fisuras en soldaduras y dimensionamos su altura con alta precisión, usualmente usada en soldadura por termofusión.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Termografía Infrarroja (IR):</strong> Detectamos sin contacto y en operación anomalías térmicas en equipos, aislamientos, refractarios e instalaciones eléctricas.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Informe de Resultados:</strong> Entregamos informes con imágenes y registros digitales, ubicación y dimensionamiento de las indicaciones, y su evaluación según el código de referencia del proyecto.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Oil &amp; Gas, Minería, Energía, Industria Química e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 5. PRUEBAS DE HERMETICIDAD Y PRESIÓN
  // ============================================================
  'prueba-hermeticidad': {
    titulo: 'Pruebas de Hermeticidad y Presión',
    imagen: '/img/servicios/5.jpeg',
    posicionImagen: 'center 40%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué son?</h4>
      <p class="lh-lg nosotros-texto">Son pruebas que verifican que un equipo puede contener su producto sin fugas (hermeticidad o estanqueidad) y soportar la presión para la que fue diseñado, confirmando que está apto para operar o para volver al servicio después de una reparación.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Prueba de Hermeticidad:</strong> Verificamos la ausencia de fugas en tanques, recipientes y tuberías mediante presurización con aire o gas inerte, según ASME Secc. V art. 10.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Hermeticidad de Cisternas de Materiales Peligrosos:</strong> Realizamos la prueba de hermeticidad en cisternas de combustibles y productos químicos, conforme a NFPA 385 y EN 12972.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Prueba Hidrostática:</strong> Verificamos la resistencia y la hermeticidad de recipientes, tanques y tuberías a la presión de prueba establecida por su código de diseño, con registro de presión y tiempo de sostenimiento.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Informe de Resultados:</strong> Entregamos informes con los parámetros de prueba, los equipos calibrados utilizados, registro fotográfico y resultado conforme o no conforme.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Transporte de Materiales Peligrosos, Oil &amp; Gas, GLP, Minería, Industria Química e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 6. LAVADO INDUSTRIAL
  // ============================================================
  'limpieza-industrial': {
    titulo: 'Lavado Industrial',
    imagen: '/img/servicios/6.jpeg',
    posicionImagen: 'center 40%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el servicio de limpieza de cisternas, tanques, equipos y componentes industriales para retirar residuos de producto, sedimentos y contaminantes, dejándolos aptos para inspección, mantenimiento, reparación o cambio de producto.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Proceso de Lavado Semiautomatizado:</strong> Contamos con un proceso semiautomatizado de lavado a alta presión que reduce los tiempos de servicio y garantiza una limpieza uniforme y repetible en cada activo.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Inspección por Videoscopía:</strong> En zonas de difícil acceso, como válvulas de descarga, líneas y compartimentos, incluimos inspección visual remota por videoscopía para verificar la limpieza y detectar residuos u obstrucciones.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Informe de Lavado:</strong> Entregamos un registro del servicio con evidencia fotográfica y de videoscopía de la condición final del activo, como sustento para su inspección, mantenimiento o cambio de producto.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Transporte de Materiales Peligrosos, Oil &amp; Gas, Minería, Industria Química e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 7. CALIFICACIÓN DE PROCEDIMIENTOS Y SOLDADORES (HOMOLOGACIÓN)
  // ============================================================
  'calificacion-procedimientos-soldadores': {
    titulo: 'Calificación de Procedimientos y Soldadores (Homologación)',
    imagen: '/img/servicios/7.jpeg',
    posicionImagen: 'center 45%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">La calificación de procedimientos y soldadores, conocida en la industria como homologación, demuestra que un procedimiento de soldadura produce uniones con las propiedades requeridas y que el soldador tiene la habilidad para ejecutarlas, según códigos como ASME Sec. IX, AWS D1.1 o API 1104.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Procedimientos de Soldadura (WPS/PQR):</strong> Elaboramos la especificación del procedimiento de soldadura (WPS) y la calificamos mediante ensayos mecánicos, documentando los resultados en el registro de calificación del procedimiento (PQR).
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Pruebas de Calificación de Soldadores:</strong> Supervisamos la ejecución de las probetas en la posición, el proceso y el material que requiere el cliente o el proyecto.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Evaluación de Probetas:</strong> Evaluamos las probetas mediante inspección visual y ensayos destructivos o no destructivos, según lo exija el código aplicable.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Registro de Calificación del Soldador (WPQ):</strong> Emitimos el registro de calificación del soldador, conocido como certificado de homologación, con los rangos de posición, espesor y material calificados.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Metalmecánica, Minería, Oil &amp; Gas, Construcción e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 8. REPARACIÓN Y MANTENIMIENTO INDUSTRIAL
  // ============================================================
  'mantenimiento-reparaciones': {
    titulo: 'Reparación y Mantenimiento Industrial',
    imagen: '/img/servicios/8.jpeg',
    posicionImagen: 'center 50%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el servicio de mantenimiento preventivo y correctivo de estructuras, equipos y componentes industriales, con reparaciones ejecutadas bajo los lineamientos de ASME PCC-2, orientado a restablecer su condición operativa y prolongar su vida útil.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Mantenimiento Preventivo:</strong> Ejecutamos actividades programadas de revisión, ajuste y reemplazo de componentes para reducir las paradas no planificadas.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Mantenimiento Correctivo:</strong> Atendemos fallas y daños en equipos y componentes, restableciendo su funcionamiento en el menor tiempo posible.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Reparaciones por Soldadura:</strong> Realizamos reparaciones, refuerzos y modificaciones por soldadura, con control de calidad en cada intervención.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Reparaciones con Material Compuesto:</strong> Reforzamos tuberías y equipos con pérdida de espesor o fugas mediante envolturas de fibra y resina, sin trabajos en caliente y, en muchos casos, sin detener la operación.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Control de Calidad:</strong> Verificamos cada trabajo mediante ensayos no destructivos, entregando un registro de la intervención realizada.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Metalmecánica, Minería, Oil &amp; Gas, Energía e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 9. GRANALLADO, EPOXICADO E INSPECCIÓN DE RECUBRIMIENTOS
  // ============================================================
  'inspeccion-recubrimientos': {
    titulo: 'Granallado, Epoxicado e Inspección de Recubrimientos',
    imagen: '/img/servicios/9.jpeg',
    posicionImagen: 'center 50%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el servicio integral de preparación de superficies, aplicación e inspección de sistemas de recubrimiento para la protección anticorrosiva de estructuras metálicas, equipos, etc., según la especificación del fabricante o del cliente.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Granallado:</strong> Preparamos la superficie mediante limpieza abrasiva hasta el grado especificado, obteniendo el perfil de anclaje requerido por el recubrimiento.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Aplicación de Recubrimientos Epóxicos:</strong> Aplicamos sistemas epóxicos en superficies interiores y exteriores, seleccionados según el material, el producto en contacto y las condiciones de servicio.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Control de Calidad durante la Aplicación:</strong> Verificamos las condiciones ambientales, la preparación de superficie y cada capa aplicada, midiendo espesores de película seca según SSPC-PA 2 y evaluando adherencia y ausencia de defectos.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Inspección de Recubrimientos en Servicio:</strong> Evaluamos la condición de recubrimientos en operación, incluidos los aplicados por terceros, identificando ampollamiento, desprendimiento, agrietamiento y corrosión para definir su mantenimiento o reparación.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Informe de Resultados:</strong> Emitimos informes técnicos con mediciones, registro fotográfico y evaluación de conformidad respecto a la especificación aplicable.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Metalmecánica, Oil &amp; Gas, Minería e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 10. MEMORIAS DE CÁLCULO ESTRUCTURAL
  // ============================================================
  'memorias-calculo-estructural': {
    titulo: 'Memorias de Cálculo Estructural',
    imagen: '/img/servicios/10.jpeg',
    posicionImagen: 'center 50%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el servicio de cálculo estructural que verifica técnicamente estructuras y sistemas industriales, asegurando que soporten de forma segura las cargas a las que estarán sometidos.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Estructuras Metálicas:</strong> Calculamos plataformas, escaleras, barandas y estructuras de acero.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Líneas de Vida y Puntos de Anclaje:</strong> Calculamos y verificamos sistemas de protección contra caídas.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Jaulas Antivuelco:</strong> Verificamos la resistencia de estructuras antivuelco para vehículos y equipos.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Elementos de Izaje:</strong> Calculamos orejas de izaje, vigas de levante y accesorios de izaje.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Soportes y Bases:</strong> Calculamos soportes y bases para tuberías y equipos industriales.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Minería, Oil &amp; Gas, Construcción, Metalmecánica e Industria en general.
      </div>
    `
  },

  // ============================================================
  // 11. RECUPERACIÓN Y MANTENIMIENTO DE CUCHARONES
  // ============================================================
  'recuperacion-mantenimiento-cucharones': {
    titulo: 'Recuperación y Mantenimiento de Cucharones',
    imagen: '/img/servicios/11.jpeg',
    posicionImagen: 'center 35%',
    contenido: `

      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Es el servicio de fabricación, reparación y protección contra el desgaste de cucharones para excavadoras, cargadores frontales y retroexcavadoras, orientado a prolongar su vida útil y reducir las paradas de los equipos.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Fabricación de Cucharones:</strong> Fabricamos cucharones nuevos según las dimensiones y la aplicación de cada equipo.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Recuperación de Cucharones:</strong> Reconstruimos cucharones desgastados o dañados, reemplazando planchas, laterales, cuchillas, adaptadores y refuerzos estructurales.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Recargue Duro (Hardfacing):</strong> Aplicamos soldadura de alta dureza en cuadrícula, cordones o puntos sobre las zonas de mayor desgaste, aumentando la resistencia a la abrasión y al impacto.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Blindaje Antidesgaste:</strong> Instalamos planchas, barras y botones antidesgaste en el piso, los laterales y el labio del cucharón.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Recuperación de Alojamientos de Pines:</strong> Reparamos orejas y alojamientos de pines desgastados para restablecer el ajuste del cucharón con el equipo.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Control de Calidad:</strong> Verificamos las uniones soldadas mediante ensayos no destructivos antes de la entrega.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Minería, Construcción, Canteras y Movimiento de Tierras.
      </div>
    `
  },

  // ============================================================
  // 12. ASESORAMIENTO NORMATIVO
  // ============================================================
  'asesoramiento-normativo': {
    titulo: 'Asesoramiento Normativo',
    imagen: '/img/servicios/12.jpg',
    posicionImagen: 'center 50%',
    contenido: `
      <h4 class="mb-3 titulo-seccion--principal">¿Qué es?</h4>
      <p class="lh-lg nosotros-texto">Asesoramos a nuestros clientes en la identificación y aplicación de las normas que rigen su proyecto o activo, en cualquier etapa: diseño, fabricación, puesta en marcha, operación, mantenimiento o reparación. Trabajamos con códigos y normas internacionales como ASME, API, AWS, NFPA, ASTM, ISO y AMPP (NACE/SSPC), además de la normativa nacional aplicable.</p>

      <h5 class="mt-4 mb-3 titulo-seccion">Áreas de Especialización:</h5>
      <ul class="list-unstyled">
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Identificación de Normativa Aplicable:</strong> Determinamos los códigos y normas que corresponden según el tipo de activo, su servicio y la etapa del proyecto.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Diseño, Fabricación y Puesta en Marcha:</strong> Orientamos sobre los requisitos de ASME, API y AWS para asegurar la conformidad desde el inicio del proyecto.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Inspección, Mantenimiento y Reparación:</strong> Definimos los criterios de API 510, API 570 y ASME PCC-2 para estructurar programas de integridad y reparaciones conformes.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Seguridad y Protección contra Incendios:</strong> Orientamos en el cumplimiento de los requisitos NFPA para instalaciones de almacenamiento y manejo de combustibles.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Revisión Documentaria:</strong> Evaluamos procedimientos, calificaciones de soldadura (WPS/PQR), dossiers de calidad e informes técnicos frente a los requisitos normativos.
          </div>
        </li>
        <li class="mb-3 d-flex">
          <i class="bi bi-check-circle-fill text-success me-3 mt-1"></i>
          <div>
            <strong>Cumplimiento Regulatorio Nacional:</strong> Alineamos sus activos y operaciones con la normativa peruana vigente, preparándolos para auditorías y fiscalizaciones.
          </div>
        </li>
      </ul>

      <div class="alert alert-servicio-info mt-4" role="alert">
        <i class="bi bi-info-circle me-2"></i>
        <strong>Sectores atendidos:</strong> Hidrocarburos, Minero, Transporte de Materiales Peligrosos, Energético, Químico e Industrial.
      </div>
    `
  }
};