const User = require("../model/userSchema");

const allowedFields = ["name", "email", "age", "password", "role"];
const selectUserFields = (data) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    const error = new Error("Request body must be a JSON object");
    error.statusCode = 400;
    throw error;
  }

  return Object.fromEntries(
    Object.entries(data).filter(([field]) => allowedFields.includes(field))
  );
};

const createUser = (data) => User.create(selectUserFields(data));

const getUsers = () => User.find();

const getUser = (id) => User.findById(id);

const updateUser = async (id, data) => {
  const user = await User.findById(id);
  if (!user) {
    return null;
  }

  Object.assign(user, selectUserFields(data));
  return user.save();
};

const deleteUser = (id) => User.findByIdAndDelete(id);

module.exports = { createUser, getUsers, getUser, updateUser, deleteUser };