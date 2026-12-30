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
  siteSettings,
];
