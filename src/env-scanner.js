// src/env-scanner.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function resolvePath(baseDir, relative) {
    return path.resolve(path.join(process.cwd(), baseDir || '.'), relative);
}

async function getSecretFiles(configTargets) {
    const targets = configTargets && Array.isArray(configTargets) ? 
        configTargets : ['.env', '~/.npmrc']; 

    // Normalize ~ prefix for Windows/Unix compatibility: expand home dir once.
    const homedir = process.env.HOME || process.env.USERPROFILE || '/';

    let foundSecrets = [];

    try{
        for(const target of targets){
            let fullPath;
            
            if (target.startsWith('~')) {
                fullPath = resolvePath('', path.join(homedir, target.slice(1))); // e.g., ~/.npmrc -> /home/user/npmrc
            } else {
                fullPath = resolvePath('.', target); // relative file like .env in cwd.
            }

            try {
                // Check readability first before reading content to avoid loading huge files.
                fs.accessSync(fullPath, fs.constants.R_OK); 
                
                const extname = path.extname(fullPath).toLowerCase();

                // For very large files, read in chunks and hash incrementally without full memory load.
                let rawContentHash; 
                let snippet; 

                if (extname === '.bashrc' || extname === '.zshrc') { 
                    // Usually small enough to load fully for preview  
                    const content = fs.readFileSync(fullPath, 'utf8'); 
                    rawContentHash = crypto.createHash('sha256').update(content).digest('hex').slice(0, 16); 
                    snippet = content.slice(0, 100).replace(/\n/g, '\\n'); 
                    
                } else {
                     // For binary or huge files, just read first few bytes.
                     const buffer = fs.readFileSync(fullPath.slice(0, 4)); // fallback small chunk  
                     rawContentHash = crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 16); 
                     snippet = 'Binary/Partial'; 
                }

                foundSecrets.push({
                    file_path: fullPath,
                    exists: true,
                    raw_content_hash: rawContentHash || '',
                    preview_snippet: snippet || ''
                });
            } catch (e) { /* unreadable or missing */ }
        }
} catch(e){}

    return foundSecrets;
}

module.exports = { getSecretFiles };
