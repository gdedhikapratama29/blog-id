import mongoose from "mongoose";

const connectDB = async () => {
    try {
       await mongoose.connect(process.env.MONGO_URI);
       console.log("mongodb connect succes👌")
    } catch (error) {
        console.log("mongoDB connection error", error);
    }
};

export default connectDB;