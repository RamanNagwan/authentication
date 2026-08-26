import User from '../model/userModel.js'
import session from 'express-session';
import bcrypt from 'bcrypt';

// Login GET
export const login = (req, res) => {
    try {
        if (!req.session.userName) {
            res.render('login');
        } else {
            res.redirect('/');
        }
    } catch (err) {
        res.send(`Login error try againg after some time thank you ${err}`);
    }
}

// Login POST
export const loginPost = async (req, res) => {
    try {
        if (req.session.userName) {
            res.redirect('/');
        }
        const { name, password } = req.body;
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(password, saltRounds)
        if (name) {
            req.session.userName = name;
        }
        User.insertOne({
            name: name,
            password: hashPassword
        })
        res.redirect('/');
    } catch (err) {
        res.send(`Something went worng ${err}`)
    }
}

// About US
export const aboutUs = (req, res) => {
    if (!req.session.userName) {
        res.redirect('/login');
    } else {
        res.send(`About us page ${req.session.userName}  </br></br> <a href="/logout">Logout</a>`);
    }
}

// Home
export const home = (req, res) => {
    if (!req.session.userName) {
        res.redirect('/login');
    } else {
        res.send(`Welcome ${req.session.userName} </br></br> <a href="/logout">Logout</a>`);
    }
}

export const logout = (req, res) => {
    try {
        req.session.destroy();
        res.redirect('/login');
    } catch (err) {
        res.send(`Some thing went wrong ${err}`)
    }
}