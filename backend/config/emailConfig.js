import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// console.log(process.env.EMAIL_HOST, process.env.EMAIL_PORT, process.env.EMAIL_USER, process.env.EMAIL_PASS)
const transporter = nodemailer.createTransport({

    //these values will be stored in .env file for security reasons
    //and the values are constant for all email services, only the host and port may differ
    host: process.env.EMAIL_HOST,   // smtp.gmail.com
    port: parseInt(process.env.EMAIL_PORT), // 587
    secure: false, // false for port 587 (STARTTLS), true for 465
    auth: {
        //these valuse are from teh company or the providers like from google app passwords 
        //from which email you have to send the email 
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

export { transporter }