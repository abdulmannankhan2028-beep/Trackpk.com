import { Gift, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { whatsappUrl } from "@/data/store-config";

const SEEN_KEY = "stride-consultation-seen";

export function ConsultationPopup() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const timer = window.setTimeout(() => setOpen(true), 8000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    sessionStorage.setItem(SEEN_KEY, "1");
    setOpen(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const text = `Hi TRACK.PK, I'd like a free tracksuit consultation.\nName: ${name.trim()}\nWhatsApp: ${phone.trim()}`;
    window.open(
      `${whatsappUrl()}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    close();
  }

  if (!open) return null;

  return (
    <div
      className="consult-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-title"
      onClick={close}
    >
      <div className="consult-popup__card" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="consult-popup__close" aria-label="Close" onClick={close}>
          <X />
        </button>
        <div className="consult-popup__head">
          <span className="consult-popup__icon">
            <Gift aria-hidden="true" />
          </span>
          <h2 id="consult-title">Wait — Get a FREE Fit Consultation</h2>
          <p>Leave your number and our team will WhatsApp you the right size and set for you.</p>
        </div>
        <form className="consult-popup__form" onSubmit={submit}>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            maxLength={60}
          />
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="WhatsApp number (e.g. 03XX XXXXXXX)"
            aria-label="WhatsApp number"
            maxLength={20}
            pattern="[0-9+\s-]{7,20}"
          />
          <button type="submit">Get My Free Consultation</button>
          <small>No spam. We only message about your tracksuit.</small>
        </form>
      </div>
    </div>
  );
}
