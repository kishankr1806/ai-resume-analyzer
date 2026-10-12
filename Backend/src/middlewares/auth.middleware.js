import jwt from 'jsonwebtoken';
import pool from '../config/database.js';

const authUser = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'No token provided, authorization denied' });
    }
    const query= `select * from blacklist_tokens where token=$1;`;
    const result=await pool.query(query,[token]);
    if(result.rows.length>0){
        return res.status(401).json({ message: 'invalid token' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.error(err.message);
        res.status(401).json({ message: 'Invalid token' });
    }
}

export default {authUser};