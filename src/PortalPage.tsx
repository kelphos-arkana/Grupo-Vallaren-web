import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, LockKeyhole, ShieldCheck, PackageSearch, ClipboardList, FileText, Image as ImageIcon } from 'lucide-react'

export default function PortalPage() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('El acceso todavía no está activo. El siguiente paso es conectar la autenticación segura y la base de datos para habilitar únicamente tu cuenta de administración.')
  }

  return (
    <main className="portal-page">
      <header className="portal-header">
        <a href="/" className="portal-brand"><img src="/logo-vallaren.svg" alt="Grupo Vallaren" /></a>
        <a href="/" className="portal-back"><ArrowLeft size={16} /> Volver al sitio</a>
      </header>
      <section className="portal-layout">
        <div className="portal-intro">
          <span className="eyebrow">GRUPO VALLAREN · ÁREA PRIVADA</span>
          <h1>Tu operación, <em>bajo control.</em></h1>
          <p>Un espacio privado para administrar la información comercial de Grupo Vallaren. Los clientes no necesitan crear cuentas: tú recibes sus solicitudes y mantienes la relación directamente.</p>
          <div className="portal-benefits">
            <div><PackageSearch size={19} /><span><strong>Catálogos y productos</strong><small>Agregar, editar, ocultar y organizar productos.</small></span></div>
            <div><ImageIcon size={19} /><span><strong>Contenido comercial</strong><small>Actualizar fotografías, descripciones y categorías.</small></span></div>
            <div><ClipboardList size={19} /><span><strong>Solicitudes</strong><small>Revisar contactos y dar seguimiento a cada oportunidad.</small></span></div>
            <div><FileText size={19} /><span><strong>Cotizaciones</strong><small>Preparar propuestas y registrar el estado de cada pedido.</small></span></div>
          </div>
        </div>
        <section className="portal-card">
          <div className="portal-card-heading"><span>ACCESO RESTRINGIDO</span><h2>Administración</h2><p>Esta entrada estará reservada para la cuenta propietaria de Grupo Vallaren.</p></div>
          <div className="portal-admin-notice"><ShieldCheck size={22} /><div><strong>Solo personal autorizado</strong><p>No habrá registro público ni creación de cuentas de cliente. La cuenta administradora se configurará de forma privada.</p></div></div>
          <form className="portal-form" onSubmit={handleSubmit}>
            <label>Correo de administrador<input type="email" required placeholder="Correo autorizado" autoComplete="username" /></label>
            <label>Contraseña<input type="password" required placeholder="Tu contraseña" autoComplete="current-password" /></label>
            <button className="button button-primary portal-submit" type="submit">Acceder al panel <ArrowRight size={17} /></button>
          </form>
          {notice && <p className="portal-notice" role="status">{notice}</p>}
          <p className="portal-security"><LockKeyhole size={14} /> Acceso deshabilitado hasta conectar autenticación segura. Esta pantalla todavía no valida credenciales.</p>
        </section>
      </section>
      <footer className="portal-footer"><span>© {new Date().getFullYear()} Grupo Vallaren</span><span>Administración privada</span></footer>
    </main>
  )
}
