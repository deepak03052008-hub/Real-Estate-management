const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://deepak03052008_db_user:12345678ABCDE@cluster0.kqkhcqo.mongodb.net/",
    );

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error(
      "MongoDB Connection Failed:",
      error.message
    );

    process.exit(1);
  }
};

module.exports = connectDB;
