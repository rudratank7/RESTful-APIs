const nodeMaile = require("nodemailer");
const { SENDER_EMAIL, SENDER_PASSWORD } = require("../config/keys");

const sendEmail = async ({ emailTo, subject, code, content }) => {
    const transporter = nodeMaile.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: SENDER_EMAIL,
            pass: SENDER_PASSWORD,
        }
});

const message = {
    to: emailTo,
    subject,
    html: `
    <div>
        <h3>use this below code to ${content}</h3>

        <p><strong> Code: </strong>${code}</p>
    </div>
    `,

}
    await transporter.sendMail(message);

}
module.exports = sendEmail;