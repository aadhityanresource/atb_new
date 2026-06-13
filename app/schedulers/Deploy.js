const cron = require("node-cron");
const { Niftytrendfinder } = require("./Niftytrendfinder");
const Deploy = () => {
    console.log("Deploy scheduler loaded");
  cron.schedule(
    "34 20 * * *", // 9.51 AM, Monday-Friday
    async () => {
      try {
        
        const trend = await Niftytrendfinder();
        global.trend = trend;
        global.running = Number(1);
        console.log(global.trend,global.running);
        
      } catch (err) {
        console.error("Trend finder failed:", err);
      }

      // Your logic here
      // signal engine
      // fetch historical data
      // generate trend
    },
    {
      timezone: "Asia/Kolkata",
    },
  );
};

module.exports = {Deploy};
