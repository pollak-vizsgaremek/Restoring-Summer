import express from 'express';
import bcrypt from 'bcrypt';
import db from '../config/db.js';
import {
    authCookieName,
    clearAuthCookie,
    createAuthToken,
    getAuthCookieOptions,
    requireAuth,
} from '../auth.js';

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
        const { email, password } = req.body;
        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({ message: 'Email and password are required.' });
        }

        const [users] = await db.query(
            "SELECT `id`, `username`, `email`, `password` FROM `user` WHERE `email` = ?",
            [email],
        );

        if (users.length === 0 || !(await bcrypt.compare(password, users[0].password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = users[0];
        const token = createAuthToken(user);

        res.cookie(authCookieName, token, getAuthCookieOptions());
        return res.json({
            message: "Logged in!",
            user: { id: user.id, username: user.username, email: user.email },
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal server error.' });
    }
});

router.get('/me', requireAuth, async (req, res) => {
    try {
        const [users] = await db.query(
            "SELECT `id`, `username`, `email` FROM `user` WHERE `id` = ?",
            [req.auth.userId],
        );

        if (users.length === 0) {
            clearAuthCookie(res);
            return res.status(401).json({ message: 'Authentication required.' });
        }

        return res.json({ user: users[0] });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal server error.' });
    }
});

router.post('/logout', (req, res) => {
    clearAuthCookie(res);
    return res.json({ message: 'Logged out.' });
});


export default router;
