// Call and WhatsApp links made from the numbers saved in Admin → Logo & site settings.
const digits = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
};
export const telHref = (phone: string) => "tel:+" + digits(phone);
export const waHref = (phone: string, text?: string) =>
  "https://wa.me/" + digits(phone) + (text ? "?text=" + encodeURIComponent(text) : "");
// the large call boxes show an Indian number without +91
export const localPhone = (phone: string) => phone.replace(/^\s*\+91[\s-]*/, "");
