const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
const app = express();

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/inventory-demo')
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ Mongo error:', err));

app.use('/', require('./routes'));

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});