const nodemailer = require("nodemailer");
const Mailgen = require("mailgen")

const otp = Math.floor(1000+ Math.random()*9000)
const sendMail = async(Receiver) => {
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'echo01255@gmail.com',
        pass: process.env.EMAIL_PASS || 'izvdwgpevukzcskn '
    },
});

let MailGenerator = new Mailgen({
    theme: "default",
    product:{
        name: "Gagan Yadav",
        link: "https://mailgen.js/"
    }
})

let response = {
    body:{
        name: "User",
        intro : "Here is your 4 digit OTP (One Time Password)",
        action:{
            button: {
                color: '#5B96F7',
                text: otp
            },
        },
        outro: "See ya at ECHO!"
    },
}

let mail = MailGenerator.generate(response)

let message = {
    from: "echo01255@gmail.com",
    to: Receiver,
    subject: "Login OTP",
    html: mail
}

transporter.sendMail(message)
}

module.exports = {sendMail, otp}