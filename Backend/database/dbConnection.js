import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    const { connection } = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "restaurantDB"
    });
    console.log(`Database connected successfully with ${connection.host}`);
  } catch (err) {
    console.log("Database connection failed");
    console.log(err);
    process.exit(1);
  }
};

export default dbConnection;
