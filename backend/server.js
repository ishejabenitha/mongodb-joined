import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/Mycrud");

const UserSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

const User = mongoose.model("users", UserSchema);



app.post("/create", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.put("/update/:id", async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});



app.delete("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json("Deleted");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});