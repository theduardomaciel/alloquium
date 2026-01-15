import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { Rating } from '$lib/data';

export const load: PageLoad = ({ params }) => {
	/* if (params.slug === 'cc666658-5136-4086-bff3-71c36196a974') {
		return {
			title: 'Hello world!',
			content: 'Welcome to our blog. Lorem ipsum dolor sit amet...'
		};
	} else if (params.slug === '0f5d437e-fa6a-4f02-a000-697042565683') {
		return {
			title: 'Another Post',
			content: 'This is another blog post. Consectetur adipiscing elit...'
		};
	}

	error(404, 'Not found'); */

	interface Director {
		name: string;
		url: string;
	}

	interface CriticReview {
		source: string;
		rating: string;
		reviewUrl?: string;
	}

	interface Review {
		id: string;
		user: {
			name: string;
			imageUrl?: string;
		};
		rating: number;
		comment?: string;
		reviewDate: string;
		reviewUrl?: string;
		favoriteEpisodes?: {
			title: string;
			episodeNumber: number;
		}[];
		rank?: number;
		likes?: number;
	}

	interface StreamingPlatform {
		name: string;
		imageUrl?: string;
		url: string;
	}

	interface Series {
		title: string;
		titleUrl?: string;
		description?: string;
		rating?: Rating;
		thumbnailUrl?: string;
		backgroundUrl?: string;
		posterUrl?: string;
		episodesCount: number;
		episodesPerSeason: Record<string, number>;
		genres: string[];
		releasedAt: string;
		directors: Record<string, Director>;
		countries?: string[];
		viewingTime: {
			averagePerEpisode: number;
			total: number;
		};
		platforms?: StreamingPlatform[];
		criticReviews?: CriticReview[];
		userReviews?: Review[];
	}

	return {
		series: {
			title: 'A Murder at the End of the World',
			description:
				'A tech billionaire invites a group of ambitious people to compete in a high-stakes murder mystery weekend on a remote private island.',
			episodesCount: 8,
			episodesPerSeason: {
				'1': 8
			},
			posterUrl:
				'https://a.ltrbxd.com/resized/film-poster/1/0/8/9/5/2/7/1089527-a-murder-at-the-end-of-the-world-0-1000-0-1500-crop.jpg?v=d7b894a484',
			titleUrl: 'https://imgur.com/rxc7H52.png',
			rating: Rating.Rate16,
			genres: ['Mystery', 'Thriller', 'Drama'],
			releasedAt: '2023-11-22',
			directors: {
				'1': {
					name: 'Brit Marling',
					url: 'https://en.wikipedia.org/wiki/Brit_Marling'
				},
				'2': {
					name: 'Zal Batmanglij',
					url: 'https://en.wikipedia.org/wiki/Zal_Batmanglij'
				}
			},
			countries: ['US'],
			viewingTime: {
				averagePerEpisode: 50,
				total: 400
			},
			platforms: [
				{
					name: 'Hulu',
					url: 'https://www.hulu.com'
				}
			],
			userReviews: [
				{
					id: '1',
					user: {
						name: 'Maria Silva',
						imageUrl: 'https://i.pravatar.cc/150?img=1'
					},
					rating: 4.5,
					comment:
						'Uma série intrigante que mantém o mistério até o final. A ambientação gelada e isolada adiciona uma camada extra de tensão. Adorei!',
					reviewDate: '2024-01-15',
					favoriteEpisodes: [
						{
							title: 'Episódio 1',
							episodeNumber: 1
						},
						{
							title: 'Episódio 6',
							episodeNumber: 6
						}
					],
					rank: 2,
					likes: 34
				},
				{
					id: '2',
					user: {
						name: 'João Santos',
						imageUrl: 'https://i.pravatar.cc/150?img=12'
					},
					rating: 5,
					comment:
						'Perfeito do início ao fim! A mistura de tecnologia moderna com o clássico mistério de assassinato funciona surpreendentemente bem. Emma Corrin está brilhante.',
					reviewDate: '2024-02-03',
					rank: 1
				},
				{
					id: '3',
					user: {
						name: 'Ana Costa',
						imageUrl: 'https://i.pravatar.cc/150?img=5'
					},
					rating: 3.5,
					comment:
						'Boa série, mas o ritmo fica um pouco lento no meio. O final compensa, mas esperava mais tensão ao longo dos episódios.',
					reviewDate: '2024-01-28',
					favoriteEpisodes: [
						{
							title: 'Episódio 8',
							episodeNumber: 8
						}
					],
					rank: 3,
					likes: 12
				},
				{
					id: '4',
					user: {
						name: 'Pedro Oliveira'
					},
					rating: 4,
					comment:
						'Cinematografia impecável e uma premissa interessante. Alguns furos no roteiro, mas no geral é uma experiência muito envolvente.',
					reviewDate: '2024-02-10',
					rank: 4,
					likes: 7
				},
				{
					id: '5',
					user: {
						name: 'Carla Mendes',
						imageUrl: 'https://i.pravatar.cc/150?img=9'
					},
					rating: 4.5,
					comment:
						'Adorei a forma como a série explora temas de vigilância e privacidade. O mistério é bem construído e as reviravoltas são satisfatórias.',
					reviewDate: '2024-01-20',
					favoriteEpisodes: [
						{
							title: 'Episódio 4',
							episodeNumber: 4
						},
						{
							title: 'Episódio 7',
							episodeNumber: 7
						}
					],
					rank: 5,
					likes: 19
				}
			]
		} as Series
	};
};
