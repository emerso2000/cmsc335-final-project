const express = require('express')
const mongoose = require('mongoose')
const path = require('path')

require('dotenv').config({path: path.resolve(__dirname, '.env')});
const app = express();
app.set('view engine', 'ejs')
app.set('views', __dirname + '/views');
app.use(express.urlencoded({ extended: false}));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connect(process.env.MONGO_CONNECTION_STRING).then(() => console.log('Connected')).catch(error => console.log(error));
const brouter = require('./books');
app.use('/', brouter);

const port = 8000;
app.listen(port, () => console.log(`Running on port ${port}`))