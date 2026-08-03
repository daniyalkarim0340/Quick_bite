import { transporter } from '../config/emailConfig.js';
import { CustomError } from '../handlers/CustomError.js';

const sendEmail = async (usermail, subject, html) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: usermail,
            subject: subject,
            html: html
        })
    } catch (error) {
        console.log('Error sending email:', error)
        throw new CustomError(500, 'Failed to send email')
    }
}

export { sendEmail }