const express = require("express");
const app = express();
const port = 6969;
app.use(express.json());

app.get("/sum", (req, res) => {
    let a = 1234;
            let b = Math.floor(a % 10);//myangat
            let c = Math.floor(a / 10) % 10; //zuut
            let d = Math.floor(a / 100) % 10; //avart
            let e = Math.floor(a / 1000); //negj
            let sum = Math.round(b * c * d * e);
    console.log(sum)
});

app.post("/api", (req, res) => {
    const a = req.body.a
    let b = Math.floor(a % 10);//myangat
    let c = Math.floor(a / 10) % 10; //zuut
    let d = Math.floor(a / 100) % 10; //arav
    let e = Math.floor(a / 1000); //negj
    let sum = Math.round(b * c * d * e);

    res.json({
        hamtdaaaaa : sum
    })
}
);

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});