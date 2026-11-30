/* rossz fiókról pusholtam sry bro*/
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3200;

app.use(cors());
app.use(express.json());


app.get("/apitest", async (req, res) => {
    try{
        const [rows] = await db.query('SELECT 1+1 AS result');

        res.json({status: 'OK', dbConnection: true, testResult: "minden működik faszán"})
    }
    catch(error){
        console.log(error);
        res.status(500).json({status: 'ERROR', message: 'Internal Server Error'})
    }
})


app.listen(PORT, () => {
    console.log(`Szerver fut: http://${process.env.DB_HOST}:${PORT}`);

})