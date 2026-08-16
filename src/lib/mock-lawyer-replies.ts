// Canned responses used to simulate the assigned lawyer replying to a client
// message. This is a demo/portfolio project — there is no real lawyer here.

const GENERIC_REPLIES = [
  "Thanks for the message — I've made a note of this on your file and will follow up shortly.",
  "Got it, thank you. I'll review this and get back to you within one business day.",
  "Thanks for flagging that. I'll take a look and update your checklist if anything changes.",
];

const KEYWORD_REPLIES: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["closing date", "close", "when"],
    reply:
      "Great question — your closing date is shown at the top of your Overview tab. If anything changes on the agreement, let me know right away and I'll update it.",
  },
  {
    keywords: ["document", "upload", "sign", "signature"],
    reply:
      "You can upload or e-sign anything outstanding from the Documents tab. I'll review it as soon as it comes in and update the status.",
  },
  {
    keywords: ["mortgage", "lender", "funds", "payment"],
    reply:
      "Thanks — mortgage/funding details are handled directly with your lender and our office. I'll flag this and make sure it's reflected on your checklist.",
  },
  {
    keywords: ["id", "identification", "passport", "license"],
    reply:
      "For identity verification we just need a clear photo of a government-issued ID uploaded to the Documents tab — I'll confirm once it's received.",
  },
];

export function generateMockLawyerReply(messageBody: string): string {
  const lower = messageBody.toLowerCase();
  for (const { keywords, reply } of KEYWORD_REPLIES) {
    if (keywords.some((k) => lower.includes(k))) {
      return reply;
    }
  }
  return GENERIC_REPLIES[Math.floor(Math.random() * GENERIC_REPLIES.length)];
}
