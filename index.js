
import express from "express";
import connection from "./database/db.js";
import Routes from "./routers/router.js";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

const app = express();
dotenv.config();
app.use(bodyParser.json({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({
    origin: "https://entryfrontend.onrender.com", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }));
app.use("/", Routes);

const Port = process.env.PORT || 8000;
const username = process.env.DB_USERNAME;
const password = process.env.DB_PASSWORD;
const dbName = process.env.DB_NAME;

connection(username, password, dbName);
app.listen(Port, () => console.log(`Server is running on port ${Port}`));
