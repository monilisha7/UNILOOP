import fs from 'fs';
import path from 'path';
import { VANILLA_PROJECT_FILES } from '../src/data/vanillaFiles';

const publicDir = path.resolve('public');

for (const file of VANILLA_PROJECT_FILES) {
  const destPath = path.join(publicDir, file.path);
  const dir = path.dirname(destPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(destPath, file.content, 'utf-8');
  console.log('Wrote file to public:', file.path);
}

console.log('Successfully exported all vanilla project files to public/UNILOOP/');
