import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class UpNextApi implements ICredentialType {
	name = 'upNextApi';

	displayName = 'UpNext API';

	icon: Icon = { light: 'file:../icons/upnext.svg', dark: 'file:../icons/upnext.dark.svg' };

	documentationUrl = 'https://upnext.io/api/#authentication';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			placeholder: 'upn_...',
			description: 'Create a key in UpNext under Tools → API. It is shown only once.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://upnext.io/api/v1',
			url: '/me',
			method: 'GET',
		},
	};
}
