/**
 * OPTIONAL — Firebase Cloud Function (not part of the Next.js app build).
 *
 * This sends the admin a real email whenever a visitor sends a new chat
 * message, even if the admin dashboard tab is closed (the in-app browser
 * notification only works while /admin is open).
 *
 * SETUP:
 *   1. npm install -g firebase-tools   (if not already installed)
 *   2. firebase login
 *   3. From your project root: firebase init functions
 *      - choose your existing project
 *      - JavaScript, and when it asks to overwrite functions/index.js, say No
 *        (keep this file) — or just copy this file's contents in afterward
 *   4. cd functions && npm install nodemailer
 *   5. Set your email credentials (use a Gmail App Password, not your real password):
 *        firebase functions:config:set gmail.user="youraddress@gmail.com" gmail.pass="your-app-password" admin.email="youraddress@gmail.com"
 *   6. From the project root: firebase deploy --only functions
 *
 * After that, this runs automatically — no code in the Next.js app needs to change.
 */

const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");

admin.initializeApp();

const gmailUser = functions.config().gmail?.user;
const gmailPass = functions.config().gmail?.pass;
const adminEmail = functions.config().admin?.email;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: gmailUser, pass: gmailPass },
});

exports.notifyAdminOnNewMessage = functions.firestore
  .document("chats/{chatId}/messages/{messageId}")
  .onCreate(async (snap, context) => {
    const message = snap.data();

    // Only alert on visitor messages, not the admin's own replies
    if (message.sender !== "visitor") return null;

    const chatId = context.params.chatId;
    const chatDoc = await admin.firestore().collection("chats").doc(chatId).get();
    const chatData = chatDoc.data() || {};

    if (!gmailUser || !gmailPass || !adminEmail) {
      console.log("Email not configured — skipping notifyAdminOnNewMessage.");
      return null;
    }

    await transporter.sendMail({
      from: `"Softtechnix Chat" <${gmailUser}>`,
      to: adminEmail,
      subject: `New chat message from ${chatData.name || "a visitor"}`,
      text: `${chatData.name || "A visitor"} says:\n\n"${message.text}"\n\nReply from the admin dashboard: https://www.softtechnix.com/admin`,
    });

    return null;
  });
