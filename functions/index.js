/**
 * Firebase Cloud Functions for Softtechnix.
 *
 * Contains:
 *   1. notifyAdminOnNewMessage      — emails admin on new chat messages (existing)
 *   2. notifyAdminOnNewQuoteRequest — emails admin on new quote/marketing inquiry
 *                                     (QuoteForm + MarketingInquiryForm both write
 *                                     to the "quoteRequests" collection)
 *   3. notifyAdminOnNewContact      — emails admin on new ContactForm submission
 *   4. sendSignupOtp           — generates + emails a 6-digit signup OTP via SendGrid
 *   5. verifySignupOtp         — verifies the OTP, creates the Firebase Auth user,
 *                                and returns a custom token so the client can log in
 *
 * SETUP (one-time):
 *   1. cd functions
 *   2. npm install
 *   3. Set your SendGrid credentials:
 *        firebase functions:config:set sendgrid.key="YOUR_SENDGRID_API_KEY" sendgrid.from="noreply@softtechnix.com"
 *      (the "from" address MUST be a verified sender/domain in your SendGrid account)
 *   4. Keep your existing gmail config for the chat-notify function:
 *        firebase functions:config:set gmail.user="you@gmail.com" gmail.pass="app-password" admin.email="you@gmail.com"
 *   5. From the project root: firebase deploy --only functions
 */

const functions = require("firebase-functions");
const admin = require("firebase-admin");
const nodemailer = require("nodemailer");
const sgMail = require("@sendgrid/mail");

admin.initializeApp();

// ---------------------------------------------------------------------------
// 1. EXISTING: notify admin on new chat message (unchanged)
// ---------------------------------------------------------------------------
const gmailUser = functions.config().gmail?.user;
const gmailPass = functions.config().gmail?.pass;
const adminEmail = functions.config().admin?.email;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: gmailUser, pass: gmailPass },
});

// ---------------------------------------------------------------------------
// WhatsApp instant alert via CallMeBot (free — no cost, no signup fee).
// One-time setup (per admin phone number):
//   1. Save +34 644 59 71 67 in your phone contacts as "CallMeBot".
//   2. WhatsApp that number: "I allow callmebot to send me messages"
//   3. You'll get an apikey back in a reply message.
//   4. Set config: firebase functions:config:set callmebot.phone="923XXXXXXXXX" callmebot.apikey="123456"
//      (phone in international format, no + or spaces)
// If not configured, this silently does nothing — email notifications still work.
// ---------------------------------------------------------------------------
const callmebotPhone = functions.config().callmebot?.phone;
const callmebotApikey = functions.config().callmebot?.apikey;

async function sendWhatsAppAlert(text) {
  if (!callmebotPhone || !callmebotApikey) return;
  try {
    const url = `https://api.callmebot.com/whatsapp.php?phone=${callmebotPhone}&text=${encodeURIComponent(
      text
    )}&apikey=${callmebotApikey}`;
    await fetch(url);
  } catch (err) {
    console.error("WhatsApp alert (CallMeBot) failed:", err);
  }
}

exports.notifyAdminOnNewMessage = functions.firestore
  .document("chats/{chatId}/messages/{messageId}")
  .onCreate(async (snap, context) => {
    const message = snap.data();

    if (message.sender !== "visitor") return null;

    const chatId = context.params.chatId;
    const chatDoc = await admin.firestore().collection("chats").doc(chatId).get();
    const chatData = chatDoc.data() || {};

    if (gmailUser && gmailPass && adminEmail) {
      await transporter.sendMail({
        from: `"Softtechnix Chat" <${gmailUser}>`,
        to: adminEmail,
        subject: `New chat message from ${chatData.name || "a visitor"}`,
        text: `${chatData.name || "A visitor"} says:\n\n"${message.text}"\n\nReply from the admin dashboard: https://www.softtechnix.com/admin`,
      });
    } else {
      console.log("Email not configured — skipping email for notifyAdminOnNewMessage.");
    }

    await sendWhatsAppAlert(
      `💬 New chat message from ${chatData.name || "a visitor"}:\n"${message.text}"`
    );

    return null;
  });

