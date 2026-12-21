import type { INodeProperties } from 'n8n-workflow';
import { commonOptions, targetFields } from './shared';

const showCreate = { resource: ['post'], operation: ['create'] };

export const postDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['post'] } },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a post',
				description: 'Add a link, text or image post to your Facebook Pages',
				routing: { request: { method: 'POST', url: '/posts' } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a post',
				description: 'Get a post and its status on each Page',
				routing: { request: { method: 'GET', url: '=/posts/{{ $parameter.postId }}' } },
			},
		],
		default: 'create',
	},
	...targetFields('post'),
	{
		displayName: 'Message',
		name: 'message',
		type: 'string',
		typeOptions: { rows: 4 },
		default: '',
		description: 'The text of the post',
		displayOptions: { show: showCreate },
		routing: { send: { type: 'body', property: 'message' } },
	},
	{
		displayName: 'Link',
		name: 'link',
		type: 'string',
		default: '',
		placeholder: 'https://example.com/article',
		description:
			'Article URL. Added to the post for a link post, or to the first comment for an image post.',
		displayOptions: { show: showCreate },
		routing: { send: { type: 'body', property: 'link' } },
	},
	{
		displayName: 'Image URLs',
		name: 'imageUrls',
		type: 'string',
		default: '',
		placeholder: 'https://example.com/photo.jpg',
		description: 'Public JPG, PNG or WEBP images, up to 10, separated by commas or new lines',
		displayOptions: { show: showCreate },
		routing: {
			send: {
				type: 'body',
				property: 'image_urls',
				value:
					'={{ $value ? String($value).split(/[\\n,]+/).map(s => s.trim()).filter(s => s) : undefined }}',
			},
		},
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showCreate },
		options: [
			...commonOptions(),
			{
				displayName: 'First Comment',
				name: 'firstComment',
				type: 'string',
				typeOptions: { rows: 2 },
				default: '',
				description: 'Text of the first comment',
				routing: { send: { type: 'body', property: 'first_comment' } },
			},
			{
				displayName: 'Link Domain',
				name: 'domain',
				type: 'string',
				default: 'platform',
				description:
					'"platform" (UpNext link domain), "original" (keep your URL), "rotation" (Domain Rotation) or a custom domain ID',
				routing: { send: { type: 'body', property: 'domain' } },
			},
			{
				displayName: 'Link Placement',
				name: 'linkIn',
				type: 'options',
				options: [
					{ name: 'First Comment', value: 'comment' },
					{ name: 'Post Text', value: 'message' },
				],
				default: 'comment',
				description:
					'Where to put the link. Default: first comment for image posts, post text otherwise.',
				routing: { send: { type: 'body', property: 'link_in' } },
			},
			{
				displayName: 'Link Preview Description',
				name: 'previewDescription',
				type: 'string',
				default: '',
				routing: { send: { type: 'body', property: 'link_preview.description' } },
			},
			{
				displayName: 'Link Preview Image URL',
				name: 'previewImageUrl',
				type: 'string',
				default: '',
				routing: { send: { type: 'body', property: 'link_preview.image_url' } },
			},
			{
				displayName: 'Link Preview Title',
				name: 'previewTitle',
				type: 'string',
				default: '',
				routing: { send: { type: 'body', property: 'link_preview.title' } },
			},
			{
				displayName: 'Link Tracking',
				name: 'linkTracking',
				type: 'boolean',
				default: true,
				description: 'Whether to count clicks on the link',
				routing: { send: { type: 'body', property: 'link_tracking' } },
			},
		],
	},
	{
		displayName: 'Post ID',
		name: 'postId',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID returned when the post was created',
		displayOptions: { show: { resource: ['post'], operation: ['get'] } },
	},
];
