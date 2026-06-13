require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const cors = require("cors");
const db = require("./app/config/DB")
var indexRouter = require('./app/routes/authentication/uri/index');
const { Deploy } = require("./app/schedulers/Deploy")
// var usersRouter = require('./app/routes/users');

var app = express();

Deploy()
// if(global.running){
console.log(global.running,"--------------");

// }
// app.use(
//   cors({
//     origin: process.env.USERURL,
//     methods: ["POST"],
//     credentials: true,
//   }),
// );


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));
const mongoose = require('mongoose');
db();
app.use('/', indexRouter);
// app.use('/users', usersRouter);



// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
