// ─────────────────────────────────────────────────────────────
//  THE CLINIC FILE  —  the ONLY source of facts the assistant may use.
//  Edit the values here; the AI and the fallback matcher both read this.
// ─────────────────────────────────────────────────────────────

export const clinic = {
  name: "Pearl Smile Dental Clinic",
  area: "Banjara Hills, Hyderabad",

  timings: {
    monday: "9:30 am to 7:30 pm",
    tuesday: "9:30 am to 7:30 pm",
    wednesday: "9:30 am to 7:30 pm",
    thursday: "9:30 am to 7:30 pm",
    friday: "9:30 am to 7:30 pm",
    saturday: "9:00 am to 8:00 pm",
    sunday: "10:00 am to 1:00 pm",
    holidays: "Closed on national holidays. The emergency line still works.",
  },

  doctors: [
    { name: "Dr. Ananya Reddy", aliases: ["ananya", "reddy"], qualification: "BDS, MDS (Endodontics)", role: "Root canal and tooth-saving specialist", days: "Monday to Saturday", keywords: ["endodontist", "root canal specialist"] },
    { name: "Dr. Vikram Rao", aliases: ["vikram", "rao"], qualification: "BDS, MDS (Orthodontics)", role: "Braces specialist", days: "Tuesday, Thursday and Saturday", keywords: ["orthodontist", "braces specialist", "braces doctor"] },
    { name: "Dr. Sana Fatima", aliases: ["sana", "fatima"], qualification: "BDS", role: "General and children's dentist", days: "Monday to Saturday", keywords: ["kids dentist", "child dentist", "children dentist", "children s dentist", "paediatric", "pediatric", "general dentist"] },
    { name: "Dr. Kiran Kumar", aliases: ["kiran", "kumar"], qualification: "BDS, MDS (Oral Surgery)", role: "Oral surgeon for extractions, wisdom teeth and implants", days: "Wednesday, Friday and Saturday", keywords: ["oral surgeon", "surgeon", "implant specialist"] },
  ],

  // Prices are fixed. Each "aliases" list is how patients may ask for it.
  treatments: [
    { name: "Consultation", price: "Rs 500", aliases: ["consultation", "consulting", "check up", "checkup", "check-up", "first visit", "doctor fee", "consultation fee"], note: "The consultation fee is adjusted if you start treatment the same day." },
    { name: "Children's check-up", price: "Rs 400", aliases: ["kids check up", "kids checkup", "child check up", "children check up", "children s check up", "children checkup"] },
    { name: "Dental X-ray (single tooth)", price: "Rs 300", aliases: ["x ray", "xray", "iopa"] },
    { name: "Full mouth X-ray (OPG)", price: "Rs 800", aliases: ["opg", "full mouth x ray", "full mouth xray"] },
    { name: "Scaling and cleaning", price: "Rs 1,200 to Rs 1,800", aliases: ["cleaning", "clean", "scaling", "polishing", "teeth cleaning"] },
    { name: "Tooth-coloured filling", price: "Rs 1,500 to Rs 2,500", aliases: ["filling", "fillings", "composite", "tooth coloured filling", "tooth colored filling"] },
    { name: "Root canal treatment", price: "Rs 6,500 to Rs 9,000", aliases: ["root canal", "rct", "root canal treatment"], note: "The final cost depends on which tooth needs treatment. The crown is charged separately." },
    { name: "Metal-ceramic crown", price: "Rs 5,000 to Rs 7,000", aliases: ["crown", "cap", "crowns", "metal ceramic", "pfm"] },
    { name: "Zirconia crown", price: "Rs 12,000 to Rs 15,000", aliases: ["zirconia"] },
    { name: "Simple tooth extraction", price: "Rs 1,500", aliases: ["extraction", "remove tooth", "tooth removal", "pull out", "take out tooth"] },
    { name: "Wisdom tooth removal (surgical)", price: "Rs 5,000 to Rs 8,000", aliases: ["wisdom tooth", "wisdom teeth", "third molar"] },
    { name: "Teeth whitening (in clinic)", price: "Rs 8,000", aliases: ["whitening", "bleaching", "whiten", "teeth white"] },
    { name: "Metal braces (full treatment)", price: "Rs 35,000 to Rs 45,000", aliases: ["braces", "metal braces"] },
    { name: "Ceramic braces (full treatment)", price: "Rs 50,000 to Rs 60,000", aliases: ["ceramic braces", "clear braces"] },
    { name: "Dental implant (per tooth)", price: "Rs 30,000 to Rs 40,000", aliases: ["implant", "implants"] },
    { name: "Complete denture set", price: "Rs 15,000 to Rs 25,000", aliases: ["denture", "dentures", "false teeth"] },
  ],

  policies: {
    appointments: "Appointments are recommended. Walk-ins are seen when a dentist is free. You can book by calling reception or by asking here in the chat.",
    cancellation: "Please give at least 4 hours' notice to cancel or reschedule. There is no cancellation fee.",
    late: "If you are more than 15 minutes late, we may need to give you the next free slot.",
    payment: "We accept cash, UPI, and debit or credit cards. Payment is made after each visit.",
    discounts: "Our prices are fixed. We do not offer discounts, coupons or special offers.",
    children: "We see children from 3 years of age. A parent or guardian must stay with the child.",
    callback: "If the chat cannot answer, our front desk team calls you back within 2 working hours.",
  },

  insurance: {
    summary: "We offer cashless treatment with Star Health, HDFC ERGO and ICICI Lombard when your policy covers dental treatment.",
    other: "For other insurers, we give you a bill and treatment report so you can claim reimbursement.",
    note: "Most health policies cover dental treatment only after an accident or during hospital admission. Please check your policy.",
    insurers: ["star health", "hdfc ergo", "hdfc", "icici lombard", "icici"],
  },

  location: {
    address: "Pearl Smile Dental Clinic, 2nd Floor, Plot 45, Road No. 12, Banjara Hills, Hyderabad 500034",
    landmark: "Near the Road No. 12 bus stop, opposite the Lotus Pond park lane.",
    parking: "Free basement parking is available for patients.",
    lift: "The building has a lift.",
  },

  contact: {
    reception: "040 4000 1234",
    whatsapp: "90000 45678",
    email: "hello@pearlsmiledental.in",
    emergency: "98000 00123",
    ambulance: "108",
  },
};

