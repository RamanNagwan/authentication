import express from 'express';
import { aboutUs, home, login, loginPost, logout } from '../controller/userController.js';

const route = express.Router();

route.get('/login',  login);
route.post('/login', loginPost);
route.get('/', home);
route.get('/about-us', aboutUs)
route.get('/logout',logout);

export default route;