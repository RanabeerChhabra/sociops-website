"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import { ArrowRight, Mail, Phone, MapPin, Globe } from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

const services = [
  "Web Development",
  "Social Media Management",
  "Lead Generation",
  "SEO & Google Ads",
  "Content Creation",
  "AI Marketing",
  "UI/UX Design",
  "Full Service Partnership",
];

const countries = [
  "India", "United States", "United Kingdom", "UAE", "Canada", "Australia",
  "Singapore", "Germany", "France", "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", company: "", email: "", country: "", service: "", budget: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const isMobile = useIsMobile();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `New enquiry from ${form.name} — ${form.company}`;
    const body = `Name: ${form.name}%0ACompany: ${form.company}%0AEmail: ${form.email}%0ACountry: ${form.country}%0AService: ${form.service}%0ABudget: ${form.budget}%0A%0AMessage:%0A${form.message}`;
    window.location.href = `mailto:sociopsmedia@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    padding: "14px 18px",
    fontSize: "14px",
    color: "#fff",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box" as const,
  };

  const labelStyle = {
    display: "block",
    fontSize: "12px",
    fontWeight: "600",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    marginBottom: "8px",
  };

  return (
    <>
      <CursorGlow />
      <Navbar />
      <main style={{ paddingTop: "100px" }}>

        {/* Hero */}
        <section style={{ padding: "80px max(24px, calc((100% - 1200px) / 2)) 80px", position: "relative", overflow: "hidden" }}>
          <div style={{
            position: "absolute", top: 0, right: "20%",
            width: "600px", height: "500px",
            background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
          <div style={{ position: "absolute", bottom: 0, left: "5%", width: "400px", height: "300px", background: "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{ maxWidth: "760px" }}
          >
            <div className="tag-pill" style={{ display: "inline-flex" }}>Contact Us</div>
            <h1 style={{
              fontSize: "clamp(40px, 7vw, 76px)",
              fontWeight: "800",
              letterSpacing: "-0.04em",
              lineHeight: "1.05",
              marginBottom: "24px",
            }}>
              Let&apos;s build something{" "}
              <span className="gradient-text">extraordinary.</span>
            </h1>
            <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.48)", lineHeight: "1.72", maxWidth: "540px", marginBottom: "36px" }}>
              Whether you&apos;re a startup scaling fast or an established brand going international — we&apos;re ready to make it happen.
            </p>

            {/* Trust pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
            >
              {["🌍 Global clients", "⚡ 24hr response", "✅ 50+ brands served", "🔒 No spam, ever"].map((pill) => (
                <div key={pill} style={{
                  fontSize: "13px", fontWeight: "600",
                  color: "rgba(255,255,255,0.6)",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "100px",
                  padding: "7px 16px",
                }}>
                  {pill}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Form + Info grid */}
        <section style={{ padding: "0 max(24px, calc((100% - 1200px) / 2)) 120px" }}>
          <div style={{
            maxWidth: "1200px", margin: "0 auto",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 400px",
            gap: isMobile ? "40px" : "60px",
            alignItems: "flex-start",
          }}>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                background: "#0F0F1A",
                border: "1px solid #1E1E35",
                borderRadius: "24px",
                padding: "clamp(32px, 5vw, 52px)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: "linear-gradient(90deg, #7C3AED, #2563EB, transparent)",
              }} />

              {submitted ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ fontSize: "48px", marginBottom: "20px" }}>✓</div>
                  <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "12px" }}>Message sent!</h2>
                  <p style={{ color: "rgba(255,255,255,0.48)", lineHeight: "1.7" }}>
                    We&apos;ll get back to you within 24 hours. Check your email for confirmation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2 style={{ fontSize: "22px", fontWeight: "700", letterSpacing: "-0.02em", marginBottom: "32px" }}>
                    Start your project
                  </h2>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                    <div>
                      <label style={labelStyle}>Your Name *</label>
                      <input
                        name="name" required value={form.name} onChange={handleChange}
                        placeholder="Ranabeer Chhabra"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Company</label>
                      <input
                        name="company" value={form.company} onChange={handleChange}
                        placeholder="Sociops Media"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input
                        name="email" type="email" required value={form.email} onChange={handleChange}
                        placeholder="you@company.com"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Country</label>
                      <select
                        name="country" value={form.country} onChange={handleChange}
                        style={{ ...inputStyle, appearance: "none" as const }}
                      >
                        <option value="">Select country</option>
                        {countries.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
                    <div>
                      <label style={labelStyle}>Service Needed</label>
                      <select
                        name="service" value={form.service} onChange={handleChange}
                        style={{ ...inputStyle, appearance: "none" as const }}
                      >
                        <option value="">Select a service</option>
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>Monthly Budget</label>
                      <select
                        name="budget" value={form.budget} onChange={handleChange}
                        style={{ ...inputStyle, appearance: "none" as const }}
                      >
                        <option value="">Select budget</option>
                        <option>Under ₹50K / month</option>
                        <option>₹50K – ₹1L / month</option>
                        <option>₹1L – ₹3L / month</option>
                        <option>₹3L+ / month</option>
                        <option>Let&apos;s discuss</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: "28px" }}>
                    <label style={labelStyle}>Tell us about your project</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      rows={5}
                      placeholder="What are you trying to achieve? Who is your audience? Any specific goals or timelines?"
                      style={{ ...inputStyle, resize: "vertical" as const, fontFamily: "inherit" }}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: "15px" }}>
                    Send Message <ArrowRight size={16} />
                  </button>
                  <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)", textAlign: "center", marginTop: "14px" }}>
                    We respond within 24 hours. No spam, ever.
                  </p>
                </form>
              )}
            </motion.div>

            {/* Info panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              {/* Contact cards */}
              {[
                { icon: Mail, label: "Email", value: "sociopsmedia@gmail.com", href: "mailto:sociopsmedia@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 98101 44807", href: "tel:+919810144807" },
                { icon: Globe, label: "Instagram", value: "@sociopsmedia", href: "https://www.instagram.com/sociopsmedia/" },
                { icon: MapPin, label: "Based in", value: "New Delhi, India — working globally", href: null },
              ].map((c) => {
                const Icon = c.icon;
                const inner = (
                  <div style={{
                    background: "#0F0F1A",
                    border: "1px solid #1E1E35",
                    borderRadius: "16px",
                    padding: "20px 22px",
                    display: "flex", alignItems: "center", gap: "16px",
                    transition: "border-color 0.2s",
                  }}>
                    <div style={{
                      width: "42px", height: "42px",
                      background: "rgba(124,58,237,0.12)",
                      borderRadius: "12px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <Icon size={18} style={{ color: "#A855F7" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "3px" }}>
                        {c.label}
                      </div>
                      <div style={{ fontSize: "14px", fontWeight: "600", color: "rgba(255,255,255,0.8)" }}>
                        {c.value}
                      </div>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    {inner}
                  </a>
                ) : (
                  <div key={c.label}>{inner}</div>
                );
              })}

              {/* Global reach note */}
              <div style={{
                background: "linear-gradient(135deg, rgba(124,58,237,0.12) 0%, rgba(37,99,235,0.12) 100%)",
                border: "1px solid rgba(124,58,237,0.25)",
                borderRadius: "16px",
                padding: "24px",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "1px",
                  background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.6), rgba(37,99,235,0.6), transparent)",
                }} />
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#A855F7", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "10px" }}>
                  🌍 We work globally
                </div>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", lineHeight: "1.72" }}>
                  Based in New Delhi, we partner with brands across India, the UAE, the UK, and beyond. Time zones are no barrier.
                </p>
              </div>

              {/* Response time */}
              <div style={{
                background: "#0F0F1A",
                border: "1px solid #1E1E35",
                borderRadius: "16px",
                padding: "20px 22px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", fontWeight: "600", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "4px" }}>
                    Average response
                  </div>
                  <div style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-0.03em" }}>Under 24 hrs</div>
                </div>
                <div style={{
                  width: "10px", height: "10px", borderRadius: "50%",
                  background: "#22C55E",
                  boxShadow: "0 0 10px #22C55E80",
                }} />
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
