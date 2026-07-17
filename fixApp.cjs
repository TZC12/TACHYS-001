const fs = require('fs');
const path = 'e:/ZiXin Web002/src/StorefrontApp.tsx';
let content = fs.readFileSync(path, 'utf8');

// Import MegaDropdown
content = content.replace(
  "import { api } from './lib/api';",
  "import { api } from './lib/api';\nimport { MegaDropdown } from './components/MegaDropdown';"
);

// Delete the old Navbar
content = content.replace(/const Navbar = \(\{[\s\S]*?(?=export default function StorefrontApp\(\) \{)/, '');

// Replace Navbar rendering
content = content.replace(
  /<Navbar\s+cartCount=\{[^\}]+\}\s+products=\{[^\}]+\}\s+currentPage=\{[^\}]+\}\s+onNavigate=\{handleNavigate\}\s+onSearchClick=\{[^\}]+\}\s+onCartClick=\{[^\}]+\}\s+\/>/,
  '<MegaDropdown onCartClick={() => setIsCartOpen(true)} onSearchClick={() => setIsSearchOpen(true)} navigate={handleNavigate} />'
);

fs.writeFileSync(path, content);
console.log('StorefrontApp updated');
