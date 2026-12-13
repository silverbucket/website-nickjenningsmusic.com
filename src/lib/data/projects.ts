export interface ProjectLink {
	label: string;
	url: string;
}

export interface Album {
	title: string;
	year: number;
}

export interface Collaboration {
	name: string;
	genre: string;
	description?: string;
	image?: string;
	imageWidth?: number;
	imageHeight?: number;
	imageAlt?: string;
	links: ProjectLink[];
}

export type ImagePosition = 'center' | 'left' | 'right' | 'top' | 'bottom';

export interface MusicProject {
	id: string;
	name: string;
	genre: string;
	era?: string;
	role?: string;
	description?: string;
	members?: { name: string; role: string }[];
	image?: string;
	imageWidth?: number;
	imageHeight?: number;
	imageAlt?: string;
	imagePosition?: ImagePosition;
	albums?: Album[];
	links: ProjectLink[];
	current: boolean;
}

export function getNickRole(project: MusicProject): string | undefined {
	if (project.role) return project.role;
	return project.members?.find((member) => member.name === 'Nick Jennings')?.role;
}

export function getProjectEra(project: MusicProject): string | undefined {
	if (project.era) return project.era;
	if (!project.albums || project.albums.length === 0) return undefined;
	const years = project.albums.map((album) => album.year);
	const min = Math.min(...years);
	const max = Math.max(...years);
	return min === max ? String(min) : `${min}\u2013${max}`;
}

