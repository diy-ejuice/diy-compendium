// Gatsby can only load JS here, so register ts-node and defer to the TS module.
require('ts-node/register');

module.exports = require('./config/node.ts');
