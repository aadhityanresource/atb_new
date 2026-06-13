const { KiteConnector } = require("../config/KiteConnector");

async function Instrument(exchange, name) {
  const kite = await KiteConnector();
  const instruments = await kite.getInstruments(exchange);
  const nifty = instruments.find((i) => i.tradingsymbol == name);
  if (!nifty) {
    throw new Error(
      `Instrument not found: ${name}`
    );
  }
  return nifty.instrument_token;
}
module.exports = { Instrument };
