export const contactEmail = "hello@hausmakeover.sg";

export const bookConsultation = () => {
  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("Consultation enquiry")}`;
};
