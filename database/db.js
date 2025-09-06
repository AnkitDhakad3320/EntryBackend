import mongoose from "mongoose";

const connection = async (username, password, dbName) => {
  const URL = `mongodb://${username}:${password}@ac-o4tzr6f-shard-00-00.fzbvpvq.mongodb.net:27017,ac-o4tzr6f-shard-00-01.fzbvpvq.mongodb.net:27017,ac-o4tzr6f-shard-00-02.fzbvpvq.mongodb.net:27017/?ssl=true&replicaSet=atlas-cnt1c5-shard-0&authSource=admin&retryWrites=true&w=majority&appName=${dbName}`;
  try {
    await mongoose.connect(URL, {});
    console.log("Database connected sucessfully");
  } catch (error) {
    console.log("Error connecting to database", error);
  }
};
export default connection;
