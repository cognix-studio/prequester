export { GitHubProvider } from './github.js';
export { BitbucketProvider } from './bitbucket.js';

import { GitHubProvider } from './github.js';
import { BitbucketProvider } from './bitbucket.js';
import type { GitProvider } from '../types/index.js';

export type ProviderType = 'github' | 'bitbucket';

export interface ProviderConfig {
  type: ProviderType;
  credentials: {
    github?: {
      token: string;
    };
    bitbucket?: {
      username: string;
      appPassword: string;
    };
  };
}

export function createProvider(config: ProviderConfig): GitProvider {
  switch (config.type) {
    case 'github':
      if (!config.credentials.github?.token) {
        throw new Error('GitHub token is required');
      }
      return new GitHubProvider(config.credentials.github.token);
    
    case 'bitbucket':
      if (!config.credentials.bitbucket?.username || !config.credentials.bitbucket?.appPassword) {
        throw new Error('Bitbucket username and app password are required');
      }
      return new BitbucketProvider(
        config.credentials.bitbucket.username,
        config.credentials.bitbucket.appPassword
      );
    
    default:
      throw new Error(`Unsupported provider type: ${config.type}`);
  }
}