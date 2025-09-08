const express = require("express");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));


const PORT = 8081;

app.listen(PORT, () => console.log(`App started at port ${PORT}`));