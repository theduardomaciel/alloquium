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
			rating: Rating.Rate16,
			genres: ['Mystery', 'Thriller', 'Drama'],
			releasedAt: '2023-11-22',
			directors: {
				'1': {
					name: 'Rian Johnson',
					url: 'https://en.wikipedia.org/wiki/Rian_Johnson'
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
			]
		} as Series
	};
};
