const express = require('express');
var app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
var path = require("path");
require("dotenv").config();

app.set('view engine', 'ejs');

const taskRouter = require('./routers/taskRouter');
const logRouter = require('./routers/logRouter');

app.use('/tasks', taskRouter);
app.use("/logs", logRouter);
const PORT =  process.env.PORT|| 5000;


var server = app.listen(PORT, function () {
    console.log("Express App running at http://127.0.0.1:5000/");
 })



 