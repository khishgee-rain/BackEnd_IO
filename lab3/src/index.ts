import * as dotenv from "dotenv";
import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import client from "./database/index"

dotenv.config()

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

//get
app.get("/", async (req: Request, res: Response) => {
  const result = await client.query("SELECT * FROM product");
  res.json({ success: true, data: result.rows });
});



//add
app.post("/products", async (req: Request, res: Response) => {
      console.log(req.body); 
  const { id, name, price } = req.body;
  const result = await client.query(
    "INSERT INTO product (id, name, price) VALUES ($1, $2, $3) RETURNING *",
    ['2', 'cola', '3500']
  );
    res.json(result.rows[0],);
    res.json({message: "success"})
});

//delete
app.delete("/products/:id", async (req, res) => {
  const { id } = req.body;
  await client.query("DELETE FROM product WHERE id = $1", [id]);
  res.json({ message: "deleted." });
});


//update
app.put("/products/:id", async (req, res) => {
  const { id ,name, price } = req.body;
  const result = await client.query(
    "UPDATE product SET name = $2, price = $3 WHERE id = $1 RETURNING *",
    ['1', 'cola', '4750']
  );
  res.json(result.rows[0]);
});




app.get("/", (req: Request, res: Response) => { 
    res.send("Hello, typescript with express");
});

app.listen(PORT, async () => {
    console.log(`Server is runing on port ${PORT}`)
});

module.exports = app;