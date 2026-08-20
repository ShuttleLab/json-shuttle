"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const CURRENT_HOST = "json.shuttlelab.org";

const SIBLING_SITES: { name: string; host: string; featured?: boolean }[] = [
  { name: "PPT", host: "ppt.shuttlelab.org", featured: true },
  { name: "Note", host: "note.shuttlelab.org", featured: true },
  { name: "Status", host: "status.shuttlelab.org", featured: true },
  { name: "PDF2Word", host: "pdf2docx.shuttlelab.org", featured: true },
  { name: "Clipboard", host: "clipboard.shuttlelab.org" },
  { name: "File", host: "file.shuttlelab.org" },
  { name: "JSON", host: "json.shuttlelab.org" },
  { name: "YAML", host: "yaml.shuttlelab.org" },
  { name: "Message", host: "msg.shuttlelab.org" },
  { name: "Docx", host: "docx.shuttlelab.org" },
  { name: "Image", host: "image.shuttlelab.org" },
  { name: "PDF", host: "pdf.shuttlelab.org" },
  { name: "Diff", host: "diff.shuttlelab.org" },
  { name: "QR", host: "qr.shuttlelab.org" },
  { name: "Base64", host: "base64.shuttlelab.org" },
  { name: "URL", host: "url.shuttlelab.org" },
  { name: "Regex", host: "regex.shuttlelab.org" },
  { name: "Time", host: "time.shuttlelab.org" },
  { name: "SMS Forwarder", host: "smsforwarder.shuttlelab.org" },
  { name: "NetPulse", host: "netpulse.shuttlelab.org" },
  { name: "Secretary", host: "secretary.shuttlelab.org" },
];

const TOOL_PAGES: { href: string; labelKey: string }[] = [
  { href: "/tools/format", labelKey: "toolFormat" },
  { href: "/tools/sort", labelKey: "toolSort" },
];

export default function Footer() {
  const { t } = useI18n();
  const others = SIBLING_SITES.filter((s) => s.host !== CURRENT_HOST);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
          <nav
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
            aria-label={t("footer.navAria")}
          >
            <Link href="/" className="hover:text-foreground transition-colors">
              {t("nav.home")}
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <Link href="/about" className="hover:text-foreground transition-colors">
              {t("nav.about")}
            </Link>
            <span className="text-muted-foreground/30">|</span>
            <a
              href="mailto:support@shuttlelab.org"
              className="hover:text-foreground transition-colors"
            >
              {t("footer.contact")}
            </a>
          </nav>

          <div className="flex flex-col items-center gap-1.5 pt-1">
            <span className="text-xs uppercase tracking-wider text-muted-foreground/70">{t("footer.tools")}</span>
            <nav className="flex items-center gap-x-2 gap-y-1 flex-wrap justify-center max-w-3xl">
              {TOOL_PAGES.map((p, idx, arr) => (
                <span key={p.href} className="flex items-center gap-x-2">
                  <Link href={p.href} className="hover:text-foreground transition-colors">
                    {t(`footer.${p.labelKey}`)}
                  </Link>
                  {idx < arr.length - 1 && <span className="text-muted-foreground/30">·</span>}
                </span>
              ))}
            </nav>
          </div>

          <div className="flex flex-col items-center gap-1.5 pt-1">
            <span className="text-xs uppercase tracking-wider text-muted-foreground/70">
              {t("footer.otherTools")}
            </span>
            <div className="flex items-center gap-x-2 gap-y-1 flex-wrap justify-center max-w-3xl">
              {others.map((s, idx) => (
                <span key={s.host} className="flex items-center gap-x-2">
                  <a
                    href={`https://${s.host}`}
                    rel="noopener"
                    className={
                      s.featured
                        ? "font-semibold text-foreground hover:text-primary transition-colors"
                        : "hover:text-foreground transition-colors"
                    }
                  >
                    {s.name}
                  </a>
                  {idx < others.length - 1 && (
                    <span className="text-muted-foreground/30">·</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <p className="pt-1">
            © {currentYear}{" "}
            <a href="https://shuttlelab.org/" className="hover:text-foreground transition-colors">
              {t("common.appName")}
            </a>
            . {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
