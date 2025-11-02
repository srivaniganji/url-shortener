import express from "express";
import connectDB from "./config/connect.js";
import urls from "./routes/url.route.js"

const PORT = 5000;

const app = express();
connectDB();

app.use(express.json());
app.use("/", urls);

app.listen(PORT, () =>{
    console.log(`Server running on ${PORT}`);
});