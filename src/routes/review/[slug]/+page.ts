import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	if (params.slug === 'cc666658-5136-4086-bff3-71c36196a974') {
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

	error(404, 'Not found');
};
