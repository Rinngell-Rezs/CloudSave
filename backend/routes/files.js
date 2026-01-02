const express = require('express');
const multer = require('multer');
const { ObjectId } = require('mongodb');
const verifyToken = require('../middleware/authmiddleware');
const { collection } = require('../config/db');
const { mkdirSync, existsSync, writeFileSync, rmSync } = require('fs');
const argon2 = require("argon2");

const path = require('path');
const router = express.Router();

try {
    mkdirSync('/public');
    mkdirSync('/public/uploads');
} catch {
    console.warn('Directory already exists.');
}

// Initialize upload middleware 
const upload = multer({ storage: multer.memoryStorage() })

const saveFile = (buffer, password, filePath) => {
    if (!existsSync(path.dirname(filePath))) {
        mkdirSync(path.dirname(filePath))
    }
    writeFileSync(filePath, buffer, 'utf8')
}
/**
@params
    body:
        file: File            // required, maximum size 250MB
        password: String      // required, will be hashed using Argon2
        sharedwith: Array[String] // optional, list of user IDs to share the file with
    headers:
        Authorization: Bearer <token> (required)

@returns
    200:
        body:
            message: String    // "File uploaded!"
    400:
        body:
            error: String      // "Please send file" | "File size exceeds limit of 250MB" | "Please provide a password"
    500:
        body:
            error: String      // "Internal server error"

@description
    Handles file upload requests. The endpoint validates the request, enforces a file size limit,
    requires a password, and saves both the file and its metadata. Metadata includes the original name,
    generated filename, mimetype, file size, associated user ID, optional shared users, and a hashed password.
    Returns success if the file is stored and recorded in the database.
*/
router.post('/upload', verifyToken, upload.single('file'), (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Please send file' });
    }
    if (req.file.size > 250 * 1024 * 1024) {
        return res.status(400).json({ error: 'File size exceeds limit of 250MB' });
    }
    if (!req.body.password) {
        return res.status(400).json({ error: 'Please provide a password' });
    }
    const filename = 'file-' + Date.now();
    argon2.hash(req.body.password).then((hash) => {
        const file = {
            originalname: req.file.originalname,
            filename: filename,
            mimetype: req.file.mimetype,
            length: req.file.length,
            userId: req.userId,
            sharedwith: req.body.sharedwith || [],
            password: hash
        }

        collection('files').then((coll) => {
            coll.insertOne(file);
            saveFile(req.file.buffer, req.body.password, '/public/uploads/' + filename);
            res.send({ message: 'File uploaded!' });
        }).catch((err) => {
            console.error(err);
            return res.status(500).send({ error: 'Internal server error' });
        });
    })
});

