import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://fiyaan:sufi2107@cluster0.ssvst91.mongodb.net/food-del')
        .then(() => console.log("DB Connected"))
        .catch(err => console.error("DB Connection Error", err));
};
