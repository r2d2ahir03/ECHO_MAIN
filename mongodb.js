const mongoose = require('mongoose')

const URL = process.env.MONGODB_URI || "mongodb+srv://ECHO:123@cluster0.mipeaqr.mongodb.net/?appName=Cluster0"
const dbConnect = () => {

    mongoose.connect(URL)
    const conn = mongoose.connection;

    conn.on("connected", () => {
        console.log("Connected")
    })

    conn.on("disconnected", () => {
        console.log("Disconnected")
    })
    
    conn.on("error", (err) => {
        console.log(err)
    })
}
module.exports = dbConnect