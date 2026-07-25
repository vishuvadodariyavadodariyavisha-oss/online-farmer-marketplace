require('dotenv').config();
const express = require("express");
require('./database/connect')
const cors = require("cors");

require('./database/connect');
const userRouter = require('./router/userrouter');
const postRouter = require('./router/postRouter');

const app = express();
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

app.use('/user', userRouter);
app.use('/post', postRouter);

app.get("/", (req, res) => {
    res.send("API is working! Welcome to the backend");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
