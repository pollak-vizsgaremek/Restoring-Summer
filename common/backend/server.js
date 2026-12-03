/* rossz fiókról pusholtam sry bro*/
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './config/db.js';


import userRouter from './routes/users.js';
import regRouter from './routes/register.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3200;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET) < 32) {
    throw new Error('JWT_SECRET must be set to at least 32 bytes.');
}

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use('/api/users', userRouter);
app.use('/api/reg', regRouter);

/*Ez itt egy test és nem is kell többnek lennie, ez így szép*/

app.get("/api/test", async (req, res) => {
    try{
        const [rows] = await db.query('SELECT 1+1 AS result');

        const dbstat = rows[0].result == 2

        res.json({status: 'OK', dbConnection: true, Result: "minden működik faszán" + " db status: " + dbstat })
    }
    catch(error){
        console.log(error);
        res.status(500).json({status: 'ERROR', message: 'Internal Server Error'})
    }
})


app.listen(PORT, () => {
    console.log(`Szerver fut: http://${process.env.DB_HOST}:${PORT}`);

})