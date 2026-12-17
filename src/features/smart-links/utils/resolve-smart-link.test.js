import test from "node:test";
import assert from "node:assert/strict";
import { resolveSmartLink, whatsappUrl } from "./resolve-smart-link.js";

const destinations = ["a", "b", "c"].map((id) => ({ id, is_active: true }));
const rule = (type, configuration, destination_id) => ({
    id: type, type, configuration, is_active: true, position: 0,
    destinations: [{ destination_id, weight: 1 }],
});
const base = { destinations, defaultDestinationId: "a" };

test("location takes precedence over random", () => {
    const result = resolveSmartLink({ ...base, country: "PE", rules: [
        rule("random", {}, "c"), rule("location", { countries: ["PE"] }, "b"),
    ] });
    assert.equal(result.destination.id, "b");
});

test("schedule excludes end time", () => {
    const rules = [rule("schedule", { timezone: "UTC", windows: [{ days: [4], start: "09:00", end: "17:00" }] }, "b")];
    assert.equal(resolveSmartLink({ ...base, rules, now: new Date("2026-12-17T16:59:00Z") }).destination.id, "b");
    assert.equal(resolveSmartLink({ ...base, rules, now: new Date("2026-12-17T17:00:00Z") }).destination.id, "a");
});

test("inactive default returns null", () => {
    assert.equal(resolveSmartLink({ destinations: [], defaultDestinationId: "a" }), null);
});

test("WhatsApp URL encodes message", () => {
    assert.equal(whatsappUrl({ phone_number: "51987654321", message: "Hola mundo" }), "https://wa.me/51987654321?text=Hola+mundo");
    assert.throws(() => whatsappUrl({ phone_number: "abc" }));
});
