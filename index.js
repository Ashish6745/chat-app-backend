const express = require('express');
const connectDB = require('./db');
require('dotenv').config();
const userRoutes = require('./routes/userRoutes');

connectDB();

const app = express();
app.use(express.json()); 
const PORT = process.env.PORT || 3000;
const colors = require('colors');

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api/user', userRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`.cyan.bgWhite);
});
