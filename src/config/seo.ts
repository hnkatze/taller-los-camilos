// Single source of truth for SEO/GEO content: service pages, FAQ and the JSON-LD
// graph ids. Copy only restates facts already on the site (no invented prices,
// lead times or guarantees).
import { phoneDisplay } from './business';

export const siteName = 'Taller Los Camilos';
export const placeLine = 'Bonito Oriental, Colón, Honduras';

export interface ServiceSeo {
	slug: string;
	name: string; // sentence case
	summary: string; // meta description + schema description
	body: string; // approved on-page copy
	points: string[]; // what the service covers (from existing copy only)
	whatsappMessage: string;
	photo: 'pailas' | 'maquinaria' | 'soldadura' | 'techados' | 'basculas';
}

export const services: ServiceSeo[] = [
	{
		slug: 'pailas-ganaderas',
		name: 'Pailas ganaderas',
		summary:
			'Fabricación de pailas ganaderas a la medida de su camión o pick-up en Bonito Oriental, Colón. Lámina gruesa para que dure años.',
		body: '¿Necesita transportar agua para su ganado? Fabricamos pailas a la medida de su camión o pick-up, con lámina gruesa para que le dure años.',
		points: ['A la medida de su camión o pick-up', 'Lámina gruesa', 'Para transporte de agua para ganado'],
		whatsappMessage: 'Hola, necesito una paila ganadera. ¿Me puede dar precio?',
		photo: 'pailas',
	},
	{
		slug: 'maquinaria-agricola',
		name: 'Reparación de maquinaria agrícola',
		summary:
			'Reparación de picadoras, forrajeras, molinos y todo tipo de equipo de campo en Bonito Oriental, Colón. Tráigala y la dejamos funcionando.',
		body: '¿Picadora parada, forrajera dañada o molino que no muele? Tráigala y la dejamos funcionando. Reparamos todo tipo de equipo de campo.',
		points: ['Picadoras', 'Forrajeras', 'Molinos', 'Todo tipo de equipo de campo'],
		whatsappMessage: 'Hola, necesito reparar maquinaria agrícola. ¿Puedo llevarla al taller?',
		photo: 'maquinaria',
	},
	{
		slug: 'soldadura-de-arco',
		name: 'Soldadura de arco eléctrico',
		summary:
			'Soldadura de arco eléctrico en hierro y acero en Bonito Oriental, Colón: desde portones hasta estructuras pesadas.',
		body: 'Desde portones hasta estructuras pesadas: soldamos hierro y acero con arco eléctrico. Uniones fuertes que no se quiebran.',
		points: ['Hierro y acero', 'Portones', 'Estructuras pesadas'],
		whatsappMessage: 'Hola, necesito un trabajo de soldadura. ¿Me puede cotizar?',
		photo: 'soldadura',
	},
	{
		slug: 'techados-metalicos',
		name: 'Techados metálicos',
		summary:
			'Construcción y reparación de techos metálicos para casas, bodegas, establos y galeras en Bonito Oriental, Colón.',
		body: '¿Techo con goteras o necesita uno nuevo? Construimos y reparamos techos para casas, bodegas, establos y galeras.',
		points: ['Techos nuevos y reparación de goteras', 'Casas', 'Bodegas', 'Establos y galeras'],
		whatsappMessage: 'Hola, necesito cotizar un techado metálico.',
		photo: 'techados',
	},
	{
		slug: 'basculas-y-romanas',
		name: 'Reparación de básculas y romanas',
		summary:
			'Reparación y calibración de básculas y romanas para uso ganadero, agrícola y comercial en Bonito Oriental, Colón.',
		body: 'Si su báscula no pesa bien, la reparamos y calibramos. Servicio para uso ganadero, agrícola y comercial.',
		points: ['Reparación', 'Calibración', 'Uso ganadero, agrícola y comercial'],
		whatsappMessage: 'Hola, necesito reparar una báscula/romana. ¿Tienen disponibilidad?',
		photo: 'basculas',
	},
];

export interface Faq {
	q: string;
	a: string;
}

export const faqs: Faq[] = [
	{
		q: '¿Dónde está Taller Los Camilos?',
		a: 'En Calle Central Este, entre 11 y 12 avenida, Bonito Oriental, departamento de Colón, Honduras. En la sección de contacto encuentra el mapa con la ubicación exacta.',
	},
	{
		q: '¿Qué horario tiene el taller?',
		a: 'Lunes a viernes de 7:00 a 12:00 y de 1:00 a 4:00 PM. Sábados de 7:00 AM a 12:00 PM.',
	},
	{
		q: '¿Cómo pido una cotización?',
		a: `Escríbanos por WhatsApp al ${phoneDisplay} contándonos qué necesita. Si puede, envíe una foto del trabajo.`,
	},
	{
		q: '¿Fabrican pailas ganaderas a la medida?',
		a: 'Sí. Fabricamos pailas a la medida de su camión o pick-up, con lámina gruesa para que le duren años.',
	},
	{
		q: '¿Reparan maquinaria agrícola?',
		a: 'Sí. Reparamos picadoras, forrajeras, molinos y todo tipo de equipo de campo.',
	},
	{
		q: '¿Reparan y calibran básculas y romanas?',
		a: 'Sí. Reparamos y calibramos básculas y romanas para uso ganadero, agrícola y comercial.',
	},
	{
		q: '¿Hacen techos metálicos?',
		a: 'Sí. Construimos y reparamos techos metálicos para casas, bodegas, establos y galeras.',
	},
	{
		q: '¿Qué trabajos de soldadura hacen?',
		a: 'Soldadura de arco eléctrico en hierro y acero: desde portones hasta estructuras pesadas.',
	},
];

export const serviceUrl = (site: string, slug: string) => `${site}/servicios/${slug}/`;
export const ids = (site: string) => ({
	business: `${site}/#business`,
	website: `${site}/#website`,
});
