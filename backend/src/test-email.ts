
import "dotenv/config";
import transporter from "./config/email";

async function testEmail() {
  try {
    await transporter.verify();

    console.log("Gmail SMTP connection successful!");

  } catch (error) {
    console.error("Email connection failed:", error);
  }
}

testEmail();
