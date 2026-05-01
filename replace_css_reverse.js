const fs = require('fs');
const path = require('path');

const indexPaths = [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'HF', 'api', 'public', 'index.html')
];

indexPaths.forEach(indexPath => {
    if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, 'utf8');
        
        // Update root CSS to dark mode with white text/outlines
        content = content.replace(
            /:root\s*\{\s*--bg:\s*#ffffff;\s*--bg-secondary:\s*#f0f0f0;\s*--primary:\s*#000000;\s*--secondary:\s*#333333;\s*--accent:\s*#dddddd;\s*--text:\s*#000000;\s*--text-dim:\s*#888888;\s*--border:\s*#cccccc;\s*--hover:\s*#e0e0e0;\s*--danger:\s*#ff3e3e;\s*\}/,
            `:root {
      --bg: #000000;
      --bg-secondary: #111111;
      --primary: #ffffff;
      --secondary: #aaaaaa;
      --accent: #222222;
      --text: #ffffff;
      --text-dim: #888888;
      --border: #333333;
      --hover: #1a1a1a;
      --danger: #ff3e3e;
    }`
        );

        fs.writeFileSync(indexPath, content, 'utf8');
        console.log(`Reversed CSS in: ${indexPath}`);
    }
});
