import mongoose from "mongoose";

export class BaseDatabase {
    connectDB(){
        throw new Error("database implement!!!")
    }
}

export class mongoDBconneectDatabase extends BaseDatabase {
    async connectDB(){
        try {
           await mongoose.connect(process.env.MONGODB_URL)
           console.log("MongoDB Connect Database");
           
        } catch (error) {
            console.log("MongoDB connection Failed =>", error.message);
            process.exit(1)
        }
    }
}