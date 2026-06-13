let ticker;
const User = require("../../models/Users");
const { Instrument } = require("../../utilities/Instrument");

async function Trade() {
  const users = await User.findOne({
    botemail: process.env.MAILID,
  });
  const getInstrumentTokens = await Instrument("NSE", "NIFTY 50");
  ticker = new KiteTicker(process.env.ZRAPI, users?.accesstoken);

  ticker.on("connect", () => {
    ticker.subscribe(getInstrumentTokens);
    console.log("Connected");
  });

  ticker.on("ticks", (ticks) => {
    console.log(ticks);
  });

  ticker.connect();
}

module.exports = { Trade };
