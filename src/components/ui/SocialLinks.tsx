import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const socialLinks = [
  { name: "Facebook", icon: <Facebook className="h-5 w-5" />, href: "https://www.facebook.com/hanvrix" },
  { name: "Twitter", icon: <Twitter className="h-5 w-5" />, href: "https://x.com/hanvrix_tech" },
  { name: "LinkedIn", icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/company/hanvrix/" },
  { name: "Instagram", icon: <Instagram className="h-5 w-5" />, href: "https://www.instagram.com/hanvrix?stkn=NnB1MXFqZWQ3NHlq" },
];

export const SocialLinks = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex space-x-4 ${className}`}>
      {socialLinks.map((social, idx) => (
        <a
          key={idx}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className="group relative w-10 h-10 text-white rounded-lg bg-white/5 border-[1.5px] border-primary-green flex items-center justify-center hover:bg-[#0F2D5C]/35 hover:text-white transition-colors duration-300"
        >
          {/* Clockwise Navy Blue Border Draw on Hover */}
          <svg
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className="absolute -inset-[1.5px] w-[calc(100%+3px)] h-[calc(100%+3px)] pointer-events-none"
          >
            <rect
              x="1.5"
              y="1.5"
              width="37"
              height="37"
              rx="7.5"
              stroke="#0F2D5C"
              strokeWidth="2.2"
              strokeDasharray="142"
              className="[stroke-dashoffset:142] group-hover:[stroke-dashoffset:0] transition-[stroke-dashoffset] duration-500 ease-in-out"
            />
          </svg>

          <span className="relative z-10">{social.icon}</span>
        </a>
      ))}
    </div>
  );
};
