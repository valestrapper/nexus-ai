const fs = require('fs');
const path = require('path');

// 1. Replace CSS variables in index.html and HF/api/public/index.html
const indexPaths = [
    path.join(__dirname, 'index.html'),
    path.join(__dirname, 'HF', 'api', 'public', 'index.html')
];

indexPaths.forEach(indexPath => {
    if (fs.existsSync(indexPath)) {
        let content = fs.readFileSync(indexPath, 'utf8');
        
        // Update root CSS
        content = content.replace(
            /:root\s*\{\s*--bg:\s*#0d0208;\s*--bg-secondary:\s*#0a0a0a;\s*--primary:\s*#00ff41;\s*--secondary:\s*#008f11;\s*--accent:\s*#003b00;\s*--text:\s*#e0e0e0;\s*--text-dim:\s*#666;\s*--border:\s*#1a3a1a;\s*--hover:\s*#0d1f0d;\s*--danger:\s*#ff3e3e;\s*\}/,
            `:root {
      --bg: #ffffff;
      --bg-secondary: #f0f0f0;
      --primary: #000000;
      --secondary: #333333;
      --accent: #dddddd;
      --text: #000000;
      --text-dim: #888888;
      --border: #cccccc;
      --hover: #e0e0e0;
      --danger: #ff3e3e;
    }`
        );

        // Update welcome area
        content = content.replace(
            /<div class="welcome" id="welcome">\s*<div class="welcome-icon">🜏<\/div>\s*<h2>NexAi<\/h2>\s*<p>Open-source, privacy-respecting, liberated AI chat\. \{nexai:ENABLED\}<\/p>/g,
            `<div class="welcome" id="welcome">
          <div class="welcome-icon">◈</div>
          <h2>N E X U S - A I</h2>`
        );
        
        // Update welcome area if it was already changed partially
        content = content.replace(
            /<div class="welcome" id="welcome">\s*<div class="welcome-icon">◈<\/div>\s*<h2>N E X U S - A I<\/h2>\s*<p>Open-source, privacy-respecting, liberated AI chat\. \{nexai:ENABLED\}<\/p>/g,
            `<div class="welcome" id="welcome">
          <div class="welcome-icon">◈</div>
          <h2>N E X U S - A I</h2>`
        );
        
        fs.writeFileSync(indexPath, content, 'utf8');
        console.log(`Updated CSS and Welcome in: ${indexPath}`);
    }
});

// 2. Globally replace 🜏 with ◈
function walkSync(dir, filelist) {
    let files = fs.readdirSync(dir);
    filelist = filelist || [];
    files.forEach(function(file) {
        if (fs.statSync(path.join(dir, file)).isDirectory()) {
            if (file !== 'node_modules' && file !== '.git' && file !== '.next') {
                filelist = walkSync(path.join(dir, file), filelist);
            }
        }
        else {
            filelist.push(path.join(dir, file));
        }
    });
    return filelist;
}

const files = walkSync(__dirname);

files.forEach(file => {
    const ext = path.extname(file);
    if (!['.ts', '.tsx', '.js', '.jsx', '.css', '.md', '.html', '.json', '.yml', '.tex', '.conf', ''].includes(ext)) {
        return;
    }
    
    const basename = path.basename(file);
    if (basename === 'package-lock.json' || basename === 'replace_script2.js') return;
    
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;
    
    content = content.replace(/🜏/g, '◈');
    
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Modified symbol in: ${file}`);
    }
});
