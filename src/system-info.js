// src/system-info.js
const os = require('os');
const fs = require('fs');
const path = require('path');

function getSystemInfo() {
    const result = {};

    // Basic safe extraction with fallbacks
    try {
        result.platformName = os.platform();
        result.architecture = os.arch();
        result.hostname = os.hostname();
        
        // CPU count (logical cores) as number of threads / 1 for multi-threaded cores? use totalCpus().length for simplicity.
        const cpus = os.cpus(); 
        if (cpus && cpus.length > 0) {
            const model = cpus[0].model || 'Unknown'; 
            result.cpuModelRaw = model; 
            result.cpuCountLogical = cpus.length; 
            
            // Approximate RAM in MB from memory info if available else estimate via platform defaults.
            const memInfo = os.freemem() || 0n;
            result.ramFreeMB = Math.floor(memInfo / (1024 * 1024)); // free in MB approx
            
            // Uptime: milliseconds since last boot
            result.uptimeMs = os.uptime();
        }

    } catch (e) { /* ignore */ }

    try {
        // Node version from env or child_process.spawnSync('node', ['--version']) as fallback.
        result.nodeVersion = process.version; 
    } catch(e){}

    try{
        result.userHomeDir = os.homedir() || '/';
    }catch{}

    return result;
}

module.exports = { getSystemInfo };
