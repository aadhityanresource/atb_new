const { KiteConnector } = require("../../../config/KiteConnector")
const sendTelegramMessage = require("../../../config/alerts/sendTelegramMessage")
const Logout = async (req, res) => {
  try {
    
    const kite = KiteConnector;

    kite.setAccessToken("");
    sendTelegramMessage("ATB Deactivated")
    return res.status(200).json({
      success: true,
      message:
        "Access token removed from current process, logout from kite web",
    });
  } catch (error) {
    return res.status(200).json({
      success: false,
      result: "",
      message: error?.message,
    });
  }
};

module.exports = { Logout };
