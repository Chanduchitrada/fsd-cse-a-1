const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to log requests
app.use((req, res, next) => {
	console.log(`${req.method} ${req.url}`);
	next();
});
app.get("/",(req ,res) => {
    res.send("Hello CSE Student");
});

app.listen(PORT, () => {
    console.log(`server is running at http://localhost:${PORT}`);
});