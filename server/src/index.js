import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { connectdb } from "../src/db/dbconnect.js";
import router from "../src/routes/routes.js";



dotenv.config();
const app=express();

const port=process.env.PORT;

connectdb();

app.use(express.json());
app.use(express.urlencoded());
app.use(cors({
    credentials:true
}))

app.use('/api/',router);

app.listen(port ||3000,()=>{
    console.log(`server is running at port no: ${port}`);
    console.log(process.env.MONGODB_URI);

    })