/**
@params
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body: Array[Object]
            filename: String   // original file name
            _id: ObjectId(String)      // unique file identifier in the database
    500:
        body:
            error: String      // "Internal server error"

@description
    Retrieves a list of files uploaded by the authenticated user.
    The endpoint queries the database for files associated with the user's ID,
    then returns a simplified array containing only each file's original name and its unique ID.
    Intended for displaying the user's files in the application interface.
*/
router.get('/user-files', verifyToken, (req, res, next) => {
    collection('files').then((coll) => {
        coll.find({ userId: req.userId }).toArray().then((files) => {
            files = files.map(file => ({ filename: file.originalname, _id: file._id, length: file.length, mimetype: file.mimetype }));
            return res.status(200).send(files);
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
        body: Array[Object]
            filename: String   // original file name
            _id: ObjectId      // unique file identifier in the database
    500:
        body:
            error: String      // "Internal server error"

@description
    Retrieves a simplified list of files that have been explicitly shared with the authenticated user.
    The endpoint queries the database for files where the "sharedwith" field contains the user’s ID,
    then returns an array with only the original file name and its unique ID. This is intended for
    listing shared files in the application interface without exposing full metadata.
*/
router.get('/shared-with-me', verifyToken, (req, res, next) => {
    collection('files').then((coll) => {
        coll.find({ sharedwith: { '$in': [req.userId] } }).toArray().then((files) => {
            files = files.map(file => file);
            return res.status(200).send(files);
        });
    }).catch((err) => {
        console.error(err);
        return res.status(500).send({ error: 'Internal server error' });
    })
});

/**
@params
    body:
        fileId: String     // required, unique identifier of the file in the database
        password: String   // required, password to unlock the file (verified against stored hash)
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body: Binary File Stream
            headers:
                Content-Type: String        // MIME type of the file
                Content-Length: Number      // file size in bytes
                Content-Disposition: String // "attachment; filename=<originalname>"
    404:
        body: String   // "File not found"
    500:
        body:
            error: String // "Internal server error" (implicit, e.g., DB or file system failure)

@description
    Allows an authenticated user to download a file they either own or that has been shared with them.
    The endpoint first checks whether the requested file belongs to the user or is shared with them.
    It then verifies the provided password against the stored hash using Argon2. If the password matches
    and the file exists on disk, the file is served as a download with appropriate headers. Otherwise,
    a "File not found" error is returned.
*/
router.post('/getfile', verifyToken, (req, res, next) => {
    collection('files').then((coll) => {
        coll.findOne({
            _id: new ObjectId(req.body.fileId),
            '$or': [
                { sharedwith: { '$in': [req.userId] } },
                { userId: req.userId }
            ]
        }).then((fileInfo) => {
            argon2.verify(fileInfo.password, req.body.password).then((match) => {
                if (match) {
                    const filePath = path.join('/public/uploads/' + fileInfo.filename);
                    if (existsSync(filePath)) {
                        res.setHeader('Content-Type', `${fileInfo.mimetype}`);
                        res.setHeader('Content-Length', `${fileInfo.length}`);
                        res.setHeader('Content-Disposition', `attachment; filename="${fileInfo.originalname}"`);
                        return res.download(filePath);
                    } else {
                        return res.status(404).send('File not found');
                    }
                } else {
                    return res.status(404).send('File not found');
                }
            });
        });
    });
});

/**
@params
    body:
        fileId: String     // required, unique identifier of the file in the database
        password: String   // required, password to confirm ownership before deletion
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body:
            message: String   // "File deleted successfully"
    404:
        body: String          // "File not found"
    500:
        body:
            error: String     // "Internal server error" (implicit, e.g., DB or file system failure)

@description
    Deletes a file owned by the authenticated user. The endpoint ensures that the file belongs 
    to the requesting user and validates the provided password against the stored hash using Argon2.
    If the password matches and the file exists on disk, the file is removed from both the server’s
    filesystem and the database. If the file does not exist or the password is incorrect, a "File not found"
    response is returned. Upon successful deletion, the API responds with a JSON confirmation message.
*/
router.delete('/delete', verifyToken, (req, res, next) => {
    collection('files').then((coll) => {
        coll.findOne({
            _id: new ObjectId(req.body.fileId),
            userId: req.userId
        }).then((fileInfo) => {
            argon2.verify(fileInfo.password, req.body.password).then((match) => {
                if (match) {
                    const filePath = path.join('/public/uploads/' + fileInfo.filename)
                    if (existsSync(filePath)) {
                        rmSync(filePath);
                        coll.deleteOne({ _id: new ObjectId(req.body.fileId) });
                        return res.send({ message: 'File deleted successfully' });
                    } else {
                        return res.status(404).send('File not found');
                    }
                } else {
                    return res.status(404).send('File not found');
                }
            });
        })
    });
});

/**
@params
    body:
        fileId: String     // required, unique identifier of the file in the database
        password: String   // required, password to confirm ownership before accessing full info
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body: Object        // full file document from the database, including:
            _id: ObjectId
            originalname: String
            filename: String
            mimetype: String
            length: Number
            userId: String
            sharedwith: Array[String]
            password: String (hashed)
    404:
        body: String        // "File not found"
    500:
        body:
            error: String   // "Internal server error" (implicit, e.g., DB or hashing failure)

@description
    Retrieves the full metadata of a file owned by the authenticated user. 
    The endpoint verifies that the file belongs to the user and checks the provided 
    password against the stored hash using Argon2. If the verification succeeds, 
    the complete file record is returned. Otherwise, a "File not found" response is sent.
*/
router.post('/get-full-info', verifyToken, (req, res, next) => {
    collection('files').then((coll) => {
        coll.findOne({
            _id: new ObjectId(req.body.fileId),
            userId: req.userId
        }).then((fileInfo) => {
            argon2.verify(fileInfo.password, req.body.password).then((match) => {
                if (match) {
                    return res.status(200).send(fileInfo);
                } else {
                    return res.status(404).send('File not found');
                }
            });
        })
    })
});

/**
@params
    body:
        fileId: String          // required, unique identifier of the file in the database
        password: String        // required, password to confirm ownership before editing access
        sharedwith: Array[String] // required, list of user IDs with whom the file will be shared
    headers:
        Authorization: Bearer <token> (required, validated with verifyToken)

@returns
    200:
        body:
            message: String   // "File updated successfully."
    404:
        body: String          // "File not found"
    500:
        body:
            error: String     // "Internal server error" (implicit, e.g., DB or hashing failure)

@description
    Updates the access permissions of a file owned by the authenticated user.
    The endpoint ensures the file belongs to the requesting user and verifies the 
    provided password against the stored hash using Argon2. If verified, the 
    "sharedwith" field of the file document is updated with the new list of user IDs.
    Returns a success message upon completion. If verification fails, a "File not found"
    response is returned.
*/
router.put('/editaccess', verifyToken, (req, res, next) => {
    collection('files').then((coll) => {
        coll.findOne({
            _id: new ObjectId(req.body.fileId),
            userId: req.userId
        }).then((fileInfo) => {
            argon2.verify(fileInfo.password, req.body.password).then((match) => {
                if (match) {
                    coll.updateOne({ _id: new ObjectId(req.body.fileId) }, { sharedwith: req.body.sharedwith })
                    return res.status(200).json({ message: "File updated successfully." });
                } else {
                    return res.status(404).send('File not found');
                }
            });
        })
    })
});

module.exports = router;
