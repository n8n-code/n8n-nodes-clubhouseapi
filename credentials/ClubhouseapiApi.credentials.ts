import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ClubhouseapiApi implements ICredentialType {
        name = 'N8nDevClubhouseapiApi';

        displayName = 'Clubhouseapi';

        icon: Icon = { light: 'file:../nodes/Clubhouseapi/clubhouseapi.svg', dark: 'file:../nodes/Clubhouseapi/clubhouseapi.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://www.clubhouseapi.com/api/',
                        required: true,
                        placeholder: 'https://www.clubhouseapi.com/api/',
                        description: 'The base URL of your Clubhouseapi server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
