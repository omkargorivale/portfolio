import { Mail, Phone, Linkedin, Github } from "lucide-react";
import type { ContactLink } from "../types";

export const CONTACT_EMAIL = "omkargorivale27@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+91 90294 20705";
export const CONTACT_PHONE_HREF = "+919029420705";

export const contactLinks: ContactLink[] = [
  { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: CONTACT_PHONE_DISPLAY, href: `tel:${CONTACT_PHONE_HREF}` },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/" },
  { icon: Github, label: "GitHub", href: "https://github.com/" },
];
