import express from 'express';
import db from '../config/db.js'

const router = express.Router();

router.post('/', async (req, res) =>{
    try{
        const {username, email, password} = req.body
        const [registercheck1] = db.query("SELECT COUNT(1) FROM `user` WHERE username = ?", [username])
        const [registercheck2] = db.query("SELECT COUNT(1) FROM `user` WHERE email = ?", [email])
        
        if (registercheck1.result != 1 && registercheck2.result != 1) {
            
        }
        else{
            res.status(409)
            throw new Error('ALREADY EXISTS');
        }

    }
    catch (error){
        res.status(500).json({error: error})
    }
})


export default router;