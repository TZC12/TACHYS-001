const fs = require('fs');
const path = 'e:/ZiXin Web002/src/StorefrontApp.tsx';
let content = fs.readFileSync(path, 'utf8');

if (!content.includes('<DynamicIslandAssistant />')) {
  content = content.replace(
    "import { MegaDropdown } from './components/MegaDropdown';",
    "import { MegaDropdown } from './components/MegaDropdown';\nimport { DynamicIslandAssistant } from './components/DynamicIslandAssistant';"
  );
  content = content.replace(
    /<\/main>\n\n\s*<Footer \/>\n\s*<\/div>/,
    '</main>\n\n        <Footer />\n        {route.page === "home" && <DynamicIslandAssistant />}\n      </div>'
  );
  fs.writeFileSync(path, content);
  console.log('Dynamic Island Injected');
}
