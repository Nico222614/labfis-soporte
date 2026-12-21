import { useEffect, useState } from 'react'
import {
  LayoutDashboard,
  Printer,
  PackageSearch,
  ShieldCheck,
  Laptop,
  CalendarDays,
  Wrench,
  ClipboardList,
  DoorOpen,
  Headphones,
  LogOut,
  Menu,
  X,
  Database,
  Code2
} from 'lucide-react'
import { modules } from './modules/config'
import { supabase, isConfigured } from './lib/supabase'
import Auth from './components/Auth'
import PrintingDemo from './modules/PrintingDemo'
import StudentModule from './modules/StudentModule'

// 1. Importaciones de módulos integrados
import SoporteTecnico from './modules/soporte/SoporteTecnico'

const icons = {
  'package-search': PackageSearch,
  'shield-check': ShieldCheck,
  laptop: Laptop,
  'calendar-days': CalendarDays,
  wrench: Wrench,
  'clipboard-list': ClipboardList,
  'door-open': DoorOpen,
  headphones: Headphones
}

// 2. Registro oficial de vistas por ID de módulo 
const MODULE_VIEWS = {
  soporte: SoporteTecnico
}

export default function App() {
  const [active, setActive] = useState('home')
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(isConfigured)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])

  const choose = id => {
    setActive(id)
    setMenuOpen(false)
  }

  const currentModule = modules.find(m => m.id === active)
  const ActiveModuleComponent = MODULE_VIEWS[active]

  return (
    <div className="app">
      <aside className={'sidebar ' + (menuOpen ? 'show' : '')}>
        <div className="brand">
          <span className="brand-mark">L</span>
          <span>
            <b>SIGELAB</b>
            <small>Gestión de laboratorios FIS</small>
          </span>
        </div>
        <nav>
          <button className={active === 'home' ? 'nav active' : 'nav'} onClick={() => choose('home')}>
            <LayoutDashboard size={18} />
            Inicio
          </button>
          <div className="nav-label">MÓDULOS</div>
          {modules.map(m => {
            const Icon = icons[m.icon] || LayoutDashboard
            return (
              <button
                key={m.id}
                className={active === m.id ? 'nav active' : 'nav'}
                onClick={() => choose(m.id)}
              >
                <Icon size={18} />
                <span>{m.name}</span>
              </button>
            )
          })}
          <div className="nav-label">REFERENCIA</div>
          <button className={active === 'demo' ? 'nav active' : 'nav'} onClick={() => choose('demo')}>
            <Printer size={18} />
            Impresión 3D
          </button>
        </nav>
        <div className="sidebar-foot">SIGELAB · Ingeniería de Software II</div>
      </aside>

      {menuOpen && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <button className="menu-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div>
            <strong>SIGELAB</strong>
            <span className="top-sub"> · Sistema modular LABFIS</span>
          </div>
          <div className="right">
            <span className={'pill ' + (isConfigured ? 'ok' : '')}>
              {isConfigured ? 'Supabase configurado' : 'Modo sin conexión'}
            </span>
            {session && (
              <button className="secondary small" onClick={() => supabase.auth.signOut()}>
                <LogOut size={15} />
                Salir
              </button>
            )}
          </div>
        </header>

        <div className="content">
          {active === 'home' && (
            <>
              <div className="hero">
                <div className="eyebrow">SIGELAB · INGENIERÍA DE SOFTWARE II</div>
                <h1>
                  Un sistema. Ocho módulos.
                  <br />
                  <span>Un mismo estándar.</span>
                </h1>
                <p>
                  Plataforma integrada para la gestión de servicios y recursos de los laboratorios de la
                  Facultad de Ingeniería de Sistemas (EPN).
                </p>
                <div className="hero-actions">
                  <button onClick={() => choose('soporte')}>Abrir Módulo 8 (Soporte) →</button>
                  <button className="secondary" onClick={() => choose('demo')}>
                    Ver ejemplo base
                  </button>
                </div>
              </div>

              <div className="stats">
                <div>
                  <Code2 />
                  <b>React + Vite</b>
                  <span>Arquitectura modular</span>
                </div>
                <div>
                  <Database />
                  <b>Supabase</b>
                  <span>PostgreSQL + Tablas maestras</span>
                </div>
                <div>
                  <ShieldCheck />
                  <b>RLS</b>
                  <span>Seguridad por políticas</span>
                </div>
              </div>

              <h2 className="section-title">Módulos del proyecto</h2>
              <div className="module-grid">
                {modules.map(m => {
                  const Icon = icons[m.icon] || LayoutDashboard
                  return (
                    <button key={m.id} className="module-card" onClick={() => choose(m.id)}>
                      <span className="icon-box">
                        <Icon size={21} />
                      </span>
                      <span className="module-no">MÓDULO {m.number}</span>
                      <strong>{m.name}</strong>
                      <span className="module-summary">{m.summary}</span>
                      <span className="module-link">Abrir módulo →</span>
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {active === 'demo' && <PrintingDemo session={session} />}

          {currentModule &&
            (ActiveModuleComponent ? (
              <ActiveModuleComponent module={currentModule} session={session} />
            ) : (
              <StudentModule module={currentModule} />
            ))}

          {isConfigured && !session && active !== 'danos' && active !== 'soporte' && (
            <div className="auth-wrap">{checking ? <p>Comprobando sesión…</p> : <Auth />}</div>
          )}

          {!isConfigured && (
            <div className="setup-banner">
              <strong>Configuración pendiente:</strong> la interfaz se puede explorar, pero la base de datos
              todavía no está conectada. Revisa <code>docs/GUIA_INTEGRACION.md</code> y configura las
              variables <code>VITE_SUPABASE_*</code>.
            </div>
          )}
        </div>

        <footer>SIGELAB · LABFIS EPN · Proyecto académico con datos de prueba</footer>
      </main>
    </div>
  )
}