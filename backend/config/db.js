const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://deepak03052008_db_user:YOUR_NEW_PASSWORD@cluster0.kqkhcqo.mongodb.net/real_estate_db"
    );

    console.log("MongoDB Atlas Connected Successfully");
  } catch (error) {
    console.error(
      "MongoDB Connection Failed:",
      error.message
    );

    process.exit(1);
  }
};

module.exports = connectDB;
