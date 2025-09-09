import express from "express";
import bodyParser from "body-parser";


const app = express();
const port = 6999;

app.set("view engine", "ejs");
app.set("views", "./views");


app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.render("login");
});


app.post("/login", (req, res) => {
    const { username, password } = req.body;
    console.log("Received login attempt:", username, password);

    if (username === "ADMIN" && password === "ADMIN123") {
        res.redirect("/success");
    } else {
        res.redirect("/fail");
    }
});


app.get("/success", (req, res) => {
    res.render("success");
});

app.get("/fail", (req, res) => {
    res.render("fail");
});


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
