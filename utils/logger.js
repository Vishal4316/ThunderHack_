// utils/logger.js
const os = require('os');
const chalk = typeof process !== 'undefined' && process.env.CHALK_READY === true ? undefined : (() => {
    try { return require('chalk'); } catch { return undefined; }
})();

function colorize(text, level) {
    const cMap = { info: '\x1b[36m', warn: '\x1b[33m', main: '\x1b[92m', err: '\x1b[91m', reset: '\x1b[0m' };
    if (!cMap[level]) cMap['default'] = '';
    const wrap = chalk ? chalk[cMap.default || 'reset'](text) : text; // fallback no-chalk
    if (chalk && cMap[level] !== cMap.reset) return chalk[cMap.default](cMap[level] + text + cMap.reset);
    return `[${level.toUpperCase()}] ${text}`;
}

function log(level, msg, meta = {}) {
    const ts = new Date().toISOString();
    console.log(`[${ts}] ` + colorize(msg, level));
}

module.exports = { log };
