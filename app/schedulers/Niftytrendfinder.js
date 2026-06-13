const { Instrument } = require("../utilities/Instrument");
const { KiteConnector } = require("../config/KiteConnector");
const sendTelegramMessage = require("../config/alerts/sendTelegramMessage");
const Tradinginsights = require("../models/Tradinginsights");
const Niftytrendfinder = async () => {
  try {
    const getInstrumentToken = await Instrument("NSE", "NIFTY 50");
    const today = new Date();
    // sendTelegramMessage(
    //   `Analysing the market trend on ${today}, you will be updated soon`,
    // );

    // const fromDate = new Date(
    //   today.getFullYear(),
    //   today.getMonth(),
    //   today.getDate(),
    //   9,
    //   15,
    //   0,
    // );

    // const toDate = new Date(
    //   today.getFullYear(),
    //   today.getMonth(),
    //   today.getDate(),
    //   9,
    //   50,
    //   0,
    // );
    const fromDate = new Date("2026-06-12T09:15:00+05:30");
    const toDate = new Date("2026-06-12T09:50:00+05:30");
    const Kite = await KiteConnector();
    const candles = await Kite.getHistoricalData(
      getInstrumentToken,
      "5minute",
      fromDate,
      toDate,
    );
    let openingPrice = candles[0]?.open;
    let Bullish = 0;
    let Bearish = 0;
    let trendName = "";
    if (candles && candles.length > 0) {
      candles.slice(1).forEach((tickers) => {
        if (tickers?.close > openingPrice) {
          Bullish++;
        }
        if (tickers?.close < openingPrice) {
          Bearish++;
        }
      });
      console.log(Bullish, Bearish);

      if (Number(Bullish) > Number(Bearish)) {
        sendTelegramMessage("Bullish signal seen today, ATB started");
        console.log("-------Bullish-----------");

        trendName = "Bullish";
      }
      if (Number(Bullish) < Number(Bearish)) {
        sendTelegramMessage(
          "Bearish signal seen today, ATB is waiting for you",
        );
        console.log("-------Bearish-----------");

        trendName = "Bearish";
      }
      if (Number(Bullish) == Number(Bearish)) {
        sendTelegramMessage(
          "Bias signal is seen today, ATB is waiting for you",
        );
        console.log("-------Bias-----------");
        trendName = "Bias";
      }
    } else {
      sendTelegramMessage("Seems to be market holiday, check the market");
      console.log("-------Holiday-----------");
      trendName = "Holiday";
    }
    if (trendName && trendName != "") {
      console.log("trendName",trendName)
      const savetrend = await Tradinginsights.findOneAndUpdate(
        {
          types: "options",
        },
        {
          $set: {
            types: "options",
            trend: trendName,
          },
        },{
          upsert: true,
          new : true
        },
      );

      if (savetrend) {
        
      } else {
        console.log("Trend not updated in DB");
        sendTelegramMessage("Trend not updated in DB");
      }
    }
  } catch (error) {
    return `Error : ${error?.message}`;
  }
};

module.exports = { Niftytrendfinder };
