import { contactMessage } from "./contactMessage";
import { faq, service, testimonial } from "./extras";
import { localizedImage, localizedString, localizedText } from "./localized";
import { profile } from "./profile";
import { project } from "./project";
import { siteSettings } from "./siteSettings";

export const schemaTypes = [
  localizedString,
  localizedText,
  localizedImage,
  profile,
  project,
  service,
  testimonial,
  faq,
  siteSettings,
  contactMessage,
];
