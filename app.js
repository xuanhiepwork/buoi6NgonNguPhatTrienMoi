var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose')



var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect('mongodb://127.0.0.1:27017/IELTSstudentmanagetment-server');
mongoose.connection.on('connected', () => {
  console.log("Đã kết nối thành công với MongoDB (Docker)!");
});
mongoose.connection.on('error', (err) => {
  console.error("Lỗi kết nối MongoDB:", err);
});
mongoose.connection.on('disconnected', () => {
  console.log("Đã ngắt kết nối MongoDB.");
});

app.use('/api/v1/', require('./routes/index'));
app.use('/api/v1/users', require('./routes/users'));
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
//Dùng khi có giao diện
// app.use(function (err, req, res, next) {
//   res.locals.message = err.message;
//   res.locals.error = req.app.get('env') === 'development' ? err : {};

//   res.status(err.status || 500);
//   res.render('error');
// });
app.use(function (err, req, res, next) {
  // Trả về JSON cho Postman hiển thị
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message,
    // Chỉ hiện chi tiết lỗi khi đang dev để dễ debug
    error: req.app.get('env') === 'development' ? err : {}
  });
});

module.exports = app;
