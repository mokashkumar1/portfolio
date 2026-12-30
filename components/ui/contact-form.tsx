"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, AlertCircle, Send, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
    company_website: "", // Honeypot field
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Reset error
    setErrorMessage("");

    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill out all required fields (Name, Email, Message).");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("success");
        // Clear form
        setFormData({
          name: "",
          email: "",
          company: "",
          message: "",
          company_website: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(result.error || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMessage("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-1 bg-gradient-to-b from-cyan-500/20 to-transparent rounded-3xl shadow-2xl shadow-cyan-950/10 overflow-hidden relative border border-white/5">
      <div className="bg-zinc-950/90 backdrop-blur-2xl p-8 md:p-12 rounded-[23px] relative z-10">

        {/* Glow decoration */}
        <div className="absolute -right-20 -top-20 w-48 h-48 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="mb-8">
          <h3 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight">
            Let&apos;s build together
          </h3>
          <p className="text-zinc-400 text-sm mt-2">
            Looking for a builder? Fill out the form below or email me directly.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center py-10 text-center"
            >
              <div className="h-14 w-14 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2">Message Dispatched!</h4>
              <p className="text-zinc-400 text-sm max-w-sm leading-relaxed">
                Thank you for reaching out. I&apos;ve received your query and will get back to you shortly.
              </p>
              <Button
                variant="outline"
                onClick={() => setStatus("idle")}
                className="mt-8 bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-white rounded-full px-6"
              >
                Send another message
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Honeypot field - completely hidden */}
              <div className="absolute top-0 left-0 w-0 h-0 opacity-0 pointer-events-none hidden" aria-hidden="true">
                <input
                  type="text"
                  name="company_website"
                  value={formData.company_website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Full Name <span className="text-cyan-400">*</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={status === "submitting"}
                    className="bg-zinc-900/60 border-zinc-800 focus:border-cyan-500/50 focus:ring-cyan-500/20 text-white placeholder:text-zinc-600 rounded-xl"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    disabled={status === "submitting"}
                    className="bg-zinc-900/60 border-zinc-800 focus:border-cyan-500/50 focus:ring-cyan-500/20 text-white placeholder:text-zinc-600 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="company" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Company <span className="text-zinc-600 font-normal">(Optional)</span>
                </label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Corp"
                  disabled={status === "submitting"}
                  className="bg-zinc-900/60 border-zinc-800 focus:border-cyan-500/50 focus:ring-cyan-500/20 text-white placeholder:text-zinc-600 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project, timeline, or opportunity..."
                  disabled={status === "submitting"}
                  className="flex w-full rounded-xl border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 disabled:cursor-not-allowed disabled:opacity-50 min-h-[120px]"
                  required
                />
              </div>

              {/* Error Box */}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3 text-red-400 text-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Submission failed:</span> {errorMessage}
                  </div>
                </motion.div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={status === "submitting"}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold flex items-center justify-center gap-2 shadow-lg shadow-cyan-950/20 active:scale-[0.99] transition-all duration-150 disabled:opacity-50"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Dispatching...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </Button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
