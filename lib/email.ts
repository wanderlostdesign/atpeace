import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

export async function sendEmail({ to, subject, html, text }: EmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: `"AtPeace" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      text,
    })

    console.log('Email sent:', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Email sending failed:', error)
    return { success: false, error }
  }
}

export const emailTemplates = {
  arrangementConfirmation: (customerName: string, arrangementDetails: any) => ({
    subject: 'Arrangement Confirmation - AtPeace',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #64748b;">Arrangement Confirmation</h2>
        <p>Dear ${customerName},</p>
        <p>Thank you for choosing AtPeace for your funeral arrangements. We have received your request and will be in touch shortly to finalize the details.</p>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #334155; margin-top: 0;">Arrangement Details</h3>
          <p><strong>Service Type:</strong> ${arrangementDetails.serviceType}</p>
          <p><strong>Deceased Name:</strong> ${arrangementDetails.deceasedName}</p>
          <p><strong>Service Date:</strong> ${arrangementDetails.serviceDate}</p>
        </div>
        
        <p>If you have any questions or need to make changes, please don't hesitate to contact us.</p>
        <p>With deepest sympathy,<br>The AtPeace Team</p>
      </div>
    `,
    text: `Arrangement Confirmation for ${arrangementDetails.deceasedName}. Service Type: ${arrangementDetails.serviceType}, Date: ${arrangementDetails.serviceDate}`
  }),

  paymentConfirmation: (customerName: string, amount: number, arrangementId: string) => ({
    subject: 'Payment Confirmation - AtPeace',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #64748b;">Payment Confirmation</h2>
        <p>Dear ${customerName},</p>
        <p>We have received your payment of $${amount.toLocaleString()} for arrangement #${arrangementId}.</p>
        
        <div style="background-color: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #0369a1; margin-top: 0;">Payment Details</h3>
          <p><strong>Amount:</strong> $${amount.toLocaleString()}</p>
          <p><strong>Arrangement ID:</strong> ${arrangementId}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        </div>
        
        <p>Thank you for your payment. We will continue to work with you to ensure everything is prepared for your loved one's service.</p>
        <p>With deepest sympathy,<br>The AtPeace Team</p>
      </div>
    `,
    text: `Payment confirmation for $${amount.toLocaleString()} for arrangement #${arrangementId}`
  }),

  serviceReminder: (customerName: string, serviceDetails: any) => ({
    subject: 'Service Reminder - AtPeace',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #64748b;">Service Reminder</h2>
        <p>Dear ${customerName},</p>
        <p>This is a reminder that your loved one's service is scheduled for tomorrow.</p>
        
        <div style="background-color: #fefce8; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #a16207; margin-top: 0;">Service Details</h3>
          <p><strong>Date:</strong> ${serviceDetails.date}</p>
          <p><strong>Time:</strong> ${serviceDetails.time}</p>
          <p><strong>Location:</strong> ${serviceDetails.location}</p>
        </div>
        
        <p>If you have any last-minute questions or need assistance, please contact us immediately.</p>
        <p>With deepest sympathy,<br>The AtPeace Team</p>
      </div>
    `,
    text: `Service reminder for ${serviceDetails.date} at ${serviceDetails.time} at ${serviceDetails.location}`
  })
}
