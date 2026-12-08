// Owner's real work photos, served from the CDN and optimized by Astro at
// build time (see `image.remotePatterns` in astro.config.mjs). Every caption
// describes only what is visible in the photo.

export const CDN_BASE = 'https://cdn.flujoo.dev/tallerloscamilos';

export interface Photo {
	src: string;
	width: number;
	height: number;
	caption: string;
	alt: string;
}

type PhotoSeed = Omit<Photo, 'src' | 'alt'> & { file: string };

const seeds = {
	equipo: {
		file: 'Equipo_de_trabajo.jpeg',
		width: 1280,
		height: 960,
		caption: 'El equipo de Taller Los Camilos',
	},
	bascula: {
		file: 'bascula.jpeg',
		width: 1280,
		height: 960,
		caption: 'Báscula ganadera',
	},
	jaulaCarro: {
		file: 'jaulacarro.jpeg',
		width: 1280,
		height: 720,
		caption: 'Jaula ganadera para carro',
	},
	pailaCamionLado: {
		file: 'pailacamiondelado.jpeg',
		width: 1280,
		height: 960,
		caption: 'Paila ganadera para camión',
	},
	pailaCamionTrasera: {
		file: 'pailacamiontracera.jpeg',
		width: 1280,
		height: 960,
		caption: 'Paila ganadera para camión, vista trasera',
	},
	pailaCamionLargo: {
		// Raw filename has a space; encodeURIComponent below escapes it once.
		file: 'pailacamionvarios pies.jpeg',
		width: 1280,
		height: 960,
		caption: 'Paila ganadera para camión largo',
	},
	pailaCarro: {
		file: 'pailacarro.jpeg',
		width: 1280,
		height: 960,
		caption: 'Paila ganadera para carro',
	},
	porton: {
		file: 'porton.jpeg',
		width: 1280,
		height: 960,
		caption: 'Portón metálico',
	},
	remolquePicadora: {
		file: 'remolquedepicadora.jpeg',
		width: 720,
		height: 1280,
		caption: 'Remolque para picadora',
	},
	techo: {
		file: 'Techo.jpeg',
		width: 1600,
		height: 900,
		caption: 'Instalación de techo metálico',
	},
	techoGalera: {
		file: 'techogalera.jpeg',
		width: 1280,
		height: 720,
		caption: 'Techo de galera',
	},
} as const satisfies Record<string, PhotoSeed>;

export type PhotoKey = keyof typeof seeds;

function toPhoto(seed: PhotoSeed): Photo {
	return {
		src: `${CDN_BASE}/${encodeURIComponent(seed.file)}`,
		width: seed.width,
		height: seed.height,
		caption: seed.caption,
		alt: `${seed.caption}, trabajo de Taller Los Camilos en Bonito Oriental, Colón`,
	};
}

export const photos: Record<PhotoKey, Photo> = Object.fromEntries(
	Object.entries(seeds).map(([key, seed]) => [key, toPhoto(seed)])
) as Record<PhotoKey, Photo>;

export const heroPhoto = photos.pailaCamionLargo;

export const teamPhoto: Photo = {
	...photos.equipo,
	alt: 'El equipo de Taller Los Camilos reunido en el taller de Bonito Oriental, Colón: ocho trabajadores sonriendo junto a una mesa de soldadura',
};

export const servicePhotos: Record<string, Photo> = {
	pailas: photos.pailaCamionLado,
	maquinaria: photos.remolquePicadora,
	soldadura: photos.porton,
	techados: photos.techo,
	basculas: photos.bascula,
};

// Order for the Trabajos gallery grid; drives the rhythm of column spans.
export const trabajos: PhotoKey[] = [
	'pailaCamionLado',
	'techo',
	'bascula',
	'remolquePicadora',
	'pailaCamionTrasera',
	'porton',
	'jaulaCarro',
	'pailaCamionLargo',
	'pailaCarro',
	'techoGalera',
];
