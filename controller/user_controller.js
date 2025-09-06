import User from "../schema/user-schema.js";

export const addUser = (request, response) => {
  try {
    const user = request.body;
    const newUser = new User(user);
    newUser.save();
    response.status(201).json(newUser);
  } catch (error) {
    response.status(409).json({ messsge: error.message });
  }
};

export const getUsers = async (request, response) => {
  try {
    const users = await User.find({});
    response.status(200).json(users);
  } catch (error) {
    response.status(404).json({ message: error.message });
  }
};

export const getUser = async (request, response) => {
  try {
    const user = await User.find({ userId: request.params.id });
    response.status(200).json(user);
  } catch (error) {
    response.status(404).json({ message: error.message });
  }
};

export const editUser = async (request, response) => {
  try {
    const user = request.body;
    const edituser = new User(user);
    await User.updateOne({ userId: request.params.id }, edituser);
    response.status(201).json(edituser);
  } catch (error) {
    response.status(409).json({ message: error.message });
  }
};

export const deleteUser = async (request, response) => {
  try {
    await User.deleteOne({ userId: request.params.id });
    response.status(201).json({ message: "User deleted successfully" });
  } catch (error) {
    response.status(409).json({ message: error.message });
  }
};
