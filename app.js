const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session'); 
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/user');
const Movie = require('./models/movie');
const userRoutes = require('./routes/user');
const movieRoutes = require('./routes/movie');
const app = express();

// Connecting to MongoDB
mongoose.connect('mongodb://localhost:27017/movieApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});     

// middleware part
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
    secret: 'secretKey',
    resave: false,
    saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



// routes
app.use('/', userRoutes);
app.use('/movies', movieRoutes);

//  defining servert port
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});


