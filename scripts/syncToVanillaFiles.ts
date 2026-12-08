import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('public/UNILOOP/Frontend');
const files: {
  path: string;
  filename: string;
  category: 'HTML' | 'CSS' | 'JavaScript' | 'Configuration' | 'Documentation';
  description: string;
  content: string;
}[] = [];

function getCategory(filePath: string): 'HTML' | 'CSS' | 'JavaScript' | 'Configuration' | 'Documentation' {
  if (filePath.endsWith('.html')) return 'HTML';
  if (filePath.endsWith('.css')) return 'CSS';
  if (filePath.endsWith('.js')) return 'JavaScript';
  if (filePath.endsWith('.json')) return 'Configuration';
  return 'Documentation';
}

function getDescription(filename: string): string {
  switch (filename) {
    case 'index.html':
      return 'Homepage HTML with premium dark navy hero, two overlapping floating glass cards (Casio Calculator & DBMS Textbook), floating AI Price Check notification, category grid, and 4-step loop flow.';
    case 'marketplace.html':
      return 'Marketplace discovery page with dual synced search, category tabs, sort options, and live product grid.';
    case 'product.html':
      return 'Detailed product view with gallery, AI pricing analysis, condition badge, and safe campus pickup spot.';
    case 'create-listing.html':
      return 'Sell an item form with camera photo upload, AI vision scanner overlay, and client price simulator.';
    case 'profile.html':
      return 'Student ID profile with verification badge, registration ID toggle, active listings, and wishlist.';
    case 'login.html':
      return 'Student login page with registration ID credentials, demo fill buttons, and campus security info.';
    case 'signup.html':
      return 'Student registration page with college domain check, registration number validation, and course picker.';
    case 'chat.html':
      return 'LoopChat student-to-student campus meetup messaging with active item bar and quick responses.';
    case 'wanted.html':
      return 'Campus Wanted Board with request cards, urgency tags, student avatars, and post request modal.';
    case 'exchange.html':
      return 'Loop Exchange barter swap page with direct product-for-product trade proposals and parity checks.';
    case 'global.css':
      return 'Universal UNILOOP design tokens, Google Fonts Plus Jakarta Sans and Space Grotesk @import, navbar, and buttons.';
    case 'animations.css':
      return 'Floating keyframes (floatSlow, floatReverse, floatPill), glowing radial pulses, and shimmer text.';
    case 'auth.css':
      return 'Authentication card styling, floating ambient glow orbs, and input validation states.';
    case 'home.css':
      return 'Hero section layout, glassmorphic cards, overlapping coordinates, categories grid, and impact calculator.';
    case 'marketplace.css':
      return 'Marketplace filter tabs, price range filters, search suggestion chips, and responsive product cards.';
    case 'product.css':
      return 'Product gallery, campus safe zone container, price block, and verified seller identity card.';
    case 'listing.css':
      return 'Listing form inputs, AI vision laser scanner HUD, and interactive depreciation simulator.';
    case 'profile.css':
      return 'Student profile hero, masked ID widget, reputation badges, and tab content.';
    case 'chat.css':
      return 'Two-column chat layout, message bubbles, seller identity bar, and quick reply chips.';
    case 'wanted.css':
      return 'Wanted board hero, urgency pills, budget ranges, and request submission modal.';
    case 'exchange.css':
      return 'Exchange swap cards, offer modal, and product-for-product trade details.';
    case 'global.js':
      return 'Shared state manager, sample products data store, and search synchronization.';
    case 'animations.js':
      return 'IntersectionObserver scroll reveal animations and micro-interaction binders.';
    case 'auth.js':
      return 'Student authentication, local session persistence, navbar state sync, and ID validation.';
    case 'home.js':
      return 'Homepage interactive calculator, desktop 3D parallax tilt, and trending items renderer.';
    case 'marketplace.js':
      return 'Marketplace filtering, multi-keyword search, price range filter, and wishlist toggle.';
    case 'product.js':
      return 'Product details dynamic loader, URL param parser, and photo change modal binder.';
    case 'listing.js':
      return 'Listing creation validator, photo upload handler, and AI depreciation price simulator.';
    case 'profile.js':
      return 'Profile data binder, registration number masking toggle, and user listing tabs.';
    case 'chat.js':
      return 'LoopChat messaging simulator, quick reply sender, and chat switching.';
    case 'wanted.js':
      return 'Wanted board filter handlers and new request creation modal.';
    case 'exchange.js':
      return 'Exchange barter swap listings and proposal submission modal.';
    case 'settings.json':
      return 'VS Code Live Server configuration file (port 5500, auto-save, root path).';
    case 'README.md':
      return 'Complete project presentation guide, folder structure, and VS Code Live Server instructions.';
    default:
      return `${filename} source code file for UNILOOP.`;
  }
}

function walkDir(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.isFile()) {
      const relPath = path.relative(path.resolve('public'), fullPath).replace(/\\/g, '/');
      const content = fs.readFileSync(fullPath, 'utf-8');
      files.push({
        path: relPath,
        filename: entry.name,
        category: getCategory(entry.name),
        description: getDescription(entry.name),
        content,
      });
    }
  }
}

walkDir(baseDir);

// Also add README.md
const readmePath = path.resolve('public/UNILOOP/README.md');
if (fs.existsSync(readmePath)) {
  const readmeContent = fs.readFileSync(readmePath, 'utf-8');
  files.push({
    path: 'UNILOOP/README.md',
    filename: 'README.md',
    category: 'Documentation',
    description: getDescription('README.md'),
    content: readmeContent,
  });
}

// Generate the TypeScript file content
const tsContent = `// Complete standalone Vanilla HTML5/CSS3/JavaScript files for UNILOOP
// Structured for Visual Studio Code + Live Server

export interface CodeFile {
  path: string;
  filename: string;
  category: 'HTML' | 'CSS' | 'JavaScript' | 'Configuration' | 'Documentation';
  description: string;
  content: string;
}

export const VANILLA_PROJECT_FILES: CodeFile[] = ${JSON.stringify(files, null, 2)};
`;

fs.writeFileSync(path.resolve('src/data/vanillaFiles.ts'), tsContent, 'utf-8');
console.log(`Successfully synchronized ${files.length} files into src/data/vanillaFiles.ts`);
