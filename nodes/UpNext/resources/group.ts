import type { INodeProperties } from 'n8n-workflow';

export const groupDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['group'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a page group',
				description: 'Get a Page Group with its Pages and posts per day',
				routing: { request: { method: 'GET', url: '=/groups/{{ $parameter.groupId }}' } },
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many page groups',
				description: 'List your Page Groups',
				routing: {
					request: { method: 'GET', url: '/groups' },
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'data' } }] },
				},
			},
			{
				name: 'Set Posts Per Day',
				value: 'update',
				action: 'Set posts per day of a page group',
				description: 'Change how many posts per day a group publishes (Auto times)',
				routing: { request: { method: 'PATCH', url: '=/groups/{{ $parameter.groupId }}' } },
			},
		],
		default: 'getAll',
	},
	{
		displayName: 'Page Group Name or ID',
		name: 'groupId',
		type: 'options',
		typeOptions: { loadOptionsMethod: 'getGroups' },
		required: true,
		default: '',
		description:
			'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
		displayOptions: { show: { resource: ['group'], operation: ['get', 'update'] } },
	},
	{
		displayName: 'Posts Per Day',
		name: 'postsPerDay',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 24 },
		required: true,
		default: 10,
		description: 'From 1 to 24. UpNext plans the new times from today.',
		displayOptions: { show: { resource: ['group'], operation: ['update'] } },
		routing: { send: { type: 'body', property: 'posts_per_day' } },
	},
];
