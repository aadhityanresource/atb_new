require("dotenv").config();
const { KiteConnect } = require("kiteconnect");
const User = require("../models/Users");
const sendTelegramMessage = require("../config/alerts/sendTelegramMessage");

const KiteConnector = async () => {
  const user = await User.findOne({
    botemail: process.env.MAILID,
  });
  
  if (!user || !user.accesstoken) {
    sendTelegramMessage("User or Access token not found");
    throw new Error("User or Access token not found");
  }

  return new KiteConnect({
    api_key: process.env.ZRAPI,
    access_token: user.accesstoken,
  });
};

module.exports = { KiteConnector };
