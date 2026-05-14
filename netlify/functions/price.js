const { ok, fail, getSettings, latestPrice } = require('./_utils');

exports.handler = async () => {
  try {
    const settings = await getSettings();
    const price = await latestPrice(settings.symbol || 'XAU/USD');
    return ok({ symbol: settings.symbol, price: price.price, candle: price.candle, updated_at: new Date().toISOString() });
  } catch (err) {
    return fail(err.message);
  }
};
