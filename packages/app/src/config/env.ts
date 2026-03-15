/**
 * Environment configuration.
 * Load from .env.staging / .env.deploy via ENVFILE= when building.
 */

export type EnvConfig = {
  ENV: 'development' | 'staging' | 'production';
  API_URL: string;
};

const defaults: EnvConfig = {
  ENV: 'development',
  API_URL: 'http://localhost:4000/graphql',
};

/**
 * Load config from process.env (set by react-native-config or ENVFILE at build time).
 * For RN, use react-native-dotenv or similar and map env vars here.
 */
export function getConfig(): EnvConfig {
  return {
    ENV: (process.env.ENV as EnvConfig['ENV']) ?? defaults.ENV,
    API_URL: process.env.API_URL ?? defaults.API_URL,
  };
}

let cached: EnvConfig | null = null;

export function getConfigCached(): EnvConfig {
  if (!cached) cached = getConfig();
  return cached;
}
