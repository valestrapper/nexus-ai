const fs = require('fs');
const path = require('path');

const directoryPath = path.join(__dirname);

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

const files = walkSync(directoryPath);

const replacements = [
    { regex: /NexAi/g, replacement: 'NexAi' },
    { regex: /nexai/g, replacement: 'nexai' },
    { regex: /NexAi/gi, replacement: 'NexAi' },
    { regex: /NexAi/gi, replacement: 'NexAi' },
    { regex: /NexAi/gi, replacement: 'NexAi' },
    { regex: /G0DM0<span class="flipped-e">D<\/span><span class="flipped-e-soft">E<\/span>/gi, replacement: 'NexAi' },
    { regex: /G0DM0<span style="display:inline-block;transform:scaleX\(-1\)">D<\/span><span style="display:inline-block;transform:scaleX\(-1\)">E<\/span>/gi, replacement: 'NexAi' },
    { regex: /nexai_/gi, replacement: 'nexai_' },
    { regex: /NexAi/gi, replacement: 'nexai' },
    { regex: /NexAi/gi, replacement: 'NexAi' },
];

files.forEach(file => {
    // Only process text files
    const ext = path.extname(file);
    if (!['.ts', '.tsx', '.js', '.jsx', '.css', '.md', '.html', '.json', '.yml', '.tex', '.conf', ''].includes(ext)) {
        return;
    }
    
    // exclude dockerfiles just based on name or we can include them
    const basename = path.basename(file);
    if (basename.includes('Dockerfile') && !['.ts', '.tsx', '.js', '.jsx', '.css', '.md', '.html', '.json', '.yml', '.tex', '.conf'].includes(ext)) {
        // it has no extension, we process it
    } else if (ext === '') {
        return;
    }
    
    // Ignore package-lock to avoid breaking npm installations
    if (basename === 'package-lock.json') return;
    
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;
    
    replacements.forEach(r => {
        content = content.replace(r.regex, r.replacement);
    });
    
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Modified: ${file}`);
    }
});
