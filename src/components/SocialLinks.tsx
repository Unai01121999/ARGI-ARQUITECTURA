import { siteConfig } from "@/config/site";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

const networks = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon },
] as const;

export function SocialLinks({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const cls =
    tone === "light"
      ? "border-white/25 text-white/85 hover:border-white hover:bg-white hover:text-brand-dark"
      : "border-line text-brand hover:border-brand hover:bg-brand hover:text-white";
  return (
    <ul className="flex flex-wrap gap-2.5">
      {networks
        .filter((n) => siteConfig.social[n.key])
        .map(({ key, label, Icon }) => (
          <li key={key}>
            <a
              href={siteConfig.social[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.name} en ${label} (se abre en una pestaña nueva)`}
              className={`flex size-11 items-center justify-center rounded-full border transition-all duration-300 ${cls}`}
            >
              <Icon className="size-[18px]" />
            </a>
          </li>
        ))}
    </ul>
  );
}
