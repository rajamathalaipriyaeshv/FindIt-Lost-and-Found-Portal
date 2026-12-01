const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
const userRoutes = require("./routes/userRoute")
const reportlostRoutes = require("./routes/reportlostRoute")
const reportfoundRoutes = require("./routes/reportfoundRoute")
const browsefoundRoutes = require("./routes/browsefoundRoute")
const browselostRoutes = require("./routes/browselostRoute")

dotenv.config()
connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes)
app.use("/api/report", reportlostRoutes)
app.use("/api/report", reportfoundRoutes)
app.use("/api/browse", browsefoundRoutes);
app.use("/api/browse", browselostRoutes);


app.listen(5001, () => {
    console.log("Server running on port 5001")
})
