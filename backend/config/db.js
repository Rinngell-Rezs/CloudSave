const { MongoClient } = require('mongodb');


const collection = async (coll_name) => {
    try {
        const client = new MongoClient(process.env.mongo_URI);
        await client.connect();
        const database = client.db("local");
        return database.collection(coll_name);
    } catch (e) {
        console.error(e);
    }
}

module.exports = { collection };