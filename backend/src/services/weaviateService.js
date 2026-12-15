import { env } from '../config/env.js';

// Reuse existing sandbox collection when Weaviate free tier caps collections at 1,
// isolated via kind = "portfolio_knowledge" so existing Doc_Analyzer data is untouched.
const WEAVIATE_CLASS = 'NotesAnalyzerDocumentPages';
const PORTFOLIO_KIND = 'portfolio_knowledge';

function weaviateHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${env.weaviateApiKey}`,
  };
}

export async function ensureWeaviateSchema() {
  if (!env.weaviateUrl || !env.weaviateApiKey) {
    console.warn('Weaviate credentials not configured; skipping schema setup.');
    return false;
  }

  const schemaRes = await fetch(`${env.weaviateUrl}/v1/schema`, {
    headers: weaviateHeaders(),
    signal: AbortSignal.timeout(4000),
  });
  if (!schemaRes.ok) {
    throw new Error(`Weaviate schema check failed: ${schemaRes.status}`);
  }
  const schema = await schemaRes.json();
  const exists = (schema.classes || []).some((c) => c.class === WEAVIATE_CLASS);

  if (!exists) {
    const createRes = await fetch(`${env.weaviateUrl}/v1/schema`, {
      method: 'POST',
      headers: weaviateHeaders(),
      body: JSON.stringify({
        class: WEAVIATE_CLASS,
        description: 'Document and portfolio knowledge chunks',
        vectorizer: 'none',
        invertedIndexConfig: {
          bm25: { b: 0.75, k1: 1.2 },
        },
        properties: [
          { name: 'document_id', dataType: ['text'], tokenization: 'word' },
          { name: 'kind', dataType: ['text'], tokenization: 'word' },
          { name: 'page_number', dataType: ['int'] },
          { name: 'chunk_number', dataType: ['int'] },
          { name: 'text', dataType: ['text'], tokenization: 'word' },
          { name: 'index_version', dataType: ['int'] },
        ],
      }),
    });
    if (!createRes.ok) {
      const msg = await createRes.text();
      throw new Error(`Weaviate class creation failed: ${createRes.status} ${msg}`);
    }
  }
  return true;
}

export async function clearWeaviateKnowledge() {
  if (!env.weaviateUrl || !env.weaviateApiKey) return;

  const delRes = await fetch(`${env.weaviateUrl}/v1/batch/objects`, {
    method: 'DELETE',
    headers: weaviateHeaders(),
    body: JSON.stringify({
      match: {
        class: WEAVIATE_CLASS,
        where: {
          path: ['kind'],
          operator: 'Equal',
          valueText: PORTFOLIO_KIND,
        },
      },
    }),
  });
  if (!delRes.ok) {
    console.warn('Weaviate clear warning:', await delRes.text());
  }
}

export async function indexPortfolioChunks(chunks) {
  await ensureWeaviateSchema();
  await clearWeaviateKnowledge();

  const objects = chunks.map((chunk, idx) => ({
    class: WEAVIATE_CLASS,
    properties: {
      document_id: `${chunk.section} :: ${chunk.title}${chunk.sourceUrl ? ` :: ${chunk.sourceUrl}` : ''}`,
      kind: PORTFOLIO_KIND,
      page_number: 1,
      chunk_number: idx + 1,
      text: `[${chunk.section}] ${chunk.title}\n${chunk.content}`,
      index_version: 1,
    },
  }));

  const batchRes = await fetch(`${env.weaviateUrl}/v1/batch/objects`, {
    method: 'POST',
    headers: weaviateHeaders(),
    body: JSON.stringify({ objects }),
  });

  if (!batchRes.ok) {
    const msg = await batchRes.text();
    throw new Error(`Weaviate batch insert failed: ${batchRes.status} ${msg}`);
  }

  return objects.length;
}

export async function searchWeaviateKnowledge(query, limit = 6) {
  if (!env.weaviateUrl || !env.weaviateApiKey) return [];

  const sanitized = query.replace(/["\\]/g, ' ').trim();
  if (!sanitized) return [];

  const graphqlQuery = `
    {
      Get {
        ${WEAVIATE_CLASS}(
          where: {
            path: ["kind"]
            operator: Equal
            valueText: "${PORTFOLIO_KIND}"
          }
          bm25: {
            query: "${sanitized}"
            properties: ["document_id^2", "text"]
          }
          limit: ${limit}
        ) {
          document_id
          text
          _additional {
            score
          }
        }
      }
    }
  `;

  try {
    const res = await fetch(`${env.weaviateUrl}/v1/graphql`, {
      method: 'POST',
      headers: weaviateHeaders(),
      body: JSON.stringify({ query: graphqlQuery }),
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const hits = data?.data?.Get?.[WEAVIATE_CLASS] || [];
    return hits.map((h) => {
      const [section = 'Portfolio', title = 'Knowledge', sourceUrl = ''] = (h.document_id || '').split(' :: ');
      return {
        section,
        title,
        content: h.text || '',
        sourceUrl,
        score: h._additional?.score,
      };
    });
  } catch (err) {
    console.warn('Weaviate query error:', err.message);
    return [];
  }
}
