const { KiteConnector } = require("../../../config/KiteConnector");
const sendTelegramMessage = require("../../../config/alerts/sendTelegramMessage");
const User = require("../../../models/Users");
const bcrypt = require("bcrypt");

const Callbackprocessor = async (req, res) => {
  try {
    const kite = await KiteConnector();
    const requestToken = req?.query?.request_token;
    const session = await kite.generateSession(
      requestToken,
      process?.env?.ZRSC,
    );
    if (session?.access_token) {
      kite.setAccessToken(session?.access_token);
      const profile = await kite.getProfile();
      const users = await User.findOne({ botemail: process.env.MAILID });
      const compareMail = await bcrypt.compare(profile?.email, users?.email);
      const compareID = await bcrypt.compare(profile?.user_id, users?.userid);
      if (compareMail == true && compareID == true) {
        const saveToken = await User.findOneAndUpdate(
          { botemail: process?.env?.MAILID },
          { accesstoken: session?.access_token },
          { new: true, upsert: true },
        );
        sendTelegramMessage("ATB Activated");
        return res.status(200).json({
          success: true,
          result: session,
          message: "Login Successfull",
        });
      } else {
        sendTelegramMessage(
          `Login details mismatch - Mail ID : ${profile?.email}, User ID : ${profile?.user_id}`,
        );
        return res.status(200).json({
          success: false,
          result: "",
          message: "Login details mismatch",
        });
      }
    } else {
      return res.status(200).json({
        success: false,
        result: "",
        message: "Unable to login",
      });
    }
  } catch (error) {
    return res.status(200).json({
      success: false,
      result: "s",
      message: error?.message,
    });
  }
};

module.exports = { Callbackprocessor };
