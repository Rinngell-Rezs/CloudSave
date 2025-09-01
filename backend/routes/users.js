const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/authmiddleware');
const { collection } = require('../config/db');
const { ObjectId } = require('mongodb');


/**
@params
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body: Array[Object]
            username: String   // username of each user (excluding the authenticated one)
            _id: ObjectId      // unique identifier of the user
    500:
        body:
            error: String      // "Internal server error"

@description
    Retrieves a list of all registered users in the system, explicitly excluding
    the currently authenticated user by filtering with $ne (not equal). 
    Returns an array of objects containing only the usernames and their unique IDs.
    This is typically used for features like sharing files with other users.

@date
    2025-08-31

@author
    Angel Rodriguez
*/
router.get('/all', verifyToken, (req, res, next) => {
    collection('users').then((coll) => {
        coll.find({ _id: { $ne: new ObjectId(req.userId) } }).toArray().then((users) => {
            users = users.map(user => (
                { username: user.username, _id: user._id }
            ));
            return res.status(200).send(users);
        });
    }).catch((err) => {
        console.error(err);
        return res.status(500).send({ error: 'Internal server error' });
    })
});

/**
@params
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body:
            user: Object
                username: String   // username of the authenticated user
                _id: ObjectId      // unique identifier of the authenticated user
    500:
        body:
            error: String         // "Internal server error"

@description
    Retrieves the profile information of the currently authenticated user. 
    Returns the username and unique ID associated with the JWT token provided 
    in the request headers.

@date
    2025-08-31

@author
    Angel Rodriguez
*/
router.get('/user', verifyToken, function (req, res, next) {
    collection('users').then((coll) => {
        coll.findOne({ _id: new ObjectId(req.userId) }).then(
            user => res.status(200).send({
                user: {
                    username: user.username,
                    _id: user._id
                }
            })
        );
    });
});


module.exports = router;
