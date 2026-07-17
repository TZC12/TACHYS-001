const fs = require('fs');
const path = 'e:/ZiXin Web - ¸±±¾/src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  "import { PRODUCT_IMAGES } from './constants';",
  "import { PRODUCT_IMAGES } from './constants';\nimport { MegaDropdown } from './components/MegaDropdown';\nimport { NeoPromotionalCarousel } from './components/NeoPromotionalCarousel';\nimport { DynamicIslandAssistant } from './components/DynamicIslandAssistant';"
);

content = content.replace(/const CATEGORIES = \[\s*[\s\S]*?\];\s*export const Navbar = [\s\S]*?(?=const Hero = \(\) => \{)/, '');

content = content.replace(
  /<Navbar onCartClick=\{\(\) => setIsCartOpen\(true\)\} onSearchClick=\{\(\) => setIsSearchOpen\(true\)\} navigate=\{navigate\} \/>/,
  '<MegaDropdown onCartClick={() => setIsCartOpen(true)} onSearchClick={() => setIsSearchOpen(true)} navigate={navigate} />'
);

content = content.replace(
  /<Hero \/>/,
  '<Hero />\n            <NeoPromotionalCarousel />'
);

content = content.replace(
  /<\/div>\n\s*\);\n\}\n?$/,
  '      {currentPage === "home" && <DynamicIslandAssistant />}\n    </div>\n  );\n}\n'
);

fs.writeFileSync(path, content);
console.log('App.tsx updated successfully');
