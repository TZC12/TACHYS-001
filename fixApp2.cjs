const fs = require('fs');
const path = 'e:/ZiXin Web002/src/StorefrontApp.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/<Navbar[\s\S]*?onCartClick=\{\(\) => setIsCartOpen\(true\)\}\s*\/>/, '<MegaDropdown onCartClick={() => setIsCartOpen(true)} onSearchClick={() => setIsSearchOpen(true)} navigate={navigate} />');

fs.writeFileSync(path, content);
console.log('Navbar Replaced');
