import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { postDescription } from './resources/post';
import { reelDescription } from './resources/reel';
import { groupDescription } from './resources/group';
import { pageDescription } from './resources/page';
import { getGroups, getPages } from './methods/loadOptions';

export class UpNext implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'UpNext',
		name: 'upNext',
		icon: { light: 'file:../../icons/upnext.svg', dark: 'file:../../icons/upnext.dark.svg' },
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Publish posts and Reels to many Facebook Pages with UpNext',
		defaults: {
			name: 'UpNext',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'upNextApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://upnext.io/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Page', value: 'page' },
					{ name: 'Page Group', value: 'group' },
					{ name: 'Post', value: 'post' },
					{ name: 'Reel', value: 'reel' },
				],
				default: 'post',
			},
			...postDescription,
			...reelDescription,
			...groupDescription,
			...pageDescription,
		],
	};

	methods = {
		loadOptions: {
			getGroups,
			getPages,
		},
	};
}
