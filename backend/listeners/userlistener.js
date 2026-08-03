import { USER_EVENTS } from '../events/eventConstant.js';
import eventBus from '../events/eventBus.js';
import { sendEmail } from '../utils/sendEmail.js';
import { buildVerifyEmailTemplate } from '../emialTemplates/verfiy.js';
import { buildResetEmailTemplate } from '../emialTemplates/reset.js';
import { getEmailTemplate } from '../emialTemplates/surcribe.js';

//EVENT NAME AND CALLBACK FUNCTION
eventBus.on(USER_EVENTS.USER_REGISTER, async (user) => {
    try {
        const verifyUrl = `${process.env.BACKEND_URL || 'http://localhost:8080'}/api/auth/verify/${user.verifyToken}`
        const verifyTemplate = buildVerifyEmailTemplate({ name: user.name, verifyUrl })

        //send verification email to the user
        await sendEmail(user.email, verifyTemplate.subject, verifyTemplate.html)
        console.log(`Verification email sent to ${user.email}`)
    } catch (error) {
        console.log('Error sending verification email:', error)
    }
})

eventBus.on(USER_EVENTS.USER_FORGOT_PASSWORD, async ({ user, resetUrl }) => {
    try {
        const resetTemplate = buildResetEmailTemplate({ name: user.name, resetUrl })
        
        //send reset password email to the user
        await sendEmail(user.email, resetTemplate.subject, resetTemplate.html)
    } catch (error) {
        console.log('Error sending reset password email:', error)
    }
})
eventBus.on(USER_EVENTS.USER_SUBCRIBE, async (email) => {
  try {
    console.log('Received email in listener:', email);
    const html = getEmailTemplate(email);

    await sendEmail(
        email,
      "Subscription Confirmation",
      html
    );
  console.log(`Subscription email sent to ${email}`);
  } catch (error) {
    console.error("Email error:", error);
  }
});