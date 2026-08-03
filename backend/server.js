import http from "http";
import chalk from "chalk";
import { app } from "./app.js";
import { connectDB } from "./config/dbconfig.js";
import { initSocket } from "./socket/index.js";

const PORT = process.env.PORT || 7000;

connectDB()
    .then(() => {
        const server = http.createServer(app);
        initSocket(server);
        server.listen(PORT, () => {
            console.log(chalk.white.bgGreen(`the server is running successfully on port ${PORT}`));
        });
    })
    .catch((error) => {
        console.log(chalk.white.bgRed(`Error to run the server ${error.message}`));
    });