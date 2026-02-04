import express from "express";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRoutes from "./Routes/user.router.js";


const app = express();

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("🚀 Server is running");
});


app.use("/api/auth", authRoutes);

connectDB();


const PORT =4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
