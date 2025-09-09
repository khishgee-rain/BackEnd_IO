import * as dotenv from "dotenv";
import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Get all products
app.get("/", async (req: Request, res: Response) => {
  const products = await prisma.products.findMany();
  res.json({ success: true, data: products });
});

// Add
app.post("/products", async (req: Request, res: Response) => {
  const { id, name, price } = req.body;
  const product = await prisma.products.create({
    data: { id, name, price },
  });
  res.json({ success: true, data: product });
});

// delete
app.delete("/products/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.products.delete({ where: { id: Number(id) } });
  res.json({ success: true, message: "Product deleted." });
});

// update
app.put("/products/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, price } = req.body;
  const updatedProduct = await prisma.products.update({
    where: { id: Number(id) },
    data: { name, price },
  });
  res.json({ success: true, data: updatedProduct });
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;

