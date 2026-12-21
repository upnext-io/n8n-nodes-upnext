import type { INodeProperties } from 'n8n-workflow';

export const pageDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['page'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many pages',
				description: 'List the Facebook Pages connected to UpNext',
				routing: {
					request: { method: 'GET', url: '/pages' },
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'data' } }] },
				},
			},
		],
		default: 'getAll',
	},
];
