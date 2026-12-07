// The email design is in emails/contact-notification.html (paste it into the EmailJS template).
// EmailJS credentials. Override them with a .env file if you like:
// VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_lgm75cq",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_5dq3kzt",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "Nq_3Z6s6gbdAt3hSF",
};
