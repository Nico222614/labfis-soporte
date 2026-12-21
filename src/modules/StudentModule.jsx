export default function StudentModule({ module }) {
  return (
    <div className="module-page">
      <div className="eyebrow">MÓDULO {module.number} · PENDIENTE DE INTEGRACIÓN</div>
      <h2>{module.name}</h2>
      <p className="muted">{module.summary}</p>
      <div className="panel">
        <h3>Espacio reservado para el Grupo {Number(module.number)}</h3>
        <p>
          Para integrar este módulo en SIGELAB, crea tu componente dentro de{' '}
          <code>src/modules/{module.id}/</code>, agrega tu controlador en{' '}
          <code>src/services/</code> y regístralo en <code>MODULE_VIEWS</code> dentro de{' '}
          <code>src/App.jsx</code>.
        </p>
        <p className="hint">
          Consulta <code>docs/GUIA_INTEGRACION.md</code> para revisar las tablas compartidas y el flujo de Pull Request.
        </p>
      </div>
    </div>
  )
}