import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #1E1E35", padding: "60px max(24px, calc((100% - 1200px) / 2)) 40px" }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
        flexWrap: "wrap", gap: "40px", maxWidth: "1200px", margin: "0 auto 40px",
      }}>
        {/* Brand */}
        <div style={{ maxWidth: "300px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <Image src="/logo.svg" alt="Sociops Media" width={36} height={36} style={{ objectFit: "contain" }} />
            <span style={{ fontWeight: "700", fontSize: "16px" }}>
              SOCIOPS <span style={{ color: "#A855F7" }}>MEDIA</span>
            </span>
          </div>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", lineHeight: "1.75", marginBottom: "20px" }}>
            A global digital agency building brands that dominate — wherever in the world they operate.
          </p>
          {/* Social links */}
          <div style={{ display: "flex", gap: "12px" }}>
            {[
              { label: "IG", href: "https://www.instagram.com/sociopsmedia/", title: "Instagram" },
              { label: "LI", href: "https://www.linkedin.com/company/sociopsmedia/", title: "LinkedIn" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.title}
                style={{
                  width: "36px", height: "36px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.5)",
                  textDecoration: "none", transition: "all 0.2s",
                  letterSpacing: "0.02em",
                }}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "60px", flexWrap: "wrap" }}>
          <div>
            <p style={{ fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px" }}>
              Company
            </p>
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About" },
              { href: "/services", label: "Services" },
              { href: "/portfolio", label: "Work" },
              { href: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.href} href={l.href} style={{
                display: "block", fontSize: "14px",
                color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "10px",
              }}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <p style={{ fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px" }}>
              Services
            </p>
            {["Lead Generation", "Web Development", "Social Media", "SEO & Ads", "Content Creation", "AI Marketing"].map((s) => (
              <Link key={s} href="/services" style={{
                display: "block", fontSize: "14px",
                color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "10px",
              }}>
                {s}
              </Link>
            ))}
          </div>
          <div>
            <p style={{ fontSize: "12px", fontWeight: "600", color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "16px" }}>
              Get In Touch
            </p>
            <a href="mailto:sociopsmedia@gmail.com" style={{ display: "block", fontSize: "13px", color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "10px" }}>
              sociopsmedia@gmail.com
            </a>
            <a href="tel:+919810144807" style={{ display: "block", fontSize: "13px", color: "rgba(255,255,255,0.5)", textDecoration: "none", marginBottom: "10px" }}>
              +91 98101 44807
            </a>
            <a href="https://www.instagram.com/sociopsmedia/" target="_blank" rel="noopener noreferrer" style={{ display: "block", fontSize: "13px", color: "rgba(168,85,247,0.7)", textDecoration: "none", marginBottom: "10px" }}>
              @sociopsmedia
            </a>
            <Link href="/contact" style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              marginTop: "8px", fontSize: "13px", fontWeight: "600",
              color: "#A855F7", textDecoration: "none",
            }}>
              Start a project →
            </Link>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: "1px solid #1E1E35", paddingTop: "24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: "12px", maxWidth: "1200px", margin: "0 auto",
      }}>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.25)" }}>
          © {new Date().getFullYear()} Sociops Media. All rights reserved. Serving clients globally.
        </p>
        <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.25)" }}>
          Founded by{" "}
          <span style={{ color: "rgba(168,85,247,0.7)" }}>Ranabeer Chhabra</span>
        </p>
      </div>
    </footer>
  );
}
