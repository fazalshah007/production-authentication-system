import dotenv from "dotenv"
dotenv.config();
import app from "./app.js";
import { mongoDBconneectDatabase } from "./src/db/mongoDB.db.js";
import { DataBase } from "./src/db/databaseStrategy/database.strategy.js";


const port = process.env.PORT || 3000;

const mongoDB = new mongoDBconneectDatabase()
const database = new DataBase(mongoDB)


app.listen(port, async () => {
    await database.connectDB()
    console.log(`server running on port ${port}`);
    
})