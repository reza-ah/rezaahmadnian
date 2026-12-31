import { article } from "./article";
import { contactMessage } from "./contactMessage";
import { faq, service, testimonial } from "./extras";
import {
  localizedArticleText,
  localizedImage,
  localizedString,
  localizedText,
} from "./localized";
import { profile } from "./profile";
import { project } from "./project";
import { siteSettings } from "./siteSettings";

export const schemaTypes = [
  localizedString,
  localizedText,
  localizedArticleText,
  localizedImage,
  profile,
  project,
  article,
  service,
  testimonial,
  faq,
  siteSettings,
  contactMessage,
];
