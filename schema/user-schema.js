import mongoose from "mongoose";
// import autoIncrement from "mongoose-auto-increment";
import AutoIncrementFactory from "mongoose-sequence";

const AutoIncrement = AutoIncrementFactory(mongoose);

const userSchema = new mongoose.Schema({
  name: String,
  userName: String,
  email: String,
  phone: Number,
});

// autoIncrement.initialize(mongoose.connection);
// userSchema.plugin(autoIncrement.plugin,"user");
userSchema.plugin(AutoIncrement, { inc_field: "userId" });

const User = mongoose.model("user", userSchema);
export default User;
