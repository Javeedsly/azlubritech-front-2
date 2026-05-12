export const CONTACT_MESSAGES_CREATE_URL =
  process.env.NEXT_PUBLIC_CONTACT_MESSAGES_CREATE_URL ??
  "https://azlubritech-project.runasp.net/api/contactmessages/create";

export type ContactMessageCreateBody = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};
