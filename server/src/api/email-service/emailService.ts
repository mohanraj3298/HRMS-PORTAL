import * as fs from "fs";
import nodemailer from "nodemailer";
import * as path from "path";

const transporter = nodemailer.createTransport({
  // service: "gmail",
  service: "outlook",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
});

export const sendTemplatedEmail = (to, subject, htmlTemplate) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to,
    subject,
    html: htmlTemplate,
  };
  return transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("error", error);
    }
  });
};

export const replaceRecipientName = (template, recipientName) => {
  return template.replace("{recipient_name}", recipientName);
};

export const getEmailTemplate = (templateName, recipientName) => {
  const htmlTemplatePath = path.resolve(
    __dirname,
    `../../api/email-service/${templateName}.html`
  );
  const templateContent = fs.readFileSync(htmlTemplatePath, "utf8");
  return replaceRecipientName(templateContent, recipientName);
};
