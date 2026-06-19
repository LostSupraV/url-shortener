import express from "express";
import { nanoid } from "nanoid";
import shortUrlRouter from "./routes/shortUrl.route.js";
import dotenv from "dotenv";
import connectDB from "./config/mongo.config.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api", shortUrlRouter);

app.listen(PORT, ()=>{
    connectDB();
    console.log(`Server Running at ${PORT}`)
})