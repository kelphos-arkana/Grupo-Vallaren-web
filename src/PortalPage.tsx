import { useEffect, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, LockKeyhole, ShieldCheck, PackageSearch, ClipboardList, FileText, Image as ImageIcon, LogOut } from 'lucide-react'
import { isSupabaseConfigured, supabase } from './lib/supabase'

export default function PortalPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminEmail, setAdminEmail] = useState('')

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      const user = data.session?.user
      const allowed = user?.app_metadata?.role === 'admin'
      setIsAdmin(Boolean(allowed))
      setAdminEmail(allowed ? user?.email ?? '' : '')
      if (user && !allowed) setNotice('Esta cuenta no tiene permisos de administración.')
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user
      const allowed = user?.app_metadata?.role === 'admin'
      setIsAdmin(Boolean(allowed))
      setAdminEmail(allowed ? user?.email ?? '' : '')
    })
    return () => {
      active = false
      listener.subscription.unsubscribe()
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!supabase) {
      setNotice('La conexión todavía no está configurada. Primero agrega las variables de Supabase en .env.local.')
      return
    }
    setLoading(true)
    setNotice('')
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (error) {
      setNotice('No fue posible iniciar sesión. Revisa tus datos o confirma que la cuenta administradora ya fue creada.')
    } else if (data.user?.app_metadata?.role !== 'admin') {
      await supabase.auth.signOut()
      setNotice('La cuenta existe, pero no tiene permisos de administración.')
    } else {
      setNotice('Acceso autorizado. La conexión segura está activa; los módulos de gestión se habilitarán en la siguiente etapa.')
      setPassword('')
    }
    setLoading(false)
  }

  async function handleSignOut() {
    if (supabase) await supabase.auth.signOut()
    setIsAdmin(false)
    setAdminEmail('')
    setNotice('')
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
          <div className="portal-card-heading"><span>ACCESO RESTRINGIDO</span><h2>Administración</h2><p>Esta entrada está reservada para cuentas autorizadas.</p></div>
          <div className="portal-admin-notice"><ShieldCheck size={22} /><div><strong>Solo personal autorizado</strong><p>No existe registro público ni creación de cuentas de cliente. El acceso se valida con Supabase Auth y un rol privado de administrador.</p></div></div>
          {isAdmin ? (
            <div className="portal-form">
              <p className="portal-notice" role="status">Sesión segura iniciada como {adminEmail}.</p>
              <div className="portal-admin-notice"><PackageSearch size={22} /><div><strong>Conexión administrativa activa</strong><p>La base de datos ya contempla productos, categorías, solicitudes y cotizaciones. La interfaz para gestionarlos se implementará a continuación.</p></div></div>
              <button className="button button-primary portal-submit" type="button" onClick={handleSignOut}>Cerrar sesión <LogOut size={17} /></button>
            </div>
          ) : (
            <form className="portal-form" onSubmit={handleSubmit}>
              <label>Correo de administrador<input type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="Correo autorizado" autoComplete="username" /></label>
              <label>Contraseña<input type="password" required value={password} onChange={event => setPassword(event.target.value)} placeholder="Tu contraseña" autoComplete="current-password" /></label>
              <button className="button button-primary portal-submit" type="submit" disabled={loading}>{loading ? 'Verificando…' : 'Acceder al panel'} <ArrowRight size={17} /></button>
            </form>
          )}
          {notice && <p className="portal-notice" role="status">{notice}</p>}
          <p className="portal-security"><LockKeyhole size={14} /> {isSupabaseConfigured ? 'Conexión de Supabase configurada en este entorno.' : 'Falta configurar .env.local con las claves públicas del proyecto Supabase.'}</p>
        </section>
      </section>
      <footer className="portal-footer"><span>© {new Date().getFullYear()} Grupo Vallaren</span><span>Administración privada</span></footer>
    </main>
  )
}
