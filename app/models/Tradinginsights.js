const mongoose = require("mongoose");

const Tradinginsights = new mongoose.Schema(
  {
    types:{
        type: String
    },
    trend: {
      type: String,
      enum: ["Bullish", "Bearish", "Bias", "Holiday"],
    },
    tradecounts: {
      type: String,
      default: 1,
    },
  },
  { timestamps: true, versionKey: false },
);

module.exports = mongoose.model("Tradinginsights",Tradinginsights);
