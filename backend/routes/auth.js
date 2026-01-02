const express = require('express');
const router = express.Router();
const { collection } = require('../config/db');
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');

/**
@params
    body:
        username: String   // required, must be unique
        password: String   // required, plain text password to be hashed before storing

@returns
    201:
        body:
            message: String   // "User created"
            user: Object      // created user document (username + hashed password)
    400:
        body:
            error: String     // "Username and password are required" OR "User already exists"
    500:
        body:
            error: String     // "Internal server error"

@description
    Handles user registration by validating the presence of username and password,
    checking for existing users with the same username, hashing the password using Argon2,
    and storing the new user in the database. Returns success if the user is created,
    or descriptive error messages otherwise.

@date
    2025-08-31

@author
    Angel Rodriguez
*/
router.post('/register', (req, res, next) => {
    if (!req.body.username || !req.body.password) {
        return res.status(400).send({ error: 'Username and password are required' });
    }

    collection('users').then((coll) => {
        coll.findOne({ username: req.body.username }).then((user) => {
            if (user) {
                return res.status(400).send({ error: 'User already exists' });
            } else {
                argon2.hash(req.body.password).then(hash => {
                    const user = {
                        username: req.body.username,
                        password: hash,
                    };
                    coll.insertOne(user).then(result => {
                        return res.status(201).send({ message: 'User created', user: user });

                    }).catch(err => {
                        console.error(err);
                        return res.status(500).send({ error: 'Internal server error' });
                    });
                });
            }
        });
    }).catch((err) => {
        console.error(err);
        return res.status(500).send({ error: 'Internal server error' });
    })
});

/**
@params
    body:
        username: String   // required, must match an existing username in the database
        password: String   // required, plain text password to verify against stored hash

@returns
    200:
        body:
            message: String   // "Login successful"
            token: String     // JWT token for authentication (valid for 1h)
    400:
        body:
            error: String     // "Username and password are required" OR "Invalid username or password"
    500:
        body:
            error: String     // "Internal server error"

@description
    Authenticates a user by verifying their username and password.
    If credentials are valid, generates a JWT token containing the user's ID,
    signed with the server's secret key and valid for one hour. Returns the token
    along with a success message. If validation fails, returns an appropriate error
    response instead.

@date
    2025-08-31

@author
    Angel Rodriguez
*/
router.post('/login', (req, res, next) => {
    if (!req.body.username || !req.body.password) {
        return res.status(400).send({ error: 'Username and password are required' });
    }

    collection('users').then((coll) => {
        coll.findOne({ username: req.body.username }).then((user) => {
            if (!user) {
                return res.status(400).send({ error: 'Invalid username or password' });
            } else {
                argon2.verify(user.password, req.body.password).then((match) => {
                    if (match) {
                        return res.status(200).send({
                            message: 'Login successful',
                            token: jwt.sign(
                                { userId: user._id },
                                process.env.JWT_SECRET, {
                                expiresIn: '1h',
                            }),
                        });
                    } else {
                        return res.status(400).send({ error: 'Invalid username or password' });
                    }
                });
            }
        });
    }).catch((err) => {
        console.error(err);
        return res.status(500).send({ error: 'Internal server error' });
    })
});

module.exports = router;

