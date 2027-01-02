import PortalPage from './PortalPage'
import { useState, type FormEvent } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Clock3, ClipboardList,
  Globe2, Menu, PackageSearch, Search, ShieldCheck, Truck, X
} from 'lucide-react'


const sectorCatalogs = [
  { id: 'mineria', name: 'Minería e industria', tag: 'INDUSTRIA', description: 'Consumibles para operación, mantenimiento y protección del personal.', products: [['Guantes de nitrilo negros','Guantes desechables para tareas de limpieza, manejo y operación.'],['Guantes de trabajo','Alternativas para actividades de mantenimiento y trabajo general.'],['Lentes de protección','Protección visual para áreas de trabajo.'],['Consumibles de limpieza industrial','Artículos de uso frecuente para limpieza de instalaciones y equipos.'],['Cintas y cinchos','Materiales de sujeción, organización y mantenimiento.']]},
  { id: 'restaurantes', name: 'Restaurantes y cafeterías', tag: 'ALIMENTOS', description: 'Artículos de uso constante para preparación, servicio y entrega.', products: [['Vasos y tapas','Desechables para bebidas frías o calientes, según presentación.'],['Contenedores y domos','Envases para preparación, conservación y entrega de alimentos.'],['Bolsas para empaque','Opciones para pedidos y servicio para llevar.'],['Servilletas','Consumibles de papel para servicio.'],['Papel antigrasa','Papel para envolver y presentar alimentos.'],['Guantes desechables','Guantes para tareas de preparación y servicio.']]},
  { id: 'limpieza', name: 'Limpieza y mantenimiento', tag: 'MANTENIMIENTO', description: 'Consumibles para conservar espacios, equipos y áreas de trabajo.', products: [['Paños de microfibra','Paños reutilizables para limpieza de superficies.'],['Fibras y esponjas','Consumibles para limpieza de superficies y utensilios.'],['Bolsas para residuos','Bolsas para recolección y manejo de residuos.'],['Atomizadores y dispensadores','Artículos para aplicación y distribución de soluciones.'],['Trapeadores y accesorios','Artículos para limpieza de pisos y áreas comunes.'],['Guantes de limpieza','Opciones para tareas de limpieza y mantenimiento.']]},
  { id: 'esteticas', name: 'Estéticas y salones', tag: 'CUIDADO PERSONAL', description: 'Consumibles para servicios de belleza y atención personal.', products: [['Limas','Accesorios desechables para manicure y pedicure.'],['Algodón','Consumible para limpieza y aplicación de productos.'],['Guantes y cubrebocas','Artículos desechables para el trabajo diario.'],['Bandas y gorros','Accesorios para servicios de estética.'],['Cepillos y capas','Artículos auxiliares para corte y peinado.'],['Toallas','Opciones para uso en servicios y atención.']]},
  { id: 'comercios', name: 'Comercios y tiendas', tag: 'COMERCIO', description: 'Materiales que facilitan el empaque, etiquetado y operación diaria.', products: [['Rollos térmicos','Papel para terminales, cajas y sistemas de punto de venta.'],['Etiquetas','Para identificación, organización y operación.'],['Cinta adhesiva','Para cerrado de paquetes y tareas de embalaje.'],['Bolsas','Para entrega, almacenamiento y presentación de productos.'],['Película stretch','Material para envolver y asegurar mercancía.'],['Papel y marcadores','Consumibles de apoyo para comercios y almacenes.']]},
  { id: 'talleres', name: 'Talleres y servicios', tag: 'SERVICIOS', description: 'Artículos de consumo frecuente para talleres y pequeños negocios.', products: [['Cinchos plásticos','Sujetadores para organización y fijación de materiales.'],['Cinta aislante','Cinta para trabajos generales de instalación y mantenimiento.'],['Guantes y paños','Artículos de protección y limpieza para el trabajo diario.'],['Abrasivos y lijas','Consumibles para preparación y acabado de superficies.'],['Bridas','Elementos de sujeción para instalaciones y mantenimiento.'],['Cinta de teflón','Cinta selladora para conexiones roscadas.']]}
]

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué hacemos', href: '#soluciones' },
  { label: 'Sectores y catálogo', href: '#catalogo' },
  { label: 'Cómo funciona', href: '#proceso' },
  { label: 'Nosotros', href: '#nosotros' },
]

