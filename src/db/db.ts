import mongoose, { mongo } from "mongoose";

export async function connect(){
    try {
        if(mongoose.connection.readyState >= 1){
            return;
        }

        await mongoose.connect(process.env.MONGO_URI!)
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log("MongoDB connected")
        })

        connection.on('error', (err) => {
            console.log("Mongodb connection error" + err);
            process.exit(1);
        })

    } catch (error) {
        console.log("something went wrong db")
        console.error(error);
    }
}