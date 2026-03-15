import type { CodegenConfig } from '@graphql-codegen/cli';
import { existsSync } from 'fs';

const schemaFile = 'graphql.schema.json';
const schemaUrl = process.env.GRAPHQL_ENDPOINT || process.env.API_URL || 'https://your-api.com/graphql';
const updateSchema = process.argv.includes('--update');
const schema =
  updateSchema ? schemaUrl : existsSync(schemaFile) ? schemaFile : './src/store/schema.graphql';

const config: CodegenConfig = {
  schema,
  documents: ['./src/**/*.graphql'],
  generates: {
    // When using --update: write introspection schema to JSON
    ...(updateSchema && {
      [schemaFile]: { plugins: ['introspection'] },
    }),
    // Shared base types (schema types)
    'src/types/gql-base-types.ts': {
      plugins: ['typescript'],
      config: { namingConvention: 'keep' },
    },
    // Types and operations next to each .graphql file
    'src/': {
      preset: 'near-operation-file',
      presetConfig: {
        extension: '.generated.ts',
        baseTypesPath: 'types/gql-base-types.ts',
      },
      plugins: ['typescript-operations'],
      config: {
        inlineFragmentTypes: 'combine',
        exportFragmentSpreadSubTypes: true,
      },
    },
  },
  // Optional: format generated files (requires prettier installed)
  // hooks: { afterOneFileWrite: ['prettier --write'] },
};

export default config;
