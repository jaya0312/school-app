const express = require("express")
const dotEnv = require('dotenv')
const jwt = require('jsonwebtoken')
const mongoose = require("mongoose")
const cors = require("cors");
const bodyParser = require("body-parser");


dotEnv.config()
const app = express()


//middleware
app.use(cors());
app.use(bodyParser.json());

//database connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected Successfully")
})
.catch((error)=>{
    console.log("Error", error)
})


// Routes
const teacherRoutes = require("./routes/teacherRoutes");
const classRoutes = require("./routes/classRoutes");
const busRoutes = require("./routes/busRoutes");
const studentRoutes = require("./routes/studentRoutes");

app.use("/api/teachers", teacherRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/students", studentRoutes);

const PORT = 5000
console.log(process.env)

app.listen(PORT, ()=>{
    console.log(`Server started and running at ${PORT}`)

})

