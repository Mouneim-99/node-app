const express = require('express');

// init app :
const PORT = 4000;
const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Hello World</h1> <h3>Hello user </h3>');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});