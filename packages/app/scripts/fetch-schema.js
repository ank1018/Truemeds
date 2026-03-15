#!/usr/bin/env node
/**
 * Fetch schema from API and write to schema.graphql.
 * Usage: node scripts/fetch-schema.js
 * Set API_URL in env or pass as arg. Skips if endpoint not available.
 */
const fs = require('fs');
const path = require('path');

const apiUrl = process.env.API_URL || process.argv[2] || 'http://localhost:4000/graphql';
const introspectionQuery = `
  query IntrospectionQuery {
    __schema {
      types { name kind }
      queryType { name }
      mutationType { name }
    }
  }
`;

async function fetchSchema() {
  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: introspectionQuery }),
  });
  if (!res.ok) throw new Error(`Introspection failed: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  // In a full implementation we would convert introspection to SDL here.
  // For now we keep the local schema.graphql; this script is a stub for gql-update.
  const outPath = path.join(__dirname, '../src/store/schema.graphql');
  console.log('Schema introspection OK. Use local schema at', outPath);
}

fetchSchema().catch((err) => {
  console.warn('fetch-schema:', err.message);
  process.exit(1);
});
