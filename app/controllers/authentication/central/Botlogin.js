const Botlogin = async (req, res) => {
const { KiteConnector } = require("../../../config/KiteConnector")
  try {
    const kite = await KiteConnector();
    
    const loginUrl = kite.getLoginURL();
    if (loginUrl) {
      return res.status(200).json({
        success: true,
        result: loginUrl,
        message: "Login URL generated successfully",
      });
    } else {
      return res.status(200).json({
        success: false,
        result: "",
        message: "Login URL not generated",
      });
    }
  } catch (error) {
    return res.status(200).json({
      success: false,
      result: "",
      message: error?.message,
    });
  }
};

module.exports = { Botlogin };
