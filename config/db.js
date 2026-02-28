import mongoose from "mongoose"
import dotenv from "./dotenv.js"

const db = async () => {
    try {
        await mongoose.connect(dotenv.MONGODB_URL);
        console.log(`Database Connect Successful`);

    } catch (error) {
        console.log(error);
    }
}


export default db();