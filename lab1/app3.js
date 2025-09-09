const express = require("express");
const app = express();
const port = 6969;

app.use(express.json());

app.delete("/del", (req, res) => {
    res.send("deleted");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});