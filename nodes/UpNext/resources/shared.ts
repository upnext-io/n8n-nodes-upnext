import type { INodeProperties } from 'n8n-workflow';

export function targetFields(resource: string): INodeProperties[] {
	const show = { resource: [resource], operation: ['create'] };
	return [
		{
			displayName: 'Publish To',
			name: 'target',
			type: 'options',
			noDataExpression: true,
			displayOptions: { show },
			options: [
				{
					name: 'Page Group',
					value: 'group',
					description: "Every Page of a group, at the group's time slots",
				},
				{
					name: 'Selected Pages',
					value: 'pages',
					description: 'Only the Pages you choose',
				},
			],
			default: 'group',
		},
		{
			displayName: 'Page Group Name or ID',
			name: 'groupId',
			type: 'options',
			typeOptions: { loadOptionsMethod: 'getGroups' },
			required: true,
			default: '',
			description:
				'The Page Group to publish to. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
			displayOptions: { show: { ...show, target: ['group'] } },
			routing: { send: { type: 'body', property: 'group_id' } },
		},
		{
			displayName: 'Page Names or IDs',
			name: 'pageIds',
			type: 'multiOptions',
			typeOptions: { loadOptionsMethod: 'getPages' },
			required: true,
			default: [],
			description:
				'The Pages to publish to. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
			displayOptions: { show: { ...show, target: ['pages'] } },
			routing: { send: { type: 'body', property: 'page_ids' } },
		},
		{
			displayName: 'When',
			name: 'mode',
			type: 'options',
			displayOptions: { show },
			options: [
				{ name: 'Add to Queue', value: 'queue', description: 'Next free time slot of the group' },
				{ name: 'Post Next', value: 'post_next', description: 'Front of the queue' },
				{ name: 'Post Now', value: 'now', description: 'Publish immediately' },
				{ name: 'Schedule', value: 'scheduled', description: 'At an exact date and time' },
			],
			default: 'queue',
			routing: { send: { type: 'body', property: 'mode' } },
		},
		{
			displayName: 'Scheduled At',
			name: 'scheduledAt',
			type: 'dateTime',
			required: true,
			default: '',
			description: 'Date and time to publish',
			displayOptions: { show: { ...show, mode: ['scheduled'] } },
			routing: { send: { type: 'body', property: 'scheduled_at' } },
		},
	];
}

export function commonOptions(): INodeProperties[] {
	return [
		{
			displayName: 'Auto-Delete After (Minutes)',
			name: 'autoDeleteMinutes',
			type: 'number',
			typeOptions: { minValue: 1 },
			default: 1440,
			description:
				'Delete the post from Facebook after this many minutes (Auto-delete must be on in your workspace)',
			routing: { send: { type: 'body', property: 'auto_delete_minutes' } },
		},
		{
			displayName: 'Delay Between Pages (Minutes)',
			name: 'spacingMinutes',
			type: 'number',
			typeOptions: { minValue: 0, maxValue: 60 },
			default: 2,
			routing: { send: { type: 'body', property: 'spacing_minutes' } },
		},
		{
			displayName: 'Idempotency Key',
			name: 'idempotencyKey',
			type: 'string',
			default: '',
			description:
				'Any unique text, such as the article URL. A retried request with the same key never creates a second post.',
			routing: { request: { headers: { 'Idempotency-Key': '={{ $value }}' } } },
		},
	];
}
