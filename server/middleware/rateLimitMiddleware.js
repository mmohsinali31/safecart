const rateLimit = require('express-rate-limit');
const { ipKeyGenerator } = require('express-rate-limit');

const productLookupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 15,
  keyGenerator: (req) => req.user?.id || ipKeyGenerator(req.ip),
  message: { message: 'Too many product lookups this hour — please try again later.' },
});

module.exports = { productLookupLimiter };