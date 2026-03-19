"use server"

export async function sendContactMessage(formData: { name: string; email: string; message: string }) {
    // Simulating a database or email service delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    console.log("Server received message:", formData)

    // In a real application, you would use a service like Resend or Nodemailer here:
    // await resend.emails.send({ ... })

    return {
        success: true,
        message: "Your message has been received! I will get back to you soon.",
    }
}
