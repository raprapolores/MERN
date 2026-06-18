import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.COMPASS_URI || "";
const client = new MongoClient("mongodb://adminuser:root123@localhost:27017/", {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true
    },
});

try {
    // Connect to the client to the server
    await client.connect();

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("PINGED your deployment.");
} catch (err) {
    console.error(err);
}

let db = client.db("todos");

export default db;