import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../server/guides.json', import.meta.url), 'utf8'))
const guides = JSON.stringify(data).replaceAll("'", "''")
console.log(`INSERT INTO yatrihub.destinations(slug, position, guide)
SELECT value->>'slug', ordinality-1, value
FROM jsonb_array_elements('${guides}'::jsonb) WITH ORDINALITY
ON CONFLICT(slug) DO UPDATE SET guide=EXCLUDED.guide, position=EXCLUDED.position;`)
