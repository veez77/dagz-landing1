"use server";

export async function submitAuditRequest(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;

    if (!name || !email || !phone) {
        return { success: false, error: "Missing required fields" };
    }

    // Simulator: "Trigger a mail behind the scenes to zeevicopel@gmail.com"
    console.log(`
    ---------------------------------------------------
    NEW AUDIT REQUEST RECEIVED
    ---------------------------------------------------
    To: zeevicopel@gmail.com
    Subject: New Silent Audit Request
    
    User Details:
    Name: ${name}
    Email: ${email}
    Phone: ${phone}
    ---------------------------------------------------
  `);

    // In a real production environment, you would use Resend, SendGrid, or Nodemailer here.
    // Example with Resend:
    // await resend.emails.send({
    //   from: 'Dagz <onboarding@dagz.ai>',
    //   to: 'zeevicopel@gmail.com',
    //   subject: 'New Silent Audit Request',
    //   text: ...
    // });

    return { success: true };
}
