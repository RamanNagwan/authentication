import express from 'express';
import ejs from 'ejs';
import dbConnection from './config/dbConnection.js';
import route from './routes/userRoutes.js';
import session from 'express-session';

const app = express();
dbConnection();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));
app.use(
    session({
        secret: 'raman-nagwan',
        resave: false,
        saveUninitialized: true
    })
);

app.use('/', route);

app.listen(3008, () => {
    console.log(`http://localhost:3008`)
})