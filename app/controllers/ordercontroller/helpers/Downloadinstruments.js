const Instrument = require("../../../models/InstrumentSchema");
const { KiteConnector } = require("../../../config/KiteConnector");

async function Downloadinstruments(req, res) {
  try {
    console.log("Downloading Instruments...");

    const instruments = await KiteConnector.getInstruments();

    return res.status(200).json({
        result: instruments
    });

    const today = new Date().toISOString().split("T")[0];

    await Instrument.deleteMany({
      dump_date: today,
    });

    const data = instruments.map((i) => ({
      ...i,
      dump_date: today,
    }));

    await Instrument.insertMany(data);

    console.log(`Stored ${data.length} instruments`);
  } catch (err) {
    console.error(err);
  }
}

module.exports = {
  Downloadinstruments,
};
