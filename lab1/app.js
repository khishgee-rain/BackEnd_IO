const express = require("express");
const app = express();
const port = 6969;

app.use(express.json());

app.get("/api", (req, res) => {
  let infos = [
    {
      id: 1,
      name: "Product 1",
      price: 10000
    },
    {
      id: 2,
      name: "Product 2",
      price: 1500
    },
    {
      id: 3,
      name: "Product 3",
      price: 13400
    }
  ];
  
  res.json({
    status: 200,
    message: null,
    data: infos
  });
});

app.post("/api", (req, res) => {
  let info = [
    {
      id: req.body.id1,
      name: req.body.name1,
      price: req.body.price1
    },
    {
      id: req.body.id2,
      name: req.body.name2,
      price: req.body.price2
    },
    {
      id: req.body.id3,
      name: req.body.name3,
      price: req.body.price3
    }
  ];

  res.json({
    status: 200,
    message: null,
    data: info
  });
});


app.post("/sum", (req, res) => {
    const a = req.body.a
    let b = Math.floor(a % 10);
    let c = Math.floor(a / 10) % 10;
    let d = Math.floor(a / 100) % 10;
    let e = Math.floor(a / 1000); 
    let sum = Math.round(b * c * d * e);

    res.json({
        hamtdaaaaa : sum
    })
}
);


app.delete("/del", (req, res) => {
    res.send("deleted");
});


app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
