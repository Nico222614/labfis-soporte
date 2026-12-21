export const modules = [
  {
    id: 'objetos-perdidos',
    number: '01',
    name: 'Objetos perdidos',
    icon: 'package-search',
    summary: 'Registro, búsqueda, recuperación, custodia, trazabilidad y control de vencimientos (30 días).',
    fields: ['Descripción', 'Lugar', 'Días en custodia', 'Estado']
  },
  {
    id: 'prestamos-a',
    number: '03',
    name: 'Préstamo de equipos A',
    icon: 'laptop',
    summary: 'Préstamos inmediatos, entregas, devoluciones e historial de equipos.',
    fields: ['Equipo', 'Solicitante', 'Fecha', 'Estado']
  },
  {
    id: 'prestamos-b',
    number: '04',
    name: 'Préstamo de equipos B',
    icon: 'calendar-days',
    summary: 'Reservas anticipadas, control de disponibilidad y prevención de conflictos.',
    fields: ['Equipo', 'Fecha reserva', 'Horario', 'Estado']
  },
  {
    id: 'danos',
    number: '05',
    name: 'Reporte anónimo de daños',
    icon: 'wrench',
    summary: 'Registro anónimo de fallas en equipos o aulas con código de seguimiento.',
    fields: ['Código seguimiento', 'Laboratorio', 'Equipo', 'Estado']
  },
  {
    id: 'incidencias',
    number: '06',
    name: 'Gestión de incidencias',
    icon: 'clipboard-list',
    summary: 'Clasificación por prioridad, asignación de técnicos y registro de reparaciones.',
    fields: ['Incidencia', 'Prioridad', 'Técnico asignado', 'Estado']
  },
  {
    id: 'espacios',
    number: '07',
    name: 'Espacios y laboratorios',
    icon: 'door-open',
    summary: 'Consulta de laboratorios, horarios, disponibilidad y solicitudes de uso.',
    fields: ['Laboratorio', 'Fecha', 'Horario', 'Estado']
  },
  {
    id: 'soporte',
    number: '08',
    name: 'Soporte técnico',
    icon: 'headphones',
    summary: 'Registro y seguimiento de solicitudes de asistencia de software y hardware.',
    fields: ['Folio', 'Tipo servicio', 'Laboratorio', 'Estado']
  }
]