// Plain-text version of the file. Used in the AI prompt and to check that
// every number in a reply really exists in the clinic file.
export function clinicText() {
  const c = clinic;
  const lines = [];
  lines.push(`CLINIC: ${c.name}, ${c.area}`);
  lines.push(`\nTIMINGS:`);
  for (const [day, t] of Object.entries(c.timings)) lines.push(`- ${cap(day)}: ${t}`);
  lines.push(`\nDOCTORS:`);
  for (const d of c.doctors) lines.push(`- ${d.name}, ${d.qualification}. ${d.role}. Available ${d.days}.`);
  lines.push(`\nPRICES (fixed):`);
  for (const t of c.treatments) lines.push(`- ${t.name}: ${t.price}.${t.note ? " " + t.note : ""}`);
  lines.push(`\nPOLICIES:`);
  for (const [k, v] of Object.entries(c.policies)) lines.push(`- ${cap(k)}: ${v}`);
  lines.push(`\nINSURANCE:`);
  lines.push(`- ${c.insurance.summary}`);
  lines.push(`- ${c.insurance.other}`);
  lines.push(`- ${c.insurance.note}`);
  lines.push(`\nLOCATION:`);
  lines.push(`- Address: ${c.location.address}`);
  lines.push(`- Landmark: ${c.location.landmark}`);
  lines.push(`- Parking: ${c.location.parking}`);
  lines.push(`- ${c.location.lift}`);
  lines.push(`\nCONTACT:`);
  lines.push(`- Reception phone: ${c.contact.reception}`);
  lines.push(`- WhatsApp: ${c.contact.whatsapp}`);
  lines.push(`- Email: ${c.contact.email}`);
  lines.push(`- Dental emergency line (24 hours): ${c.contact.emergency}`);
  lines.push(`- Ambulance: ${c.contact.ambulance}`);
  return lines.join("\n");
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
