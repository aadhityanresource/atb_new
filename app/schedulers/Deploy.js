const cron = require("node-cron");
const { Niftytrendfinder } = require("./Niftytrendfinder");
const Deploy = () => {
    console.log("Deploy scheduler loaded");
  cron.schedule(
    "27 21 * * *", // 9.51 AM, Monday-Friday
    async () => {
      try {
        const trend = await Niftytrendfinder();
        global.trend = trend;
        global.running = Number(1);
      } catch (err) {
        console.error("Trend finder failed:", err);
      }
    },
    {
      timezone: "Asia/Kolkata",
    },
  );
};

module.exports = {Deploy};
