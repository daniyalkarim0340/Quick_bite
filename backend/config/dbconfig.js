import mongoose from "mongoose";
import chalk from 'chalk';

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI)
        console.log(chalk.whiteBright.bold(`MongoDB connected: ${connection.connection.host} and on port ${connection.connection.port} successfully`));
    }
    catch (error) {
        console.log(chalk.redBright.bold(`MongoDB connection failed: ${error.message}`));
    }
}
export { connectDB }