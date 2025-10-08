import express from "express";
import passport from "passport";
import session from "express-session";
import GoogleStrategy from "passport-google-oauth20";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "./config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
  session({
    secret: config.sessionSecret,
    resave: false,
    saveUninitialized: true,
  })
);
app.use(express.static(path.join(__dirname, "views")));
app.use(express.json());

app.use(passport.initialize());
app.use(passport.session());

app.use("/login", (req, res) => {
  const filePath = path.join(__dirname, "views", "login.html");
  res.sendFile(filePath);
});

app.listen(5000, () => {
  console.log(`Server is running on port ${5000}`);
});
