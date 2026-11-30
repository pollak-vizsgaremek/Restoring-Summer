import express from 'express';
import bcrypt from 'bcrypt';
import db from '../config/db.js';

const router = express.Router();
const rounds = 10;

router.post('/', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const [registercheck1] = await db.query("SELECT COUNT(1) AS count FROM `user` WHERE username = ?", [username]);
        const [registercheck2] = await db.query("SELECT COUNT(1) AS count FROM `user` WHERE email = ?", [email]);

        const hashedpass = await bcrypt.hash(password, rounds);

        if (registercheck1[0].count === 0 && registercheck2[0].count === 0) {
            const [q] = await db.query("INSERT INTO `user`(`username`,`email`, `password`) VALUES (?,?,?)", [username, email, hashedpass])
            res.status(200).json({ "message": "Registered"});
        } else {
            res.status(409).json({ "message": "ALREADY EXISTS" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});


/*login: őszintén amikor ezt a kódot írtam nem volt ötletem milyen jó lett*/
router.post('/login', async (req, res) => {
    try {
        const {email, password } = req.body;
        const [users] = await db.query("SELECT * FROM `user` WHERE email = ?", [email]);

        if (users.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            res.json({ message: "Logged in!" });
        } else {
            res.status(401).json({ message: "Invalid email or password" });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});



export default router;
