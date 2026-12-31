import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Clock3,
  Globe2, Menu, PackageSearch, Search, ShieldCheck, Truck, X
} from 'lucide-react'

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué hacemos', href: '#soluciones' },
  { label: 'Cómo funciona', href: '#proceso' },
  { label: 'Nosotros', href: '#nosotros' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formNotice, setFormNotice] = useState(false)

  function handlePrototypeSubmit(event: React.FormEvent<HTMLFormElement>) {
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
                <div className="visual-mark">V</div>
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
                <p>Un espacio para conocer las líneas de productos que Grupo Vallaren incorpora y ofrece a sus clientes.</p>
                <span className="coming-soon">Catálogo en preparación</span>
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
              <div className="why-visual-inner"><div className="why-symbol">V</div><span>CONEXIÓN QUE<br /><strong>GENERA VALOR</strong></span></div>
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
              <label>Producto o material<input required placeholder="Ej. Bolsas de basura industriales" /></label>
              <div className="form-row">
                <label>Cantidad aproximada<input required placeholder="Ej. 10,000 piezas" /></label>
                <label>Unidad de medida<select defaultValue=""><option value="" disabled>Seleccionar</option><option>Piezas</option><option>Cajas</option><option>Paquetes</option><option>Kilogramos</option><option>Litros</option><option>Otra</option></select></label>
              </div>
              <label>Características o especificaciones<textarea rows={3} placeholder="Medidas, material, presentación, uso, marca de referencia..." /></label>
              <label>Ciudad o lugar de entrega<input placeholder="Ej. Zacatecas, Zacatecas" /></label>
              <div className="form-row">
                <label>Nombre<input required placeholder="Tu nombre" /></label>
                <label>Empresa<input placeholder="Nombre de tu negocio" /></label>
              </div>
              <div className="form-row">
                <label>Correo electrónico<input type="email" required placeholder="nombre@empresa.com" /></label>
                <label>Teléfono / WhatsApp<input required type="tel" placeholder="Tu número de contacto" /></label>
              </div>
              <button className="button button-primary form-submit" type="submit">Preparar solicitud <ArrowRight size={18} /></button>
              {formNotice && <p className="prototype-notice" role="status">Esta es una vista inicial del formulario. En la siguiente etapa conectaremos el envío seguro de solicitudes para que lleguen directamente a Grupo Vallaren.</p>}
              <small className="form-legal">La información se utilizará únicamente para dar seguimiento a tu solicitud. Aviso de privacidad pendiente de incorporar.</small>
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
          <div><span className="footer-title">EXPLORA</span><a href="#soluciones">Qué hacemos</a><a href="#proceso">Cómo funciona</a><a href="#nosotros">Nosotros</a></div>
          <div><span className="footer-title">CONTACTO</span><span>Canales de contacto próximamente</span><span>Atención comercial</span></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Grupo Vallaren. Todos los derechos reservados.</span><span>Abastecimiento · Conexión · Oportunidades</span></div>
      </footer>
    </div>
  )
}

export default App