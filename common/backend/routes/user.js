import express from 'express';
import db from '../config/db.js'

const router = express.Router();

router.get('/', async (req, res) =>{
    try{
        const [results] = await db.query('SELECT `id`, `username`, `display_name`, `email`,`is_suspended`, `is_admin` FROM `user` WHERE 1')
        res.json(results)
    }
    catch (error){
        res.status(500).json({error: error})
    }
})


export default router;