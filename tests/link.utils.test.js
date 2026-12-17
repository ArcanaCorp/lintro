import test from "node:test";
import assert from "node:assert/strict";

import {
    buildPublicLink,
    normalizeWhatsAppPhone,
} from "../src/features/links/utils/link.utils.js";

test("buildPublicLink construye el enlace público", () => {
    assert.equal(buildPublicLink("abc123"), "https://lintro.link/abc123");
    assert.equal(buildPublicLink("https://lintro.link/abc123"), "https://lintro.link/abc123");
    assert.equal(buildPublicLink("lintro.link/abc123"), "https://lintro.link/abc123");
    assert.equal(buildPublicLink("https://lintro.link/https://lintro.link/abc123"), "https://lintro.link/abc123");
});

test("normalizeWhatsAppPhone agrega el código de Perú por defecto", () => {
    assert.equal(normalizeWhatsAppPhone("987 654 321"), "51987654321");
});

test("normalizeWhatsAppPhone no duplica el código de país", () => {
    assert.equal(normalizeWhatsAppPhone("+51 987 654 321"), "51987654321");
});

test("normalizeWhatsAppPhone devuelve vacío para valores vacíos", () => {
    assert.equal(normalizeWhatsAppPhone(""), "");
});