export const projects: MusicProject[] = [
	{
		id: 'tmsb',
		name: 'Table Mountain String Band',
		genre: 'Old-Time American Folk',
		description:
			'A four-piece group based out of Prague, Czech Republic, playing high-energy, driving old-time American fiddle tunes and folk songs. The band gets its name from an area not far from where Nick grew up, in Northern California.',
		members: [
			{ name: 'Nick Jennings', role: 'Clawhammer Banjo & Vocals' },
			{ name: 'Eli\u0161ka Jennings', role: 'Guitar & Vocals' },
			{ name: 'Ludv\u00edk Jacek', role: 'Fiddle' },
			{ name: 'Petr Pij\u00e1\u010dek', role: 'Upright Bass' }
		],
		image: '/images/tmsb-band.jpg',
		imageWidth: 1600,
		imageHeight: 1056,
		imageAlt: 'Table Mountain String Band performing live in Prague',
		links: [
			{ label: 'Website', url: 'https://tablemountainstringband.com' },
			{ label: 'Instagram', url: 'https://instagram.com/tablemountainstringband' },
			{ label: 'Facebook', url: 'https://facebook.com/tablemountainstringband' }
		],
		current: true
	},
	{
		id: 'turpentine-ray',
		name: 'The Turpentine Ray',
		genre: 'Turbine-Room Folk',
		description:
			'Folk and country mixed with a special blend of chaos, revolving around acoustic guitar, banjo, cello, resonator and drums.',
		members: [
			{ name: 'Mark Tierney', role: 'Vocals, Acoustic & Electric Guitar' },
			{ name: 'Nick Jennings', role: 'Banjo, Resonator, Backup Vocals' },
			{ name: 'Marc Cram', role: 'Bass, Guitar, Backup Vocals' },
			{ name: 'Matt Ford', role: 'Cello' },
			{ name: 'Jakub Kovtun', role: 'Drums' }
		],
		image: '/images/turpentine-ray.jpg',
		imageWidth: 1184,
		imageHeight: 888,
		imageAlt: 'The Turpentine Ray performing at Swan Divadelni Klub',
		albums: [
			{ title: 'Same Player Continues Play When Lit', year: 2025 },
			{ title: 'Turn On To The Sun', year: 2019 },
			{ title: 'The Corporeal Races', year: 2015 },
			{ title: 'The First TV Dinner', year: 2012 }
		],
		links: [
			{ label: 'Bandcamp', url: 'https://theturpentineray.bandcamp.com' },
			{ label: 'Spotify', url: 'https://open.spotify.com/artist/0vcgkMTWSgfU9ipmAhldia' },
			{ label: 'YouTube', url: 'https://www.youtube.com/theturpentineray' },
			{ label: 'Instagram', url: 'https://www.instagram.com/theturpentineray' },
			{ label: 'Facebook', url: 'https://www.facebook.com/theturpentineray' }
		],
		current: true
	},
	{
		id: 'band-no-7',
		name: 'Band No. 7',
		genre: 'Dark Country / Gothic Country',
		description: 'Sad music about sad things — and it makes them happy.',
		image: '/images/band-no-7.jpg',
		imageWidth: 1600,
		imageHeight: 1066,
		imageAlt: 'Band No. 7',
		albums: [
			{ title: 'Rip Session', year: 2025 },
			{ title: 'Sinnerman', year: 2023 }
		],
		members: [
			{ name: 'Eli\u00e1\u0161 Slune\u010dko', role: 'Guitar & Vocals' },
			{ name: 'Ludv\u00edk Jacek', role: 'Fiddle & Vocals' },
			{ name: 'Sam Whitten', role: 'Mandolin & Vocals' },
			{ name: 'Steve Willis', role: 'Banjo' },
			{ name: 'Nick Jennings', role: 'Upright Bass & Vocals' },
			{ name: 'Bohdan Pracha\u0159', role: 'Drums' }
		],
		links: [
			{ label: 'Website', url: 'https://bandno7.cz' },
			{ label: 'Bandcamp', url: 'https://bandno7.bandcamp.com' },
			{ label: 'Spotify', url: 'https://open.spotify.com/artist/4wqACL4lbRWlNj8acfKPDW' },
			{ label: 'Instagram', url: 'https://www.instagram.com/bandno7' },
			{ label: 'Facebook', url: 'https://www.facebook.com/bandno7cz' }
		],
		current: true
	},
	{
		id: 'death-ponee',
		name: 'death ponee',
		genre: 'Electronic Post-Punk',
		description:
			'Gritty guitars, warped synths, live drums stabbed with vocals. Two synths, guitar, drums \u2014 plus a glitchy 8-bit sampler called the MicroGranny.',
		members: [
			{ name: 'Matt Ford', role: 'Synths & Vocals' },
			{ name: 'Mark Tierney', role: 'Guitar' },
			{ name: 'George Allen', role: 'Synths & Vocals' },
			{ name: 'Nick Jennings', role: 'Drums' }
		],
		image: '/images/death-ponee.jpg',
		imageWidth: 1600,
		imageHeight: 756,
		imageAlt: 'death ponee performing live',
		albums: [
			{ title: 'Waiting for Rover', year: 2025 },
			{ title: "Life's Great Uniform", year: 2019 }
		],
		links: [
			{ label: 'Website', url: 'https://deathponee.com' },
			{ label: 'Bandcamp', url: 'https://deathponee.bandcamp.com' },
			{ label: 'Spotify', url: 'https://open.spotify.com/artist/2y9esGDEbNVxvbTSRT56u8' },
			{ label: 'Instagram', url: 'https://www.instagram.com/deathponee' },
			{ label: 'Facebook', url: 'https://www.facebook.com/deathponee' },
			{ label: 'TikTok', url: 'https://www.tiktok.com/@deathponee' }
		],
		current: true
	},
	{
		id: 'renegade-string-band',
		name: 'The Renegade String Band',
		genre: 'Bluegrass',
		description: 'Foot-stomping American Bluegrass.',
		image: '/images/renegade-string-band.jpg',
		imageWidth: 1600,
		imageHeight: 900,
		imageAlt: 'The Renegade String Band in a park in Prague',
		members: [
			{ name: 'Matt Whitten', role: 'Vocals & Guitar' },
			{ name: 'Sam Whitten', role: 'Vocals & Mandolin' },
			{ name: 'Steve Willis', role: 'Banjo' },
			{ name: 'Ludv\u00edk Jacek', role: 'Fiddle' },
			{ name: 'Nick Jennings', role: 'Upright Bass' }
		],
		links: [
			{ label: 'Instagram', url: 'https://www.instagram.com/therenegadestringband' },
			{ label: 'Facebook', url: 'https://www.facebook.com/GnarlyBluegrass' }
		],
		current: true
	},
	{
		id: 'hurphendale',
		name: 'Hurphendale',
		genre: 'Experimental Electronica',
		role: 'Production, Synths & Beats',
		description:
			'Solo electronic project. Melodic ideas blended and layered, spun into the gravity wells of glitchy electronic beats.',
		image: '/images/hurphendale.jpg',
		imageWidth: 1212,
		imageHeight: 1212,
		imageAlt: 'Hurphendale \u2014 Nick Jennings performing',
		imagePosition: 'top',
		albums: [{ title: 'Space Dust and Starlight', year: 2022 }],
		links: [
			{ label: 'Website', url: 'https://hurphendale.com' },
			{ label: 'Bandcamp', url: 'https://hurphendale.bandcamp.com' },
			{ label: 'Spotify', url: 'https://open.spotify.com/artist/2gI8ydRR48dn8MwQ9hzQ2U' },
			{ label: 'Facebook', url: 'https://www.facebook.com/hurphendale' }
		],
		current: true
	},
	{
		id: 'that-old-dream',
		name: 'That Old Dream',
		genre: 'Dark Moody Country & Folk',
		description:
			'A blend of tear-in-your-beer ballads and butt-shaking barn-burners.',
		image: '/images/that-old-dream.jpg',
		imageWidth: 1119,
		imageHeight: 800,
		imageAlt: 'That Old Dream performing outdoors',
		members: [
			{ name: 'Marc Cram', role: 'Guitar & Vocals' },
			{ name: 'Nick Jennings', role: 'Banjo & Vocals' },
			{ name: 'Caolan O Neill Forde', role: 'Lapsteel, Mandolin & Vocals' }
		],
		links: [
			{ label: 'Instagram', url: 'https://www.instagram.com/that.old.dream' },
			{ label: 'Facebook', url: 'https://www.facebook.com/thatolddream' }
		],
		current: true
	},
	{
		id: 'roye',
		name: 'ROYE',
		genre: 'Shoegaze / Indie',
		role: 'Drums',
		description: 'A dreampop shoegaze band based out of Prague.',
		image: '/images/roye.jpg',
		imageWidth: 866,
		imageHeight: 577,
		imageAlt: 'ROYE',
		links: [
			{ label: 'Bandcamp', url: 'https://roye4music.bandcamp.com/' },
			{ label: 'Spotify', url: 'https://open.spotify.com/artist/29TlOlJBlZ6991QS6VouyZ' },
			{ label: 'Facebook', url: 'https://www.facebook.com/ROYE4MUSIC' },
			{ label: 'Instagram', url: 'https://www.instagram.com/roye4music' }
		],
		current: false
	},
	{
		id: 'holy-fanda',
		name: 'Holy Fanda and the Reverends',
		genre: 'Urban Hillbilly / Hardcore Americana',
		role: 'Drums, Banjo & Bass',
		description: 'Urban hillbilly and hardcore americana from Prague.',
		image: '/images/holy-fanda.jpg',
		imageWidth: 772,
		imageHeight: 515,
		imageAlt: 'Holy Fanda and the Reverends performing live',
		albums: [
			{ title: 'The End of the Road', year: 2026 },
			{ title: 'I Will Go', year: 2022 },
			{ title: 'Dopisy v lahvi', year: 2022 },
			{ title: 'Musíme vocaď pryč', year: 2016 },
			{ title: 'Konec Cesty', year: 2015 }
		],
		links: [
			{ label: 'Bandcamp', url: 'https://holyfandathereverends.bandcamp.com' },
			{ label: 'Facebook', url: 'https://www.facebook.com/hfandr' }
		],
		current: false
	},
	{
		id: 'analog-mountain',
		name: 'Analog Mountain',
		genre: 'Dance Post-Punk',
		role: 'Drums & Drum Machines',
		description: 'Synth driven analog goodness.',
		image: '/images/analog-mountain.jpg',
		imageWidth: 720,
		imageHeight: 480,
		imageAlt: 'Analog Mountain logo',
		links: [
			{ label: 'Facebook', url: 'https://www.facebook.com/analogmountain' }
		],
		current: false
	},
	{
		id: 'ocean-versus-daughter',
		name: 'Ocean Versus Daughter',
		genre: 'Alternative / Indie',
		role: 'Drums',
		description:
			'3 Americans, 1 Brit and 1 Czech who came together in Prague. Keyboard, cello, synthesizer, violin, drums and occasionally glockenspiel.',
		image: '/images/ocean-versus-daughter.jpg',
		imageWidth: 480,
		imageHeight: 320,
		imageAlt: 'Ocean Versus Daughter playing in the dark, lit by trails of light',
		albums: [{ title: 'Slightly Parted', year: 2011 }],
		links: [
			{ label: 'Bandcamp', url: 'https://oceanversusdaughter.bandcamp.com' }
		],
		current: false
	},
	{
		id: 'tower-of-dudes',
		name: 'The Tower of Dudes',
		genre: 'Gypsy Punk Accordion Rock',
		role: 'Drums',
		description:
			'East meets West gypsy punk accordion rock. Lively stage presence and shotgun delivery inspiring frenzied dancing and reckless abandon.',
		image: '/images/tower-of-dudes.jpg',
		imageWidth: 800,
		imageHeight: 533,
		imageAlt: 'The Tower of Dudes around a wrecked car with a TV in the engine bay, 2009',
		albums: [
			{ title: 'Make Your Own Culture', year: 2014 },
			{ title: 'Reheat and Serve', year: 2011 },
			{ title: 'Earl', year: 2010 },
			{ title: 'A Plan', year: 2008 }
		],
		links: [
			{ label: 'Bandcamp', url: 'https://towerofdudes.bandcamp.com' },
			{ label: 'Facebook', url: 'https://www.facebook.com/towerofdudes' }
		],
		current: false
	},
	{
		id: 'the-sads',
		name: 'The Sads',
		genre: 'Indie Folk',
		era: '2000s',
		role: 'Bass',
		description: 'An underground indie folk band active in the Prague music scene during the 2000s.',
		image: '/images/the-sads.jpg',
		imageWidth: 900,
		imageHeight: 600,
		imageAlt: 'The Sads — Pregnancy Scare album cover',
		links: [],
		current: false
	},
	{
		id: 'zeroking',
		name: 'Zeroking',
		genre: 'Garage Rock',
		description: 'Garage rock four piece based in Prague.',
		image: '/images/zeroking.jpg',
		imageWidth: 604,
		imageHeight: 401,
		imageAlt: 'Zeroking performing live in Prague',
		albums: [
			{
				title: 'Steve Shellingsworth Singing Kindergarten Ballads 500,000 A.D.',
				year: 2008
			}
		],
		members: [
			{ name: 'Mark Tierney', role: 'Vocals & Guitar' },
			{ name: 'Jakub Kovtun', role: 'Drums' },
			{ name: 'Nick Jennings', role: 'Guitar & Bass' },
			{ name: 'Selena Orkwis', role: 'Bass' }
		],
		links: [
			{ label: 'YouTube', url: 'https://youtu.be/1nWqlqmFx2E?si=xIAHfNc5LQrgC8el' }
		],
		current: false
	}
];

