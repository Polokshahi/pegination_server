require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();

const port = process.env.PORT || 3000;

// MongoDB connection URI
const uri = "mongodb+srv://pegination:Nzc50haNhkJ990ZJ@cluster0.fpvzj8u.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Middleware
app.use(express.json());
app.use(cors());

// Create a MongoClient
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        const database = client.db('e-product');
        const productsCollection = database.collection('allProduct');

        
        app.get('/allProducts', async (req, res) => {
            
            const page = parseInt(req.query.page) || 0; 
           
            const limit = parseInt(req.query.limit) || 10; 
            
            // Calculate how many documents to skip
            const skip = page * limit;

            console.log(`Fetching products: Page ${page}, Limit ${limit}, Skip ${skip}`);

            const result = await productsCollection.find()
                .skip(skip)
                .limit(limit)
                .toArray();
            
            res.send(result);
        });

        app.get('/productCount', async (req, res) => {
            const count = await productsCollection.estimatedDocumentCount();
            res.send({ count });
        });

       
        // await client.connect();
        // await client.db("admin").command({ ping: 1 });
        // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } catch (error) {
        console.error("MongoDB connection error:", error);
    } 
}

run().catch(console.dir);

// Express listener
app.get('/', (req, res) => {
    res.send('Pagination Server Running!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}!`);
});