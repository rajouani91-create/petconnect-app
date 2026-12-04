// Sprache nach Region: Aus der Zeitzone des Geräts (z. B. „Africa/Casablanca“) die übliche Landessprache ableiten.
// Kein Netzwerkaufruf, keine IP-Abfrage: Die Zeitzone liefert der Browser selbst (Intl), sie verlässt das Gerät nicht.
import type { Lang } from './index';

/** Zeitzone → Sprache, nur für Sprachen, die die App anbietet. Länder mit mehreren Amtssprachen (z. B. Belgien, Schweiz) bewusst nach der häufigsten. */
const TZ_LANG: Record<string, Lang> = {
  // Deutsch
  'Europe/Berlin': 'de', 'Europe/Busingen': 'de', 'Europe/Vienna': 'de', 'Europe/Zurich': 'de', 'Europe/Vaduz': 'de',
  // Französisch (Frankreich, Maghreb, frankophones Afrika, Überseegebiete)
  'Europe/Paris': 'fr', 'Europe/Monaco': 'fr', 'Europe/Luxembourg': 'fr', 'Europe/Brussels': 'fr',
  'Africa/Casablanca': 'fr', 'Africa/El_Aaiun': 'fr', 'Africa/Algiers': 'fr', 'Africa/Tunis': 'fr',
  'Africa/Dakar': 'fr', 'Africa/Abidjan': 'fr', 'Africa/Bamako': 'fr', 'Africa/Conakry': 'fr', 'Africa/Douala': 'fr',
  'Africa/Kinshasa': 'fr', 'Africa/Lubumbashi': 'fr', 'Africa/Libreville': 'fr', 'Africa/Brazzaville': 'fr',
  'Africa/Niamey': 'fr', 'Africa/Ouagadougou': 'fr', 'Africa/Lome': 'fr', 'Africa/Porto-Novo': 'fr', 'Africa/Ndjamena': 'fr',
  'Indian/Reunion': 'fr', 'Indian/Mayotte': 'fr', 'America/Martinique': 'fr', 'America/Guadeloupe': 'fr', 'America/Cayenne': 'fr',
  'Pacific/Tahiti': 'fr', 'Pacific/Noumea': 'fr',
  // Spanisch
  'Europe/Madrid': 'es', 'Atlantic/Canary': 'es', 'Africa/Ceuta': 'es',
  'America/Mexico_City': 'es', 'America/Cancun': 'es', 'America/Monterrey': 'es', 'America/Tijuana': 'es', 'America/Merida': 'es',
  'America/Bogota': 'es', 'America/Lima': 'es', 'America/Santiago': 'es', 'America/Caracas': 'es', 'America/Guayaquil': 'es',
  'America/La_Paz': 'es', 'America/Asuncion': 'es', 'America/Montevideo': 'es', 'America/Argentina/Buenos_Aires': 'es',
  'America/Argentina/Cordoba': 'es', 'America/Argentina/Mendoza': 'es', 'America/Guatemala': 'es', 'America/El_Salvador': 'es',
  'America/Tegucigalpa': 'es', 'America/Managua': 'es', 'America/Costa_Rica': 'es', 'America/Panama': 'es',
  'America/Havana': 'es', 'America/Santo_Domingo': 'es', 'America/Puerto_Rico': 'es',
  // Niederländisch
  'Europe/Amsterdam': 'nl', 'America/Paramaribo': 'nl', 'America/Curacao': 'nl', 'America/Aruba': 'nl',
  // Türkisch
  'Europe/Istanbul': 'tr', 'Asia/Istanbul': 'tr', 'Asia/Famagusta': 'tr',
  // Russisch
  'Europe/Moscow': 'ru', 'Europe/Kaliningrad': 'ru', 'Europe/Samara': 'ru', 'Europe/Volgograd': 'ru', 'Europe/Minsk': 'ru',
  'Asia/Yekaterinburg': 'ru', 'Asia/Omsk': 'ru', 'Asia/Novosibirsk': 'ru', 'Asia/Krasnoyarsk': 'ru', 'Asia/Irkutsk': 'ru',
  'Asia/Yakutsk': 'ru', 'Asia/Vladivostok': 'ru', 'Asia/Magadan': 'ru', 'Asia/Kamchatka': 'ru', 'Asia/Almaty': 'ru',
  // Arabisch
  'Asia/Riyadh': 'ar', 'Asia/Dubai': 'ar', 'Asia/Qatar': 'ar', 'Asia/Kuwait': 'ar', 'Asia/Bahrain': 'ar', 'Asia/Muscat': 'ar',
  'Asia/Aden': 'ar', 'Asia/Baghdad': 'ar', 'Asia/Amman': 'ar', 'Asia/Beirut': 'ar', 'Asia/Damascus': 'ar', 'Asia/Gaza': 'ar',
  'Asia/Hebron': 'ar', 'Africa/Cairo': 'ar', 'Africa/Tripoli': 'ar', 'Africa/Khartoum': 'ar', 'Africa/Nouakchott': 'ar',
  // Skandinavien
  'Europe/Copenhagen': 'da', 'Atlantic/Faroe': 'da', 'Europe/Stockholm': 'sv', 'Europe/Oslo': 'no', 'Arctic/Longyearbyen': 'no',
};

/** Sprache zur Zeitzone, sonst null (dann entscheidet der Aufrufer, z. B. Englisch) */
export function langForTimeZone(tz: string | null | undefined): Lang | null {
  if (!tz) return null;
  return TZ_LANG[tz] ?? null;
}

/** Zeitzone des Geräts, falls der Browser sie liefert */
export function deviceTimeZone(): string | null {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;
  } catch {
    return null;
  }
}
