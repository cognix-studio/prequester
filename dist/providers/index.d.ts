export { GitHubProvider } from './github.js';
export { BitbucketProvider } from './bitbucket.js';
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
export declare function createProvider(config: ProviderConfig): GitProvider;
//# sourceMappingURL=index.d.ts.map