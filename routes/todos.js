import express from "express";

// Connect to DB
import database from "../config/database.js";

// Convert the id from string to ObjectId to _id
import { ObjectId } from "mongodb";


// Use to define routes, middleware and controls the requests starting with a path /todos
const router = express.Router();

// Get list of todos
router.get("/", async (req, res) => {
    let collection = await database.collection("todos");
    let results = await collection.find({}).toArray();
    res.send(results).status(200);
});

// Get single todo by ID
router.get("/:id", async (req, res) => {
    let collection = await database.collection("todos");
    let query = {
        _id: new ObjectId(req.params.id)
    };
    let result = await collection.findOne(query);

    if (!result) {
        res.send("To do not found").status(404);
    } else {
        res.send(result).status(200);
    }
});

// Create to do
router.post("/", async (req, res) => {
    try {
        let newTodo = {
            title: req.body.title,
            description: req.body.description,
            status: req.body.status
        };

        let collection = await database.collection("todos");
        let result = await collection.insertOne(newTodo);
        res.send(result).status(204);
    } catch (err) {
        console.error(err);        
        res.status(500).send("Error adding to do");
    }
});

// Update to do
router.patch("/:id", async (req, res) => {
    try {
        const query = {
            _id: new ObjectId(req.params.id)
        };
        const update = {
            $set: {
                title: req.body.title,
                description: req.body.description,
                status: req.body.status
            },
        };
    
        let collection = await collection.database("todos");
        let result = await collection.updateOne(query, update);
        res.send(result).status(200);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error updating to do");
    }
});

// Delete to do 
router.delete("/:id", async (req, res) => {
    try {
        const query = {
            _id: new ObjectId(req.params.id)
        };
        const collection = await collection.database("todos");
        let result = await collection.deleteOne(query);

        res.send(result).status(200);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting to do");
    }
});

export default router;