import mongoose from "mongoose";

export const ConnectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://vhimanshuofficial:cluster0@cluster0.ytbtabb.mongodb.net/todo"
  );
  console.log("DB connected");
};
