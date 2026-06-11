import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';

export class GoogleapisRuntimeconfig implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Runtimeconfig',
		name: 'N8nDevGoogleapisRuntimeconfig',
		icon: { light: 'file:./googleapis-runtimeconfig.png', dark: 'file:./googleapis-runtimeconfig.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Runtime Configurator dynamically configures GCP variables, setting Watchers and Waiters for changes.',
		defaults: { name: 'Googleapis Runtimeconfig' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisRuntimeconfigApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription
		],
	};
}
