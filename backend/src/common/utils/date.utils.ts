/**
 * Utilidades para manejo de fechas en zona horaria local del ordenador
 */

/**
 * Obtiene la fecha y hora actual en formato ISO string usando la hora local del ordenador
 * @returns Fecha y hora actual en formato ISO string en hora local
 */
export function getEcuadorDateTime(): string {
  const now = new Date();
  
  // Usar directamente la hora local del ordenador
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const milliseconds = String(now.getMilliseconds()).padStart(3, '0');
  
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}Z`;
}

/**
 * Obtiene la fecha actual en formato ISO string usando la hora local del ordenador
 * @returns Fecha actual en formato ISO string en hora local (sin hora)
 */
export function getEcuadorDate(): string {
  const ecuadorDateTime = getEcuadorDateTime();
  return ecuadorDateTime.split('T')[0];
}

/**
 * Formatea una fecha usando la hora local
 * @param date - Fecha a formatear
 * @returns Fecha formateada en formato ISO string en hora local
 */
export function toEcuadorDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // Usar la hora local del objeto de fecha
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const day = String(dateObj.getDate()).padStart(2, '0');
  const hours = String(dateObj.getHours()).padStart(2, '0');
  const minutes = String(dateObj.getMinutes()).padStart(2, '0');
  const seconds = String(dateObj.getSeconds()).padStart(2, '0');
  const milliseconds = String(dateObj.getMilliseconds()).padStart(3, '0');
  
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}Z`;
}
