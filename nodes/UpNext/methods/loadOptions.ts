import type { ILoadOptionsFunctions, INodePropertyOptions } from 'n8n-workflow';

const BASE_URL = 'https://upnext.io/api/v1';

type GroupRow = { id: number; name: string; page_ids?: number[]; posts_per_day?: number };
type PageRow = { id: number; name: string; facebook_name?: string };

export async function getGroups(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
	const response = (await this.helpers.httpRequestWithAuthentication.call(this, 'upNextApi', {
		method: 'GET',
		url: `${BASE_URL}/groups`,
		json: true,
	})) as { data?: GroupRow[] };
	return (response.data ?? []).map((group) => ({
		name: group.name,
		value: group.id,
		description: `${group.page_ids?.length ?? 0} Pages · ${group.posts_per_day ?? 0} posts per day`,
	}));
}

export async function getPages(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
	const response = (await this.helpers.httpRequestWithAuthentication.call(this, 'upNextApi', {
		method: 'GET',
		url: `${BASE_URL}/pages`,
		json: true,
	})) as { data?: PageRow[] };
	return (response.data ?? []).map((page) => ({
		name: page.name,
		value: page.id,
		description:
			page.facebook_name && page.facebook_name !== page.name ? page.facebook_name : undefined,
	}));
}
