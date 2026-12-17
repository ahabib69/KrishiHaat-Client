// Contact details and social pages of the marketplace, shown in the footer.
// A value that is left empty is not shown at all, so the footer never has a made-up
// phone number or a link that leads nowhere. Fill these in with the real ones.
type SiteInfo = {
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  // Full addresses, for example "https://www.facebook.com/your-page"
  facebookUrl: string;
  xUrl: string;
  youtubeUrl: string;
};

export const SITE: SiteInfo = {
  contactEmail: "",
  contactPhone: "",
  contactAddress: "",
  facebookUrl: "",
  xUrl: "",
  youtubeUrl: "",
};
