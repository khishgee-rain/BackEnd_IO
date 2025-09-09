import express, { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const SECRET_KEY = process.env.SECRET_KEY || "your_secret_key";

app.use(express.json()); 


//  Middleware: Request Logger
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

//  Signup 
app.post("/signup", async (req: Request, res: Response) => {
  const { email, name, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const member = await prisma.member.create({
      data: { email, name, password: hashedPassword },
    });

    res.json({ message: "Member registered!", member });
  } catch (error) {
    res.status(400).json({ error: "Email already exists" });
  }
});

//  Login 
app.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const member = await prisma.member.findUnique({ where: { email } });

  if (!member || !(await bcrypt.compare(password, member.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ memberId: member.id }, SECRET_KEY, { expiresIn: "1h" });

  res.json({ message: "Login successful", token });
});

//  Get All Members 
app.get("/members", async (req: Request, res: Response) => {
  const members = await prisma.member.findMany();
  res.json(members);
});

app.listen(3002, () => {
  console.log("🚀 Server is running on http://localhost:3002");
});
