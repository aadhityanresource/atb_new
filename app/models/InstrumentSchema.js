const mongoose = require("mongoose");

const InstrumentSchema = new mongoose.Schema({
    instrument_token: {
     type : Number
    },
    exchange_token: {
        type : Number
    },
    tradingsymbol: { 
        type :String
    },
    name: {
        type : String
    },
    last_price: {
        type : Number
    },
    expiry: {
         type :Date
    },
    strike: {
         type :Number
    },
    tick_size: {
         type :Number
    },
    lot_size: {
         type :Number
    },
    instrument_type: {
         type :String
    },
    segment: {
         type :String
    },
    exchange: {
         type :String
    },
    dump_date: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model(
    "Instrument",
    InstrumentSchema
);