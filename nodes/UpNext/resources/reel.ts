import type { INodeProperties } from 'n8n-workflow';
import { commonOptions, targetFields } from './shared';

const showCreate = { resource: ['reel'], operation: ['create'] };

export const reelDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['reel'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a reel',
				description: 'Publish a Reel from a video URL on your Facebook Pages',
				routing: { request: { method: 'POST', url: '/reels', timeout: 300000 } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a reel',
				description: 'Get a Reel and its status on each Page',
				routing: { request: { method: 'GET', url: '=/reels/{{ $parameter.reelId }}' } },
			},
		],
		default: 'create',
	},
	...targetFields('reel'),
	{
		displayName: 'Video URL',
		name: 'videoUrl',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'https://example.com/reel.mp4',
		description: 'Public link to an MP4 video, up to 1 GB',
		displayOptions: { show: showCreate },
		routing: { send: { type: 'body', property: 'video_url' } },
	},
	{
		displayName: 'Description',
		name: 'message',
		type: 'string',
		typeOptions: { rows: 3 },
		default: '',
		description: 'The text of the Reel',
		displayOptions: { show: showCreate },
		routing: { send: { type: 'body', property: 'message' } },
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showCreate },
		options: [...commonOptions()],
	},
	{
		displayName: 'Reel ID',
		name: 'reelId',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID returned when the Reel was created',
		displayOptions: { show: { resource: ['reel'], operation: ['get'] } },
	},
];
