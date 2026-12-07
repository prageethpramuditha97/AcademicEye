
import transporter from "../config/email";

interface SendPasswordResetEmailInput {
  to: string;
  resetLink: string;
}

export const sendPasswordResetEmail = async ({
  to,
  resetLink,
}: SendPasswordResetEmailInput): Promise<void> => {
  await transporter.sendMail({
    from: `"AcademicEYE" <${process.env.EMAIL_USER}>`,
    to,
    subject: "AcademicEYE - Password Reset",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>AcademicEYE Password Reset</h2>
        <p>We received a request to reset your password.</p>
        <p>Click the button below to reset your password:</p>
        <a href="${resetLink}"
           style="background: #eab308; color: #000; padding: 12px 20px;
           text-decoration: none; border-radius: 5px;">
          Reset Password
        </a>
        <p>This link will expire in 15 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `,
  });
};
