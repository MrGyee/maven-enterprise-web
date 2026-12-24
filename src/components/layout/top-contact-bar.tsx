import { Phone, Mail, MapPin } from "lucide-react";
import { getBusinessInfo } from "@/lib/data/business-info";
import { FacebookIcon, InstagramIcon, XIcon, LinkedinIcon, TiktokIcon } from "@/components/shared/social-icons";

export async function TopContactBar() {
  const businessInfo = await getBusinessInfo();
  const socialLinks = [
    { href: businessInfo.socials.facebook, icon: FacebookIcon, label: "Facebook" },
    { href: businessInfo.socials.instagram, icon: InstagramIcon, label: "Instagram" },
    { href: businessInfo.socials.twitter, icon: XIcon, label: "X (Twitter)" },
    { href: businessInfo.socials.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
    { href: businessInfo.socials.tiktok, icon: TiktokIcon, label: "TikTok" },
  ];

  return (
    <div className="hidden bg-foreground text-xs text-white/80 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5">
          <a href={`tel:${businessInfo.phones[0].replace(/\s+/g, "")}`} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5" />
            {businessInfo.phones[0]}
          </a>
          <a href={`mailto:${businessInfo.email}`} className="flex items-center gap-1.5 hover:text-white">
            <Mail className="size-3.5" />
            {businessInfo.email}
          </a>
          <span className="hidden items-center gap-1.5 lg:flex">
            <MapPin className="size-3.5" />
            {businessInfo.address.area}, {businessInfo.address.city}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-white/70 hover:text-white"
            >
              <Icon className="size-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
