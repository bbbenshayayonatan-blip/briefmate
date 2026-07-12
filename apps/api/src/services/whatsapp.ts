import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID!;
const authToken = process.env.TWILIO_AUTH_TOKEN!;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER!;
const whatsappBusinessNumber = process.env.WHATSAPP_BUSINESS_NUMBER || twilioPhone;

const client = twilio(accountSid, authToken);

export interface WhatsAppResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

export async function sendWhatsAppMessage(
  to: string,
  body: string
): Promise<WhatsAppResult> {
  try {
    const formattedTo = to.startsWith("whatsapp:") ? to : `whatsapp:${to}`;
    const formattedFrom = `whatsapp:${whatsappBusinessNumber}`;

    const message = await client.messages.create({
      from: formattedFrom,
      to: formattedTo,
      body,
    });

    return { success: true, messageId: message.sid };
  } catch (err) {
    console.error("Twilio WhatsApp error:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to send WhatsApp message",
    };
  }
}

export async function sendSummaryViaWhatsApp(
  to: string,
  summary: { title: string; content: string; actionItems?: string; keyDecisions?: string }
): Promise<WhatsAppResult> {
  const message = [
    `📋 *Meeting Summary: ${summary.title}*`,
    "",
    summary.content,
    "",
  ];

  if (summary.keyDecisions) {
    message.push(`🔑 *Key Decisions:*`);
    message.push(summary.keyDecisions);
    message.push("");
  }

  if (summary.actionItems) {
    message.push(`✅ *Action Items:*`);
    message.push(summary.actionItems);
  }

  message.push("", "— Sent by BriefMate");

  return sendWhatsAppMessage(to, message.join("\n"));
}
