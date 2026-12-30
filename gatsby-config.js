// Gatsby can only load JS here, so register ts-node and defer to the TS config.
require('ts-node/register');

module.exports = {
  // actions/configure-pages overwrites this value in CI. It must stay first, as
  // the action's parser throws if it reaches the spread while looking for it.
  pathPrefix: '',
  ...require('./config/config.ts').default
};
