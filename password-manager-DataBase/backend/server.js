// const { ObjectId } = require("mongodb");
const express = require('express')
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors')
// or as an es module:
// import { MongoClient } from 'mongodb'
dotenv.config()

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passOP';

const app = express()

// console.log(process.env.MONGO_URI) // remove this after you've confirmed it is working
const port = 3000

app.use(bodyparser.json())
// Adds headers: Access-Control-Allow-Origin: *
app.use(cors())

client.connect();

//Get All The Passwords

app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult)
})

//SAVE A  Passwords


app.post('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const collection = db.collection('Passwords');
    const findResult = await collection.insertOne(password);
    res.send({ success: true, result: findResult })
})

//Delete a Password by id
// app.delete('/', async (req, res) => {
//     const password = req.body
//     const db = client.db(dbName);
//     const collection = db.collection('Passwords');
//     const findResult = await collection.deleteOne(password);
//     res.send({ success: true, result: findResult })
// })

const { ObjectId } = require("mongodb");

app.delete("/:id", async (req, res) => {
    try {
        const db = client.db(dbName); // ← add this
        const collection = db.collection("Passwords"); // ← add this

        const id = req.params.id;

        const result = await collection.deleteOne({
            _id: new ObjectId(id)
        });

        res.json({ success: true, result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});





app.listen(port, () => {
    console.log(`Example app listening on  http://localhost:${port}`)
})
