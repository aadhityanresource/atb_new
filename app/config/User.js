const Users = require("../models/Users");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");

const User = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/atb");
    const hashedUserId = await bcrypt.hash("YNX786", 10);
    const hashedUserMail = await bcrypt.hash("aadhityanresource@gmail.com", 10);
    const saveToken = await Users.create({
      botemail : "aadhityanresource@gmail.com",
      email: hashedUserMail,
      userid: hashedUserId,
    });

    console.log("User Details Seeded");
  } catch (error) {
    console.log("Error - " + error?.message);
  }
};

User();
