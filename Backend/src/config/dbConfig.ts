import mongoose from "mongoose";


const mongoDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}`, { dbName: "resort-booking" });
        console.log("mongodb is connected");
    } catch (error) {
        console.log("error while connecting with mongodb", error);
    }
};


export default mongoDB;