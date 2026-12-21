import { supabase, isConfigured } from '../lib/supabase'

/**
 * Obtiene el catálogo oficial.
 * Disponible para todos los módulos.
 */
export async function obtenerLaboratorios() {
  if (!supabase || !isConfigured) {
    return { data: [], error: 'Supabase no está configurado.' }
  }

  const { data, error } = await supabase
    .from('laboratorios')
    .select('id, codigo, nombre, ubicacion, capacidad, estado')
    .order('ubicacion', { ascending: true })
    .order('codigo', { ascending: true })

  return { data: data || [], error: error ? error.message : null }
}

/**
 * Obtiene el inventario de equipos, opcionalmente filtrado por laboratorio_id.
 */
export async function obtenerEquipos(laboratorioId = null) {
  if (!supabase || !isConfigured) {
    return { data: [], error: 'Supabase no está configurado.' }
  }

  let query = supabase
    .from('equipos')
    .select('id, codigo_inventario, nombre, tipo, estado, laboratorio_id')
    .order('codigo_inventario', { ascending: true })

  if (laboratorioId) {
    query = query.eq('laboratorio_id', laboratorioId)
  }

  const { data, error } = await query
  return { data: data || [], error: error ? error.message : null }
}