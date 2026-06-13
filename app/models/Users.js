const mongoose = require("mongoose");

const Userschema = new mongoose.Schema({
  email: {
    type: String,
  },
  botemail: {
    type: String,
  },
  userid:{
    type: String,
  },
  accesstoken: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.models.Users || mongoose.model("Users", Userschema);
