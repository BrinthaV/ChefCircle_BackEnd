const express = require("express");
const app = express();
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path")


const authenticationRoutes = require("./routes/authenticationRoutes")
const userRoutes = require("./routes/userRoutes")
const recipeRoutes = require("./routes/recipeRoutes")
const reviewRoutes = require("./routes/reviewRoutes")
const feedbackRoutes = require("./routes/feedbackRoutes")
const errorHandler = require("./middleware/errorHandler")

dotenv.config();
app.use(cors())
app.use(express.json())

// routes
app.use("/api/authenticate", authenticationRoutes);
app.use("/api/user",userRoutes)
app.use("/api/recipe", recipeRoutes)
app.use("/api/feedback",feedbackRoutes)

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/reviews", reviewRoutes)

app.use(cors({origin: process.env.FRONTEND_URL,credentials: true}));

app.use(errorHandler)

const dbConnection = require("./config/dbConnection")
dbConnection();

app.listen(process.env.PORT,()=>{
    console.log(`server Connceted in PORT ${process.env.PORT}`)
})