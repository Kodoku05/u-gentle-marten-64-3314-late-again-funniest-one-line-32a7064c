import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Sorry I'm late, my landlord changed my locks as a surprise and left the new key inside.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Ensure the configured output directory exists before writing the entry.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
