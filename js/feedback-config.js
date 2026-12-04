/* Feedback delivery settings.
   The access key and fallback email are left blank in the repository and filled in when the site is
   published, from tools/feedback.local.json (not committed) or the FEEDBACK_KEY / FEEDBACK_EMAIL
   environment variables. See tools/FEEDBACK-SETUP.md. */
window.FEEDBACK_CONFIG = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "2dd05ca7-6617-4a94-b70c-a5681cb0b440",
  fallbackEmail: "",
  project: "Guggenheim CRE Brand Presentation",
  subject: "Guggenheim brand presentation feedback"
};
