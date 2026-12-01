require("dotenv").config();
const express = require("express")
const mysql = require("mysql2/promise")
const session = require("express-session")
const bcrypt = require("bcrypt")
const path = require("path")
const cors = require("cors")

const app = express()
const PORT = Number(process.env.PORT || 3000)

const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3307,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "SteamDB",
    waitForConnections: true,
   connectionLimit: 10,
   queueLimit: 0,
   charset: "utf8mb4"
})

app.use(express.json())
app.use(cors())
app.use(express.static(path.join(__dirname, "view")));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 2
    }
}))

function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.status(401).send("You must login first!");
  }
  return next();
}

//Register
app.post("/register", async (req, res) => {
    const {username, password, confirmPassword} = req.body
    const email = (req.body.email || "").trim().toLowerCase()
    if(!username || !email || !password || !confirmPassword){
      return res.status(400).json({
        sucess: false,
        message: "Fill in all fields"
      })
    }
    if(!/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format"
        })
    }
    if(password !== confirmPassword){
      return res.status(400).json({
        success: false,
        message: "Password not match"
      })
    }
    if(password.length < 8){
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters"
      })
    }
    try {
        const hash = await bcrypt.hash(password, 10)
        await db.query("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", [username, email, hash])
        res.status(201).json({success: true, message: "Register Successful"})
        console.log(req.body)
    } catch(err){
        if(err.code === "ER_DUP_ENTRY"){
            const field = err.sqlMessage.includes("for key 'users.email'") ? "Email" : "Username"
            return res.status(409).json({success: false, message: `${field} already exists`})
        }
        console.error(err)
        res.status(500).json({success: false, message: "Internal Server Error"})
    }
})

//login
app.post("/login", async (req, res) => {
  const {username, password} = req.body
  if(!username || !password){
    return res.status(400).json({
      sucess: false,
      message: "Fill in all fields"
    })
  }
  try{
    const [rows] = await db.query("SELECT id, username, password FROM users WHERE username = ?", [username])
    const user = rows[0]
    if(!user || !(await bcrypt.compare(password, user.password))){
      return res.status(401).json({
        success: false,
        message: "Login Failed - Incorrect Username or Password"
      })
    }
    req.session.user = {id: user.id, username: user.username}
    res.json({
      success: true,
      message: "Login Successful"
    })
  } catch(err){
    console.error(err)
     res.status(500).json({success: false, message: "Internal Server Error"})
  }
})

app.listen(PORT, () => {
  console.log(`Server running on port:http://localhost:${PORT}`)
})

//Check login
app.get("/check-auth", (req, res) => {
    if (req.session && req.session.user) {
        return res.json({
            isLoggedIn: true,
            username: req.session.user.username
        })
    } else {
        return res.status(401).json({isLoggedIn: false})
    }
})