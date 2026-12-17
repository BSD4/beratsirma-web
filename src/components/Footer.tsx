import Link from "next/link";
import { ArrowUp, Instagram } from "lucide-react";
import { DEFAULT_CMS_CONTENT } from "@/data/cms-defaults";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import type { CmsContent } from "@/types/cms";

export function Footer({
  site = DEFAULT_CMS_CONTENT.site,
  copyrightName = DEFAULT_CMS_CONTENT.footer.copyrightName,
}: {
  site?: CmsContent["site"];
  copyrightName?: string;
}) {
  const instagramUrl = site.instagramUrl || DEFAULT_CMS_CONTENT.site.instagramUrl;
  const instagramHandle =
    site.instagramHandle || DEFAULT_CMS_CONTENT.site.instagramHandle || "@beratsirma.com.tr";
  const facebookUrl = site.facebookUrl?.trim();

  return (
    <footer className="bg-[#080A0D] text-[#A7AEBA] border-t border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Link
              href="/"
              className="text-lg font-semibold text-[#F4F3EF] tracking-tight"
            >
              {site.name}
              <span className="text-[#C49A52]">{site.brandDot}</span>
            </Link>
            <p className="text-xs text-[#7A8291] mt-1">{site.location}</p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
            {site.navLinks.map((link) => (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className="hover:text-[#F4F3EF] transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/projeler" className="hover:text-[#F4F3EF] transition-colors">
              Tüm Arşiv
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#7A8291]">
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${instagramHandle}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.03] text-[#D1D5DB] hover:border-[#C49A52] hover:text-[#DFBE82] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#C49A52]" />
                <span>{instagramHandle}</span>
              </a>
            )}
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Sayfası"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/12 bg-white/[0.03] text-[#D1D5DB] hover:border-[#C49A52] hover:text-[#DFBE82] transition-colors"
              >
                <span>Facebook</span>
              </a>
            )}
            <span>
              © {new Date().getFullYear()} {copyrightName}
            </span>
            <a
              href="#top"
              aria-label="Yukarı çık"
              className="w-8 h-8 rounded-full border border-white/12 flex items-center justify-center text-[#A7AEBA] hover:border-[#C49A52] hover:text-[#DFBE82] transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7A8291]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/kvkk" className="hover:text-[#DFBE82] transition-colors">
              KVKK Aydınlatma Metni
            </Link>
            <Link
              href="/cerez-politikasi"
              className="hover:text-[#DFBE82] transition-colors"
            >
              Çerez Politikası
            </Link>
            <CookieSettingsButton variant="link" />
          </div>
          <span className="text-[11px] text-[#5F6775]">
            6698 Sayılı KVKK &amp; Google Consent Mode v2 Uyumlu
          </span>
        </div>
      </div>
    </footer>
  );
}
