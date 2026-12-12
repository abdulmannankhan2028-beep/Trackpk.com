import { describe, expect, it } from "vitest";
import { STORE_CONFIG, whatsappUrl } from "@/data/store-config";
import { buildWhatsAppOrderUrl } from "@/lib/whatsapp-order";

describe("store contact", () => {
  it("uses the TRACK.PK name and real WhatsApp number in international form", () => {
    expect(STORE_CONFIG.brandName).toBe("TRACK.PK");
    expect(whatsappUrl()).toBe("https://wa.me/923218122582");
    expect(buildWhatsAppOrderUrl(STORE_CONFIG.whatsappBusinessNumber, "hi")).toBe(
      "https://wa.me/923218122582?text=hi",
    );
  });
});