export const currentProjects = projects.filter((p) => p.current);
export const pastProjects = projects.filter((p) => !p.current);

export const musicOfSenegal = {
	name: 'Music of Senegal',
	role: 'Founder · Since 2019',
	description:
		'A documentary initiative I founded in 2019 to showcase the stories and talents of musicians throughout Senegal through short music documentaries.',
	image: '/images/music-of-senegal.jpg',
	imageAlt: 'Musicians performing in Senegal — kora player and singers',
	links: [
		{ label: 'Website', url: 'https://musicofsenegal.com' },
		{ label: 'YouTube', url: 'https://www.youtube.com/channel/UCfbyJOm6Fy99cHaOXqOL80w' },
		{ label: 'Instagram', url: 'https://instagram.com/MusicOfSenegal' },
		{ label: 'Facebook', url: 'https://facebook.com/MusicOfSenegal' }
	]
};

export const collaborations: Collaboration[] = [
	{
		name: 'Datura Blues',
		genre: 'Experimental Pop / Freak-Rock',
		description:
			'Experimental pop and freak-rock from Humboldt County, California, with a revolving collaborative approach to songwriting and performance.',
		image: '/images/datura-blues.jpg',
		imageWidth: 854,
		imageHeight: 569,
		imageAlt: 'Datura Blues as ghostly figures under the Milky Way',
		links: [
			{ label: 'Website', url: 'https://www.daturablues.com/' },
			{ label: 'Bandcamp', url: 'https://daturablues.bandcamp.com/' }
		]
	},
	{
		name: 'Die Geister Beschwören',
		genre: 'Free Folk / Psychedelic Freak-Folk',
		description:
			'Intoxicating blends of finger-picked guitar, singing saw, electronics, flute and percussion. Self-described organic mossfolk.',
		image: '/images/die-geister-beschworen.jpg',
		imageWidth: 900,
		imageHeight: 600,
		imageAlt: 'Die Geister Beschwören artwork: a glowing red spiral',
		links: [
			{ label: 'Bandcamp', url: 'https://diegeisterbeschworen.bandcamp.com' }
		]
	}
];

export interface AlbumAppearance {
	artist: string;
	album: string;
	year: number;
	genre: string;
	role: string;
	url: string;
	image?: string;
	imageWidth?: number;
	imageHeight?: number;
	imageAlt?: string;
}

export const albumAppearances: AlbumAppearance[] = [
	{
		artist: 'Clair Le Couteur',
		album: 'New Myths',
		year: 2017,
		genre: 'Alternative Folk',
		role: 'Bass',
		url: 'https://lunatraktors.bandcamp.com/album/new-myths-2017',
		image: '/images/new-myths-cover.jpg',
		imageWidth: 400,
		imageHeight: 400,
		imageAlt: 'New Myths album cover'
	},
	{
		artist: 'Alasdair Bouch',
		album: 'Go Forth',
		year: 2014,
		genre: 'Folk',
		role: 'Banjo',
		url: 'https://alasdairbouch.bandcamp.com/album/go-forth',
		image: '/images/go-forth-cover.jpg',
		imageWidth: 400,
		imageHeight: 400,
		imageAlt: 'Go Forth album cover'
	}
];
