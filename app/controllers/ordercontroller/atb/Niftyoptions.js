const { KiteConnect, KiteTicker } = require("kiteconnect");
const sendTelegramMessage = require("../../../config/alerts/sendTelegramMessage");
const { Dateformatter } = require("../../../utilities/Dateformatter");
const Users = require("../../../models/Users");
const Instrument = require("../../../utilities/Instrument");

const Niftyoptions = async (req, res) => {
  try {
    

    return new Promise((resolve, reject) => {
      const User = Users.findOne({
        botemail: process.env.MAILID,
      });
      const ticker = new KiteTicker({
        api_key: process.env.ZRAPI,
        access_token: User?.accesstoken,
      });

      const NIFTY_TOKEN = Instrument;

      ticker.on("connect", () => {
        console.log("Connected");

        ticker.subscribe([NIFTY_TOKEN]);

        ticker.setMode(ticker.modeLTP, [NIFTY_TOKEN]);
      });

      ticker.on("ticks", (ticks) => {
        console.log("NIFTY:", ticks);
      });

      ticker.on("error", (err) => {
        console.log(err);
      });

      ticker.connect();
    });
  } catch (error) {
    return res.status(200).json({
      status: false,
      result: "d",
      message: error?.message,
    });
  }
};

module.exports = { Niftyoptions };