function productSlug(name: string) {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function ProductDetailPage({ sector, product, index }: { sector: (typeof sectorCatalogs)[number], product: string[], index: number }) {
  const [showDetails, setShowDetails] = useState(false)
  const [showQuoteInfo, setShowQuoteInfo] = useState(false)
  const productName = product[0]
  const description = product[1]
  const quoteUrl = `/?producto=${encodeURIComponent(productName)}&sector=${encodeURIComponent(sector.name)}#solicitud`
  const specificationItems = [
    ['Material', 'Se confirma según el uso y la alternativa disponible.'],
    ['Medidas y dimensiones', 'Se definen de acuerdo con los requerimientos del cliente.'],
    ['Presentación y empaque', 'Se confirman según proveedor y volumen solicitado.'],
    ['Color o variante', 'Sujeto a las opciones disponibles para cotización.'],
  ]

  return (
    <div className="site-shell catalog-page-shell">
      <div className="topline"><div className="container topline-inner"><span>Abastecimiento inteligente para empresas</span><span className="topline-note">GRUPO VALLAREN · FICHA DE PRODUCTO</span></div></div>
      <header className="header"><div className="container nav-wrap"><a className="brand" href="/" aria-label="Grupo Vallaren, inicio"><img src="/logo-vallaren.svg" alt="Grupo Vallaren" /></a><nav className="catalog-page-nav"><a href={`/catalogo/${sector.id}`}>Volver al catálogo</a><a href={quoteUrl} className="nav-cta">Cotizar producto <ArrowUpRight size={16} /></a></nav></div></header>
      <main>
        <section className="catalog-page-hero product-detail-hero"><div className="container">
          <a className="catalog-back-link" href={`/catalogo/${sector.id}`}><ArrowRight size={15} /> Volver a {sector.name}</a>
          <div className="eyebrow">GRUPO VALLAREN · {sector.tag}</div>
          <div className="product-detail-heading"><div><span className="product-detail-index">PRODUCTO {String(index + 1).padStart(2, '0')}</span><h1>{productName}</h1><p>{description}</p></div><span className="catalog-page-tag">COTIZACIÓN BAJO SOLICITUD</span></div>
        </div></section>
        <section className="product-detail-section"><div className="container product-detail-layout">
          <div className="product-detail-main">
            <div className="product-detail-image"><div className="product-image-placeholder"><PackageSearch size={44} /><span>Fotografía original pendiente de integrar</span></div><small>IMAGEN DE PRODUCTO</small></div>
            <div className="product-detail-description"><span className="product-detail-kicker">DESCRIPCIÓN</span><h2>Una solución de suministro para tu operación.</h2><p>{description} En Grupo Vallaren podemos revisar alternativas de abastecimiento de acuerdo con la cantidad, el uso y las características que necesites.</p></div>
            <div className="product-specification-panel"><div className="product-panel-heading"><div><span className="product-detail-kicker">INFORMACIÓN TÉCNICA</span><h2>Características por definir</h2></div><button type="button" className="product-expand-button" onClick={() => setShowDetails(!showDetails)}>{showDetails ? 'Ocultar' : 'Ver detalles'} <ArrowDown size={15} /></button></div><p className="product-panel-intro">Para ofrecerte una opción adecuada, confirmaremos estos datos durante la cotización:</p><div className="product-specification-grid">{specificationItems.map(([label, value]) => <div className="product-specification-item" key={label}><span>{label}</span><p>{showDetails ? value : 'A confirmar en cotización'}</p></div>)}</div></div>
          </div>
          <aside className="product-detail-aside">
            <div className="product-quote-card"><span className="product-detail-kicker">SOLICITA INFORMACIÓN</span><h2>¿Este es el producto que buscas?</h2><p>Cuéntanos cuánto necesitas y qué características debe cumplir. Prepararemos una propuesta de acuerdo con tu solicitud.</p><a className="button button-primary product-quote-button" href={quoteUrl}>Solicitar cotización <ArrowUpRight size={17} /></a><div className="product-quote-meta"><span><Clock3 size={16} /> Propuesta objetivo: 2 a 3 días hábiles</span><span><ShieldCheck size={16} /> Compra directamente con Vallaren</span></div></div>
            <div className="product-quote-card product-quote-secondary"><span className="product-detail-kicker">¿NECESITAS ALGO ESPECÍFICO?</span><h3>Cuéntanos tus requisitos.</h3><p>Podemos buscar otras presentaciones, materiales o alternativas, incluso si no aparecen en esta ficha.</p><button type="button" className="product-text-button" onClick={() => setShowQuoteInfo(!showQuoteInfo)}>{showQuoteInfo ? 'Cerrar información' : '¿Qué datos conviene compartir?'} <ArrowDown size={14} /></button>{showQuoteInfo && <ul className="product-info-list"><li>Cantidad aproximada y frecuencia de compra.</li><li>Medidas, material o presentación deseada.</li><li>Ciudad o lugar de entrega.</li><li>Fotografía o referencia, si cuentas con ella.</li></ul>}</div>
          </aside>
        </div></section>
        <section className="product-related-section"><div className="container"><div className="product-related-heading"><div><span className="product-detail-kicker">MISMO SECTOR</span><h2>Otros productos de {sector.name}</h2></div><a href={`/catalogo/${sector.id}`}>Ver catálogo completo <ArrowUpRight size={15} /></a></div><div className="product-related-grid">{sector.products.filter(item => item[0] !== productName).slice(0,3).map(item => <a className="product-related-card" href={`/producto/${sector.id}/${productSlug(item[0])}`} key={item[0]}><span>{sector.tag}</span><strong>{item[0]}</strong><small>Consultar ficha <ArrowUpRight size={13} /></small></a>)}</div></div></section>
      </main>
      <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} Grupo Vallaren. Todos los derechos reservados.</span><a href="/">Volver al inicio</a></div></footer>
    </div>
  )
}

