import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Building2, LockKeyhole, UserRound, ShieldCheck } from 'lucide-react'

type PortalMode = 'cliente' | 'admin'
type AccessMode = 'entrar' | 'crear'

export default function PortalPage() {
  const [portal, setPortal] = useState<PortalMode>('cliente')
  const [access, setAccess] = useState<AccessMode>('entrar')
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('Esta pantalla es la primera versión del portal. El registro y el inicio de sesión se activarán al conectar la autenticación segura y la base de datos.')
  }

  return (
    <main className="portal-page">
      <header className="portal-header">
        <a href="/" className="portal-brand"><img src="/logo-vallaren.svg" alt="Grupo Vallaren" /></a>
        <a href="/" className="portal-back"><ArrowLeft size={16} /> Volver al sitio</a>
      </header>
      <section className="portal-layout">
        <div className="portal-intro">
          <span className="eyebrow">GRUPO VALLAREN · PORTAL</span>
          <h1>Un espacio para <em>cada relación.</em></h1>
          <p>Consulta tus solicitudes y cotizaciones, o administra los catálogos y la operación comercial desde un acceso protegido.</p>
          <div className="portal-benefits">
            <div><UserRound size={19} /><span><strong>Clientes</strong><small>Tu negocio, solicitudes y cotizaciones.</small></span></div>
            <div><ShieldCheck size={19} /><span><strong>Administración</strong><small>Herramientas privadas para Grupo Vallaren.</small></span></div>
          </div>
        </div>
        <section className="portal-card">
          <div className="portal-role-switch" aria-label="Tipo de acceso">
            <button type="button" className={portal === 'cliente' ? 'active' : ''} onClick={() => { setPortal('cliente'); setNotice('') }}><UserRound size={17} /> Soy cliente</button>
            <button type="button" className={portal === 'admin' ? 'active' : ''} onClick={() => { setPortal('admin'); setNotice('') }}><LockKeyhole size={17} /> Administración</button>
          </div>
          {portal === 'cliente' ? (
            <>
              <div className="portal-card-heading"><span>ÁREA DE CLIENTES</span><h2>{access === 'entrar' ? 'Bienvenido de nuevo' : 'Crea tu perfil'}</h2><p>{access === 'entrar' ? 'Accede para consultar la actividad de tu negocio.' : 'Registra tu negocio para dar seguimiento a tus solicitudes.'}</p></div>
              <div className="portal-mode-switch"><button type="button" className={access === 'entrar' ? 'active' : ''} onClick={() => { setAccess('entrar'); setNotice('') }}>Iniciar sesión</button><button type="button" className={access === 'crear' ? 'active' : ''} onClick={() => { setAccess('crear'); setNotice('') }}>Crear cuenta</button></div>
              <form className="portal-form" onSubmit={handleSubmit}>
                {access === 'crear' && <label>Nombre de contacto<input required placeholder="Tu nombre" /></label>}
                {access === 'crear' && <label>Nombre del negocio<input required placeholder="Empresa o negocio" /></label>}
                <label>Correo electrónico<input type="email" required placeholder="nombre@empresa.com" /></label>
                <label>Contraseña<input type="password" required minLength={8} placeholder="Mínimo 8 caracteres" /></label>
                <button className="button button-primary portal-submit" type="submit">{access === 'entrar' ? 'Entrar a mi cuenta' : 'Crear perfil'} <ArrowRight size={17} /></button>
              </form>
            </>
          ) : (
            <>
              <div className="portal-card-heading"><span>ACCESO RESTRINGIDO</span><h2>Administración</h2><p>Espacio reservado para el equipo autorizado de Grupo Vallaren.</p></div>
              <div className="portal-admin-notice"><ShieldCheck size={22} /><div><strong>Panel privado</strong><p>Desde aquí se gestionarán catálogos, productos, precios, fotografías y solicitudes. El acceso se habilitará únicamente para cuentas autorizadas.</p></div></div>
              <form className="portal-form" onSubmit={handleSubmit}>
                <label>Correo de administrador<input type="email" required placeholder="Correo autorizado" /></label>
                <label>Contraseña<input type="password" required placeholder="Tu contraseña" /></label>
                <button className="button button-primary portal-submit" type="submit">Acceder al panel <ArrowRight size={17} /></button>
              </form>
            </>
          )}
          {notice && <p className="portal-notice" role="status">{notice}</p>}
          <p className="portal-security"><LockKeyhole size={14} /> El acceso real se activará al configurar la autenticación segura.</p>
        </section>
      </section>
      <footer className="portal-footer"><span>© {new Date().getFullYear()} Grupo Vallaren</span><span>Abastecimiento · Conexión · Oportunidades</span></footer>
    </main>
  )
}
