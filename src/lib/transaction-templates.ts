import type { TransactionType } from "@/generated/prisma/client";

export const TRANSACTION_TYPE_LABELS: Record<TransactionType, string> = {
  PURCHASE: "Home Purchase",
  SALE: "Home Sale",
  REFINANCE: "Mortgage Refinance",
  TITLE_TRANSFER: "Title Transfer",
};

export const TRANSACTION_STATUS_LABELS: Record<string, string> = {
  INTAKE: "Getting started",
  IN_PROGRESS: "In progress",
  AWAITING_SIGNATURES: "Awaiting signatures",
  AWAITING_CLOSING: "Awaiting closing",
  CLOSED: "Closed",
};

type MilestoneTemplate = { title: string; description: string };

const PURCHASE_MILESTONES: MilestoneTemplate[] = [
  { title: "Sign retainer agreement", description: "Review and sign the engagement letter so we can officially open your file." },
  { title: "Submit identification", description: "Upload government-issued ID for identity verification, as required by law society rules." },
  { title: "Review agreement of purchase and sale", description: "Our team reviews your APS and flags any conditions that need attention." },
  { title: "Order title search & insurance", description: "We search the title and arrange title insurance for your new property." },
  { title: "Mortgage instructions received", description: "We receive and review mortgage instructions from your lender." },
  { title: "Sign closing documents", description: "Review and sign your final closing package, including the deed and mortgage." },
  { title: "Closing day funds transfer", description: "Funds are exchanged and the transaction is registered on closing day." },
];

const SALE_MILESTONES: MilestoneTemplate[] = [
  { title: "Sign retainer agreement", description: "Review and sign the engagement letter so we can officially open your file." },
  { title: "Submit identification", description: "Upload government-issued ID for identity verification, as required by law society rules." },
  { title: "Review agreement of purchase and sale", description: "Our team reviews the accepted offer and any conditions." },
  { title: "Payout statement requested", description: "We request a mortgage payout statement from your current lender." },
  { title: "Sign closing documents", description: "Review and sign your final closing package, including the transfer/deed." },
  { title: "Closing day funds transfer", description: "Funds are exchanged and the sale is registered on closing day." },
];

const REFINANCE_MILESTONES: MilestoneTemplate[] = [
  { title: "Sign retainer agreement", description: "Review and sign the engagement letter so we can officially open your file." },
  { title: "Submit identification", description: "Upload government-issued ID for identity verification, as required by law society rules." },
  { title: "Mortgage instructions received", description: "We receive and review new mortgage instructions from your lender." },
  { title: "Existing mortgage payout requested", description: "We request a payout statement for your current mortgage, if any." },
  { title: "Sign closing documents", description: "Review and sign your new mortgage and related closing documents." },
  { title: "Registration & funding", description: "The new mortgage is registered and funds are advanced." },
];

const TITLE_TRANSFER_MILESTONES: MilestoneTemplate[] = [
  { title: "Sign retainer agreement", description: "Review and sign the engagement letter so we can officially open your file." },
  { title: "Submit identification", description: "Upload government-issued ID for all parties involved in the transfer." },
  { title: "Confirm transfer details", description: "Confirm the parties, property, and reason for transfer (e.g. estate, gift, joint ownership change)." },
  { title: "Prepare transfer documents", description: "We prepare the deed/transfer and any required declarations." },
  { title: "Sign closing documents", description: "Review and sign the transfer documents." },
  { title: "Registration", description: "The transfer is registered on title." },
];

export function getMilestoneTemplate(type: TransactionType): MilestoneTemplate[] {
  switch (type) {
    case "PURCHASE":
      return PURCHASE_MILESTONES;
    case "SALE":
      return SALE_MILESTONES;
    case "REFINANCE":
      return REFINANCE_MILESTONES;
    case "TITLE_TRANSFER":
      return TITLE_TRANSFER_MILESTONES;
  }
}

export function welcomeMessageFor(type: TransactionType, lawyerFirstName: string) {
  const label = TRANSACTION_TYPE_LABELS[type].toLowerCase();
  return `Hi, I'm ${lawyerFirstName} and I'll be your lawyer for this ${label}. I've opened your file and laid out the checklist you'll see under the Checklist tab. Feel free to message me here anytime with questions — I usually reply within one business day.`;
}