function CatalogSectorPage({ sector }: { sector: (typeof sectorCatalogs)[number] }) {
  const sectorIndex = sectorCatalogs.findIndex(item => item.id === sector.id) + 1
  return (
    <div className="site-shell catalog-page-shell">
      <div className="topline"><div className="container topline-inner"><span>Abastecimiento inteligente para empresas</span><span className="topline-note">GRUPO VALLAREN · CATÁLOGO COMERCIAL</span></div></div>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="/" aria-label="Grupo Vallaren, inicio"><img src="/logo-vallaren.svg" alt="Grupo Vallaren" /></a>
          <nav className="catalog-page-nav"><a href="/#catalogo">Todos los sectores</a><a href="/#solicitud" className="nav-cta">Solicitar producto <ArrowUpRight size={16} /></a></nav>
        </div>
      </header>
      <main className="catalog-document">
        <section className="catalog-page-hero">
          <div className="container">
            <a className="catalog-back-link" href="/#catalogo"><ArrowRight size={15} /> Volver a sectores y catálogos</a>
            <div className="catalog-document-heading">
              <div className="catalog-document-number">{String(sectorIndex).padStart(2, '0')}</div>
              <div className="catalog-document-title"><span>GRUPO VALLAREN · CATÁLOGO DE PRODUCTOS</span><h1>{sector.name}</h1><p>{sector.description}</p></div>
              <div className="catalog-document-tag">{sector.tag}</div>
            </div>
            <div className="catalog-document-meta"><span>SELECCIÓN DE PRODUCTOS</span><span>{String(sector.products.length).padStart(2, '0')} PRODUCTOS</span></div>
          </div>
        </section>
        <section className="catalog-products-section">
          <div className="container">
            <div className="catalog-products-grid">
              {sector.products.map(([name, description], index) => (
                <article className="catalog-product-card" key={name}>
                  <a className="catalog-product-image" href={`/producto/${sector.id}/${productSlug(name)}`} aria-label={`Ver ficha de ${name}`}>
                    <span className="catalog-image-pending"><PackageSearch size={27} /><small>Fotografía del producto</small></span>
                    <b className="catalog-product-code">{String(sectorIndex).padStart(2, '0')}{String(index + 1).padStart(2, '0')}</b>
                  </a>
                  <div className="catalog-product-copy">
                    <h2>{name}</h2>
                    <p>{description}</p>
                    <div className="catalog-product-data">
                      <div><span><PackageSearch size={14} /> PRESENTACIÓN</span><strong>Por confirmar</strong></div>
                      <div><span><span className="catalog-price-symbol">$</span> PRECIO</span><strong>Cotizar</strong></div>
                      <div><span><ClipboardList size={14} /> CANTIDAD</span><strong>Según solicitud</strong></div>
                      <div><span><Clock3 size={14} /> DISPONIBILIDAD</span><strong>Por confirmar</strong></div>
                    </div>
                    <div className="catalog-product-actions"><a href={`/producto/${sector.id}/${productSlug(name)}`} className="catalog-product-detail">Ver ficha <ArrowUpRight size={15} /></a><a href={`/?producto=${encodeURIComponent(name)}&sector=${encodeURIComponent(sector.name)}#solicitud`} className="catalog-product-quote">Cotizar <ArrowUpRight size={15} /></a></div>
                  </div>
                </article>
              ))}
            </div>
            <div className="catalog-page-notice"><strong>Información comercial:</strong> Esta selección es una muestra de líneas de suministro. Presentaciones, materiales, especificaciones, cantidades, disponibilidad y precios se confirman mediante cotización.</div>
            <div className="catalog-page-custom"><div><span className="eyebrow">¿BUSCAS ALGO DIFERENTE?</span><h2>También podemos encontrarlo.</h2><p>Si necesitas un producto que no aparece aquí, cuéntanos qué estás buscando y prepararemos una propuesta.</p></div><a className="button button-primary" href="/#solicitud">Solicitar otro producto <ArrowRight size={18} /></a></div>
            <div className="catalog-sector-switch"><span>EXPLORA OTROS SECTORES</span><div>{sectorCatalogs.filter(item => item.id !== sector.id).map(item => <a key={item.id} href={`/catalogo/${item.id}`}>{item.name} <ArrowUpRight size={13} /></a>)}</div></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="container footer-bottom"><span>© {new Date().getFullYear()} Grupo Vallaren. Todos los derechos reservados.</span><a href="/">Volver al inicio</a></div></footer>
    </div>
  )
}

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formNotice, setFormNotice] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(() => new URLSearchParams(window.location.search).get('producto') ?? '')
  const [selectedSector, setSelectedSector] = useState(() => new URLSearchParams(window.location.search).get('sector') ?? '')
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  function handlePrototypeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormNotice(true)
  }

  return (
    <div className="site-shell">
      <div className="topline">
        <div className="container topline-inner">
          <span>Abastecimiento inteligente para empresas</span>
          <span className="topline-note"><Globe2 size={14} /> Conectamos oportunidades, acercamos soluciones</span>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio" aria-label="Grupo Vallaren, inicio">
            <img src="/logo-vallaren.svg" alt="Grupo Vallaren" />
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a href="/acceso" onClick={() => setMenuOpen(false)}>Administración</a>
            <a className="nav-cta" href="#solicitud" onClick={() => setMenuOpen(false)}>Solicitar producto <ArrowUpRight size={16} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-pattern" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span /> ABASTECIMIENTO Y CONEXIÓN COMERCIAL</div>
              <h1>Lo que tu negocio necesita, <em>más cerca.</em></h1>
              <p className="hero-lead">Encontramos productos, buscamos proveedores y acercamos oportunidades de compra para que tu empresa pueda concentrarse en crecer.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#solicitud">Dinos qué necesitas <ArrowRight size={18} /></a>
                <a className="button button-quiet" href="#proceso">Conoce cómo funciona <ArrowDown size={17} /></a>
              </div>
              <div className="hero-promise">
                <Clock3 size={17} />
                <span><strong>En 2 a 3 días hábiles</strong> buscamos presentarte una propuesta de cotización.</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Ilustración conceptual de abastecimiento">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="visual-center">
                <img className="visual-mark" src="/logo-mark.svg" alt="Símbolo de Grupo Vallaren" />
                <span>GRUPO<br /><strong>VALLAREN</strong></span>
              </div>
              <div className="float-card float-card-top"><span className="float-icon"><PackageSearch size={20} /></span><span><b>Buscamos</b><small>La mejor alternativa</small></span></div>
              <div className="float-card float-card-bottom"><span className="float-icon"><CheckCircle2 size={20} /></span><span><b>Conectamos</b><small>Tu necesidad con soluciones</small></span></div>
              <div className="visual-dot dot-one" /><div className="visual-dot dot-two" />
            </div>
          </div>
          <div className="hero-bottom-line" />
        </section>

        <section className="value-strip">
          <div className="container value-grid">
            <div><span className="value-number">01</span><span><b>Una sola conversación</b><small>Nos dices qué estás buscando.</small></span></div>
            <div><span className="value-number">02</span><span><b>Opciones para comparar</b><small>Investigamos y negociamos.</small></span></div>
            <div><span className="value-number">03</span><span><b>Compra con nosotros</b><small>Te presentamos nuestra propuesta.</small></span></div>
          </div>
        </section>

        <section className="section solutions-section" id="soluciones">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow">QUÉ HACEMOS</div><h2>Una forma más sencilla de <em>abastecerte.</em></h2></div>
              <p>No necesitas conocer fabricantes ni recorrer decenas de distribuidores. Cuéntanos qué necesita tu negocio y nosotros nos encargamos de buscar alternativas.</p>
            </div>
            <div className="solution-grid">
              <article className="solution-card featured">
                <div className="card-icon"><Search size={23} /></div>
                <span className="card-kicker">SERVICIO PRINCIPAL</span>
                <h3>Búsqueda de productos bajo demanda</h3>
                <p>¿No encuentras lo que necesitas? Investigamos opciones, características, cantidades y condiciones para prepararte una propuesta.</p>
                <a href="#solicitud">Solicitar una búsqueda <ArrowUpRight size={17} /></a>
                <div className="card-watermark">01</div>
              </article>
              <article className="solution-card">
                <div className="card-icon"><PackageSearch size={23} /></div>
                <span className="card-kicker">CATÁLOGO COMERCIAL</span>
                <h3>Productos para tu operación</h3>
                <p>Explora una muestra de suministros y consumibles que pueden ayudar a mantener tu operación en marcha.</p>
                <a href="#catalogo">Explorar muestra comercial <ArrowUpRight size={17} /></a>
                <div className="card-watermark">02</div>
              </article>
              <article className="solution-card">
                <div className="card-icon"><Globe2 size={23} /></div>
                <span className="card-kicker">ABASTECIMIENTO</span>
                <h3>Conexión con proveedores</h3>
                <p>Acercamos alternativas de suministro nacionales e internacionales, coordinando la compra a través de Grupo Vallaren.</p>
                <a href="#proceso">Conoce el proceso <ArrowUpRight size={17} /></a>
                <div className="card-watermark">03</div>
              </article>
            </div>
          </div>
        </section>


        <section className="section catalog-section" id="catalogo">
          <div className="container">
            <div className="catalog-intro">
              <div><div className="eyebrow">CATÁLOGO COMERCIAL · POR SECTOR</div><h2>Encuentra lo que necesita <em>tu negocio.</em></h2></div>
              <p>Selecciona el sector de tu negocio para explorar su catálogo de productos. Si necesitas algo que no aparece, también podemos buscarlo.</p>
            </div>
            <div className="catalog-grid">
              {sectorCatalogs.map((sector, index) => (
                <article className={`catalog-card catalog-${sector.id}`} key={sector.id}>
                  <div className="catalog-card-top"><span className="catalog-number">{String(index + 1).padStart(2, '0')}</span><span className="catalog-tag">{sector.tag}</span></div>
                  <div className="catalog-symbol"><PackageSearch size={25} /></div>
                  <h3>{sector.name}</h3><p>{sector.description}</p>
                  <span className="catalog-item-count">{sector.products.length} líneas de producto</span>
                  <a className="catalog-open-button" href={`/catalogo/${sector.id}`}>Abrir catálogo <ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
            <div className="catalog-footnote"><span>IMPORTANTE</span> Los productos se muestran como referencia comercial. No representan inventario confirmado. Presentaciones, especificaciones, cantidades y precios se validan mediante cotización.</div>
            <div className="catalog-custom">
              <div><span className="eyebrow">¿NO ENCUENTRAS LO QUE BUSCAS?</span><h3>Lo buscamos por ti.</h3><p>Cuéntanos qué producto necesitas, aunque no aparezca en estos catálogos. Investigamos alternativas y te presentamos una propuesta.</p></div>
              <a className="button button-primary" href="#solicitud">Solicitar un producto <ArrowRight size={18} /></a>
            </div>
          </div>

        </section>

        <section className="process-section" id="proceso">
          <div className="container process-layout">
            <div className="process-intro">
              <div className="eyebrow eyebrow-light">ASÍ DE SENCILLO</div>
              <h2>De tu necesidad a una propuesta <em>concreta.</em></h2>
              <p>Queremos simplificar el proceso de encontrar y comprar productos para tu empresa. Tú nos explicas qué buscas; nosotros hacemos el trabajo de investigación.</p>
              <a className="button button-light" href="#solicitud">Empezar una solicitud <ArrowRight size={18} /></a>
            </div>
            <div className="process-steps">
              <div className="process-step"><span className="step-index">01</span><div><h3>Cuéntanos qué necesitas</h3><p>Comparte el producto, cantidad, características y lugar de entrega.</p></div><Search /></div>
              <div className="process-step"><span className="step-index">02</span><div><h3>Buscamos alternativas</h3><p>Revisamos proveedores, disponibilidad, costos y condiciones de compra.</p></div><Globe2 /></div>
              <div className="process-step"><span className="step-index">03</span><div><h3>Recibe nuestra propuesta</h3><p>En un plazo objetivo de 2 a 3 días hábiles te compartimos precio y condiciones.</p></div><Clock3 /></div>
              <div className="process-step"><span className="step-index">04</span><div><h3>Compra directamente con Vallaren</h3><p>Si aceptas la propuesta, coordinamos contigo los siguientes pasos de la operación.</p></div><Truck /></div>
            </div>
          </div>
        </section>

        <section className="section why-section" id="nosotros">
          <div className="container why-grid">
            <div className="why-visual">
              <div className="why-visual-inner"><img className="why-symbol" src="/logo-mark.svg" alt="Símbolo de Grupo Vallaren" /><span>CONEXIÓN QUE<br /><strong>GENERA VALOR</strong></span></div>
              <div className="why-caption">GRUPO VALLAREN <span>·</span> ABASTECIMIENTO</div>
            </div>
            <div className="why-copy">
              <div className="eyebrow">NUESTRA VISIÓN</div>
              <h2>Que encontrar proveedores no sea una barrera para <em>crecer.</em></h2>
              <p>En Grupo Vallaren queremos acercar oportunidades de abastecimiento a pequeños y medianos negocios. Creemos que acceder a alternativas competitivas no debería depender de tener una gran estructura de compras o contactos internacionales.</p>
              <p>Por eso buscamos, comparamos y presentamos soluciones de suministro de forma clara, con un solo equipo acompañando el proceso comercial.</p>
              <div className="trust-points"><span><ShieldCheck size={18} /> Atención directa</span><span><CheckCircle2 size={18} /> Propuestas claras</span></div>
            </div>
          </div>
        </section>

        <section className="request-section" id="solicitud">
          <div className="container request-layout">
            <div className="request-copy">
              <div className="eyebrow eyebrow-light">EMPECEMOS POR LO QUE NECESITAS</div>
              <h2>¿Qué está buscando <em>tu negocio?</em></h2>
              <p>Cuéntanos qué producto necesitas. Entre más detalles nos compartas, mejor podremos investigar opciones y preparar una cotización.</p>
              <div className="request-note"><Clock3 size={19} /><span><b>Tiempo objetivo de respuesta: 2 a 3 días hábiles.</b><small>El plazo corresponde a la preparación de una propuesta, no al tiempo de entrega del producto.</small></span></div>
            </div>
            <form className="request-form" onSubmit={handlePrototypeSubmit}>
              <div className="form-heading"><span>01 / NUEVA SOLICITUD</span><h3>Describe lo que necesitas</h3></div>
              <label>Producto o material<input required value={selectedProduct} onChange={(event) => setSelectedProduct(event.target.value)} placeholder="Ej. Bolsas de basura industriales" /></label>
              <label>Sector o tipo de negocio<select value={selectedSector} onChange={(event) => setSelectedSector(event.target.value)}><option value="">Seleccionar sector (opcional)</option>{sectorCatalogs.map((sector) => <option key={sector.id} value={sector.name}>{sector.name}</option>)}<option value="Otro">Otro</option></select></label>
              <div className="form-row">
                <label>Cantidad aproximada<input required placeholder="Ej. 10,000 piezas" /></label>
                <label>Unidad de medida<select defaultValue=""><option value="" disabled>Seleccionar</option><option>Piezas</option><option>Cajas</option><option>Paquetes</option><option>Kilogramos</option><option>Litros</option><option>Otra</option></select></label>
              </div>
              <label>Características o especificaciones<textarea required rows={3} placeholder="Medidas, material, presentación, uso, marca de referencia..." /></label>
              <label className="form-file-field">Fotografías o documentos de referencia <input type="file" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" onChange={(event) => setSelectedFiles(Array.from(event.target.files ?? []))} /><small>Adjunta imágenes, fichas técnicas o documentos que ayuden a identificar el producto.</small></label>
              {selectedFiles.length > 0 && <ul className="selected-file-list">{selectedFiles.map((file, index) => <li key={file.name + index}>{file.name} <span>{Math.max(1, Math.round(file.size / 1024))} KB</span></li>)}</ul>}
              <label>Ciudad o lugar de entrega<input required placeholder="Ej. Zacatecas, Zacatecas" /></label>
              <div className="form-row">
                <label>Nombre<input required placeholder="Tu nombre" /></label>
                <label>Empresa<input placeholder="Nombre de tu negocio" /></label>
              </div>
              <div className="form-row">
                <label>Correo electrónico<input type="email" required placeholder="nombre@empresa.com" /></label>
                <label>Teléfono / WhatsApp<input required type="tel" placeholder="Tu número de contacto" /></label>
              </div>
              <button className="button button-primary form-submit" type="submit">Preparar solicitud <ArrowRight size={18} /></button>
              {formNotice && <p className="prototype-notice" role="status">La solicitud está preparada en esta demostración, pero todavía no se ha enviado. El envío, almacenamiento de datos y archivos se habilitarán al conectar el sistema seguro de recepción de Grupo Vallaren.</p>}
              <small className="form-legal">Este formulario todavía no transmite ni almacena tus datos o archivos. Antes de recibir solicitudes reales incorporaremos el aviso de privacidad y el envío seguro.</small>
            </form>
          </div>
        </section>

        <section className="closing-cta">
          <div className="container closing-inner"><div><span>GRUPO VALLAREN</span><h2>Tu negocio necesita soluciones. <em>Nosotros las buscamos.</em></h2></div><a className="button button-primary" href="#solicitud">Hablemos de tu próximo pedido <ArrowRight size={18} /></a></div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand"><img src="/logo-vallaren.svg" alt="Grupo Vallaren" /><p>Conectamos empresas con nuevas oportunidades de abastecimiento.</p></div>
          <div><span className="footer-title">EXPLORA</span><a href="#soluciones">Qué hacemos</a><a href="#catalogo">Sectores y catálogo</a><a href="#proceso">Cómo funciona</a><a href="#nosotros">Nosotros</a></div>
          <div><span className="footer-title">CONTACTO</span><span>Canales de contacto próximamente</span><span>Atención comercial</span></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Grupo Vallaren. Todos los derechos reservados.</span><span>Abastecimiento · Conexión · Oportunidades</span></div>
      </footer>
    </div>
  )
}

function App() {
  if (window.location.pathname.replace(/\\/$/, '') === '/acceso') return <PortalPage />
  const productMatch = window.location.pathname.match(/^\/producto\/([^/]+)\/([^/]+)\/?$/)
  if (productMatch) {
    const sector = sectorCatalogs.find((item) => item.id === productMatch[1])
    const productIndex = sector?.products.findIndex((item) => productSlug(item[0]) === productMatch[2]) ?? -1
    if (sector && productIndex >= 0) return <ProductDetailPage sector={sector} product={sector.products[productIndex]} index={productIndex} />
    return <main className="catalog-not-found"><h1>Producto no encontrado</h1><a href="/#catalogo">Volver a los sectores</a></main>
  }
  const catalogMatch = window.location.pathname.match(/^\/catalogo\/([^/]+)\/?$/)
  if (catalogMatch) {
    const sector = sectorCatalogs.find((item) => item.id === catalogMatch[1])
    if (sector) return <CatalogSectorPage sector={sector} />
    return <main className="catalog-not-found"><h1>Catálogo no encontrado</h1><a href="/#catalogo">Volver a los sectores</a></main>
  }
  return <HomePage />
}

export default App