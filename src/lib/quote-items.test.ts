import { describe, expect, it } from "vitest";
import {
  MAX_QUOTE_ITEMS,
  addToItems,
  buildWhatsAppMessage,
  defaultUnitFor,
  emptyItem,
  itemsFromDraft,
  itemsToFields,
  quoteLines,
  quoteSchema,
  quoteReceiptMessage,
  type QuoteItem,
} from "./quote-shared";

const dubro: QuoteItem = { product: "Dubro Pavers", quantity: "120", unit: "square metres" };
const kerbs: QuoteItem = { product: "Road Kerbs", quantity: "80", unit: "pieces" };
const blank: QuoteItem = { product: "Quad Pavers", quantity: "", unit: "square metres" };

describe("quote list", () => {
  it("keeps the original single-product fields for one line", () => {
    expect(itemsToFields([dubro])).toEqual({
      product: "Dubro Pavers",
      quantity: "120",
      unit: "square metres",
      notSureQuantity: false,
    });
  });
  it("marks one line without a quantity as not sure", () => {
    expect(itemsToFields([blank])).toEqual({ product: "Quad Pavers", quantity: "", unit: "square metres", notSureQuantity: true });
  });
  it("puts several lines into the product field, each with its quantity", () => {
    expect(itemsToFields([dubro, kerbs, blank])).toEqual({
      product: "Dubro Pavers: 120 square metres; Road Kerbs: 80 pieces; Quad Pavers: quantity not sure",
      quantity: "",
      unit: "",
      notSureQuantity: false,
    });
  });
  it("the longest allowed list still passes validation", () => {
    const items = Array.from({ length: MAX_QUOTE_ITEMS }, () => ({
      product: "x".repeat(60),
      quantity: "1".repeat(20),
      unit: "square metres",
    }));
    const r = quoteSchema.safeParse({
      fullName: "Jane Doe",
      phone: "0712345678",
      preferredContact: "whatsapp",
      locationText: "Nakuru",
      consentContact: true,
      ...itemsToFields(items),
    });
    expect(r.success).toBe(true);
  });
  it("lists every product on its own line in the WhatsApp message", () => {
    const { product } = itemsToFields([dubro, kerbs]);
    const msg = buildWhatsAppMessage({ reference: "R1", fullName: "Jane", phone: "07", product, locationText: "Nakuru" });
    expect(msg).toContain("Products:\n- Dubro Pavers: 120 square metres\n- Road Kerbs: 80 pieces");
  });
  it("leaves the single-product message as it was", () => {
    expect(
      quoteLines({ reference: "R1", fullName: "Jane", phone: "07", product: "Cabro", quantityLabel: "5 pieces", locationText: "Nakuru" }),
    ).toEqual(expect.arrayContaining(["Product:", "Cabro", "Quantity:", "5 pieces"]));
  });
});

describe("adding from a product page", () => {
  it("replaces the empty starting line", () => {
    expect(addToItems([emptyItem()], { product: "Cabro" })).toEqual([{ product: "Cabro", quantity: "", unit: "square metres" }]);
  });
  it("keeps lines the customer worked on and adds the new one", () => {
    expect(addToItems([dubro], { product: "Road Kerbs" }).map((i) => i.product)).toEqual(["Dubro Pavers", "Road Kerbs"]);
  });
  it("drops a line that was only pre-filled by an earlier page", () => {
    expect(addToItems([blank], { product: "Road Kerbs" }).map((i) => i.product)).toEqual(["Road Kerbs"]);
  });
  it("keeps a line without a quantity if the customer chose it", () => {
    expect(addToItems([{ ...blank, picked: true }], { product: "Road Kerbs" })).toHaveLength(2);
  });
  it("does not add the same product twice, and takes the new quantity", () => {
    expect(addToItems([dubro], { product: "Dubro Pavers", quantity: "200", unit: "square metres" })).toEqual([{ ...dubro, quantity: "200" }]);
  });
  it("never goes over the limit or loses a customer line", () => {
    const full = Array.from({ length: MAX_QUOTE_ITEMS }, (_, i) => ({ ...dubro, product: `P${i}` }));
    expect(addToItems(full, { product: "New" })).toEqual(full);
  });
  it("opening the form with no product keeps the list", () => {
    expect(addToItems([dubro, kerbs], {})).toEqual([dubro, kerbs]);
  });
});

describe("saved drafts", () => {
  it("reads a draft saved by the old single-product form", () => {
    expect(itemsFromDraft({ product: "Cabro", quantity: "10", unit: "pieces" })).toEqual([{ product: "Cabro", quantity: "10", unit: "pieces" }]);
  });
  it("ignores broken data", () => {
    expect(itemsFromDraft({ items: "nope" })).toEqual([emptyItem()]);
    expect(itemsFromDraft({ items: [null, 4, { product: 1 }] })).toEqual([emptyItem()]);
    expect(itemsFromDraft({})).toEqual([emptyItem()]);
  });
});

describe("units and receipt", () => {
  it("starts with the unit people buy in", () => {
    expect(defaultUnitFor("Dubro Pavers")).toBe("square metres");
    expect(defaultUnitFor("Ready-mix concrete")).toBe("cubic metres");
    expect(defaultUnitFor("Solid Concrete Blocks")).toBe("pieces");
  });
  it("only says sales has the request when it was delivered", () => {
    expect(quoteReceiptMessage("submitted")).toMatch(/sales inbox/i);
    for (const s of ["pending", "failed", "skipped_no_email", "not_configured"]) {
      expect(quoteReceiptMessage(s)).toMatch(/not reached|has not/i);
      expect(quoteReceiptMessage(s)).not.toMatch(/will still see it/i);
    }
  });
});