// ---------------------------------------------------------------------------
// 2. NEW: notify admin on new quote request / marketing inquiry
//    (QuoteForm.js and MarketingInquiryForm.js both write to "quoteRequests")
// ---------------------------------------------------------------------------
exports.notifyAdminOnNewQuoteRequest = functions.firestore
  .document("quoteRequests/{requestId}")
  .onCreate(async (snap) => {
    const data = snap.data();

    if (gmailUser && gmailPass && adminEmail) {
      await transporter.sendMail({
        from: `"Softtechnix Website" <${gmailUser}>`,
        to: adminEmail,
        subject: `New quote request from ${data.name || "a visitor"}`,
        text: [
          `Name: ${data.name || "-"}`,
          `Email: ${data.email || "-"}`,
          `Phone: ${data.phone || "-"}`,
          `Project type: ${data.projectType || "-"}`,
          `Budget: ${data.budget || "-"}`,
          `Timeline: ${data.timeline || "-"}`,
          data.referredBy ? `Referred by: ${data.referredBy}` : null,
          "",
          `Details:\n${data.details || "-"}`,
          "",
          "View in admin dashboard: https://www.softtechnix.com/admin",
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } else {
      console.log("Email not configured — skipping email for notifyAdminOnNewQuoteRequest.");
    }

    await sendWhatsAppAlert(
      `📩 New quote request from ${data.name || "a visitor"} (${data.projectType || "-"})\nBudget: ${
        data.budget || "-"
      } | Timeline: ${data.timeline || "-"}\nPhone: ${data.phone || "-"}`
    );

    return null;
  });

// ---------------------------------------------------------------------------
// 3. NEW: notify admin on new contact form submission ("contacts" collection)
// ---------------------------------------------------------------------------
exports.notifyAdminOnNewContact = functions.firestore
  .document("contacts/{contactId}")
  .onCreate(async (snap) => {
    const data = snap.data();

    if (gmailUser && gmailPass && adminEmail) {
      await transporter.sendMail({
        from: `"Softtechnix Website" <${gmailUser}>`,
        to: adminEmail,
        subject: `New contact form message from ${data.name || "a visitor"}`,
        text: [
          `Name: ${data.name || "-"}`,
          `Email: ${data.email || "-"}`,
          `Phone: ${data.phone || "-"}`,
          `Subject: ${data.subject || "-"}`,
          "",
          `Message:\n${data.message || "-"}`,
          "",
          "View in admin dashboard: https://www.softtechnix.com/admin",
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } else {
      console.log("Email not configured — skipping email for notifyAdminOnNewContact.");
    }

    await sendWhatsAppAlert(
      `✉️ New contact message from ${data.name || "a visitor"} (${data.subject || "-"})\n"${
        data.message || "-"
      }"`
    );

    return null;
  });

// ---------------------------------------------------------------------------
// 4. NEW: Signup OTP via SendGrid
// ---------------------------------------------------------------------------
const sendgridKey = functions.config().sendgrid?.key;
const sendgridFrom = functions.config().sendgrid?.from;

if (sendgridKey) {
  sgMail.setApiKey(sendgridKey);
}

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const OTP_COLLECTION = "signupOtps";

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000)); // 6 digits
}

/**
 * Client calls this first, with { email, password }.
 * Generates an OTP, stores it (with the pending password) in Firestore,
 * and emails the code via SendGrid.
 */
exports.sendSignupOtp = functions.https.onCall(async (data, context) => {
  const email = (data.email || "").trim().toLowerCase();
  const password = data.password || "";

  if (!email || !password) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Email and password are required."
    );
  }
  if (password.length < 6) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Password must be at least 6 characters."
    );
  }
  if (!sendgridKey || !sendgridFrom) {
    throw new functions.https.HttpsError(
      "failed-precondition",
      "Email service is not configured. Contact the admin."
    );
  }

  // Reject if an account already exists for this email
  try {
    await admin.auth().getUserByEmail(email);
    throw new functions.https.HttpsError(
      "already-exists",
      "An account with this email already exists. Please log in instead."
    );
  } catch (err) {
    if (err.code !== "auth/user-not-found") {
      // Re-throw HttpsError from the check above, or unexpected errors
      if (err instanceof functions.https.HttpsError) throw err;
    }
    // auth/user-not-found is the expected/OK case — continue
  }

  const code = generateOtp();
  const expiresAt = Date.now() + OTP_TTL_MS;

  await admin.firestore().collection(OTP_COLLECTION).doc(email).set({
    code,
    password,
    expiresAt,
    createdAt: Date.now(),
  });

  try {
    await sgMail.send({
      to: email,
      from: sendgridFrom,
      subject: "Your Softtechnix verification code",
      text: `Your verification code is ${code}. It expires in 5 minutes.`,
      html: `<p>Your Softtechnix verification code is:</p>
             <h2 style="letter-spacing:4px;">${code}</h2>
             <p>This code expires in 5 minutes. If you didn't request this, ignore this email.</p>`,
    });
  } catch (err) {
    console.error("SendGrid send error:", err?.response?.body || err);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to send verification email. Please try again."
    );
  }

  return { success: true };
});

/**
 * Client calls this after the user enters the OTP, with { email, code }.
 * On success: creates the Firebase Auth user, deletes the OTP record,
 * and returns a custom token the client can use to sign in.
 */
exports.verifySignupOtp = functions.https.onCall(async (data, context) => {
  const email = (data.email || "").trim().toLowerCase();
  const code = (data.code || "").trim();

  if (!email || !code) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Email and code are required."
    );
  }

  const otpRef = admin.firestore().collection(OTP_COLLECTION).doc(email);
  const otpSnap = await otpRef.get();

  if (!otpSnap.exists) {
    throw new functions.https.HttpsError(
      "not-found",
      "No pending verification found. Please request a new code."
    );
  }

  const otpData = otpSnap.data();

  if (Date.now() > otpData.expiresAt) {
    await otpRef.delete();
    throw new functions.https.HttpsError(
      "deadline-exceeded",
      "This code has expired. Please request a new one."
    );
  }

  if (otpData.code !== code) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "Incorrect code. Please try again."
    );
  }

  // Create the actual Firebase Auth user now that the email is verified
  let userRecord;
  try {
    userRecord = await admin.auth().createUser({
      email,
      password: otpData.password,
      emailVerified: true,
    });
  } catch (err) {
    console.error("createUser error:", err);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to create account. Please try again."
    );
  }

  await otpRef.delete();

  const customToken = await admin.auth().createCustomToken(userRecord.uid);

  return { success: true, token: customToken };
});