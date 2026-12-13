import pool from '../config/database.js';

import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
};


/**
 * @name registerUserController
 * @route POST /api/auth/register   
 * @description Registers a new user in the database and returns a JWT token.
 * @access Public
 */

const registerUserController = async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Please provide username, email, and password' });
    }
    try {
        const query = `select * from users 
        where email=$1 or username=$2;`;
        const result = await pool.query(query, [email, username]);
        if (result.rows.length > 0) {
            return res.status(400).json({ message: 'User with this email or username already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const insertQuery = `insert into users (username,email,password) values ($1,$2,$3) returning *;`;
        const inserResult = await pool.query(insertQuery, [username, email, hashedPassword]);
        const user = inserResult.rows[0];
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.cookie('token', token, cookieOptions);
        res.status(201).json({ message: 'User registered successfully', user: { id: user.id, username: user.username, email: user.email } });
    }
    catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Internal server error' });
    }
}

/**
 * @name loginUserController
 * @route POST /api/auth/login   
 * @description Logs in a user and returns a JWT token.
 * @access Public
 */

const loginUserController = async (req, res) => {
    const { email, password } = req.body;
    try {
        const query = `select * from users where email=$1;`;
        const result = await pool.query(query, [email]);
        if (result.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const user = result.rows[0];
        const checkPassword = await bcrypt.compare(password, user.password);
        if (!checkPassword) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );
        res.cookie('token', token, cookieOptions);
        res.status(200).json({ message: 'User logged in successfully', user: { id: user.id, username: user.username, email: user.email } });
    }
    catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Internal server error' });
    }
}
/**
 * @name logoutUserController
 * @route GET /api/auth/logout   
 * @description Logs out a user by clearing the JWT token from cookies and blacklisting the token.
 * @access Public
 */

const logoutUserController = async (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(400).json({ message: 'No token found' });
    }
    try {
        // blacklisting the token
        const blacklistQuery = `insert into blacklist_tokens(token)
        values($1) returning *;`;
        const result = await pool.query(blacklistQuery, [token]);
        if (result.rows.length === 0) {
            return res.status(500).json({ message: 'Failed to blacklist token' });
        }
        res.clearCookie('token', {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
        });
        res.status(200).json({ message: 'User logged out successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Internal server error' });
    }
}

/**
 * @namre getMeController
 * @route GET /api/auth/get-me   
 * @description Get the currently logged in user details 
 * @access Private
 */
const getMeController = async (req, res) => {
    const userId = req.user.id;
    try {
        const query = `select id,username,email from users where id=$1;`;
        const result = await pool.query(query, [userId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        const user = result.rows[0];
        res.status(200).json({ user });
    }
    catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Internal server error' });
    }
}


export { registerUserController, loginUserController, logoutUserController, getMeController };