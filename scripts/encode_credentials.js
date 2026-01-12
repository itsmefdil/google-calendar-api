const fs = require('fs');
const path = require('path');

const filePath = process.argv[2];

if (!filePath) {
    console.error('Usage: node encode_credentials.js <path-to-json-file>');
    process.exit(1);
}

try {
    const content = fs.readFileSync(filePath, 'utf8');
    const base64 = Buffer.from(content).toString('base64');
    console.log('\nCopy the following line to your .env file:\n');
    console.log(`GOOGLE_SERVICE_ACCOUNT_JSON=${base64}`);
    console.log('\n');
} catch (error) {
    console.error('Error reading file:', error.message);
}
