import mongoose from "mongoose";

const connect_DB = async () =>{
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("Database Connected")
    } catch (error) {
        console.log(error)
    }
}
export default connect_DB;