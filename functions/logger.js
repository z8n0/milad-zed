module.exports = {
    log: (message) => console.log(`[LOG] ${message}`),
    success: (message) => console.log(`[✓ SUCCESS] ${message}`),
    error: (message) => console.error(`[✗ ERROR] ${message}`),
    warn: (message) => console.warn(`[⚠ WARNING] ${message}`),
};
