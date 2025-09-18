import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, emailTemplates } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Send email to support team
    const supportEmail = {
      to: process.env.SMTP_USER || 'support@atpeace.com',
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #64748b;">New Contact Form Submission</h2>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #334155; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
          </div>
          
          <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #0369a1; margin-top: 0;">Message</h3>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          
          <p>Please respond to this inquiry as soon as possible.</p>
        </div>
      `,
      text: `Contact Form Submission from ${name} (${email})\n\nSubject: ${subject}\n\nMessage: ${message}`
    }

    const result = await sendEmail(supportEmail)

    if (result.success) {
      // Send confirmation email to customer
      const confirmationEmail = {
        to: email,
        subject: 'Thank you for contacting AtPeace',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #64748b;">Thank You for Contacting Us</h2>
            <p>Dear ${name},</p>
            <p>Thank you for reaching out to AtPeace. We have received your message and will respond as soon as possible.</p>
            
            <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #334155; margin-top: 0;">Your Message</h3>
              <p><strong>Subject:</strong> ${subject}</p>
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
            
            <p>If this is an urgent matter, please call us at (555) 123-4567.</p>
            <p>With deepest sympathy,<br>The AtPeace Team</p>
          </div>
        `,
        text: `Thank you for contacting AtPeace. We have received your message about "${subject}" and will respond soon.`
      }

      await sendEmail(confirmationEmail)

      return NextResponse.json(
        { message: 'Message sent successfully' },
        { status: 200 }
      )
    } else {
      return NextResponse.json(
        { message: 'Failed to send message' },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}
