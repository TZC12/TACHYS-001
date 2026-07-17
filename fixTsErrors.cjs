const fs = require('fs');
let path = 'e:/ZiXin Web - 副本/src/components/ProductDetailsPage.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(
  /import { Navbar } from '\.\.\/App';/,
  "import { MegaDropdown } from './MegaDropdown';"
);
content = content.replace(
  /<Navbar /g,
  '<MegaDropdown '
);

fs.writeFileSync(path, content);
console.log('ProductDetailsPage updated');

path = 'e:/ZiXin Web - 副本/src/components/StorefrontAccountPage.tsx';
if (fs.existsSync(path)) {
  content = fs.readFileSync(path, 'utf8');
  if (!content.includes("import React")) {
    content = "import React from 'react';\n" + content;
    fs.writeFileSync(path, content);
    console.log('StorefrontAccountPage updated');
  }
}
