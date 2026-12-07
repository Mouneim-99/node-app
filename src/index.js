const express = require('express');
const mongoose = require('mongoose');

// init app :
const PORT = 4000;
const app = express();


//connect to MongoDB
const DB_USER = 'root';
const DB_PASSWORD = 'example';
const DB_PORT = 27017;
const DB_HOST = 'mongo'; 

const URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}`;
mongoose
    .connect(URI)
    .then(() => console.log('Connected to MongoDB')
).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

app.get('/', (req, res) => {
    res.send('<h1>Hello World</h1> <h3>Hello user</h3>');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});