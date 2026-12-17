const PRIORITY = { location: 0, referrer: 1, schedule: 2, random: 3 };

function matchesSchedule(config, now) {
    try {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: config.timezone || "UTC",
            weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
        }).formatToParts(now);
        const part = (type) => parts.find((p) => p.type === type)?.value;
        const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part("weekday"));
        const time = part("hour") + ":" + part("minute");
        return (config.windows || []).some((w) =>
            Array.isArray(w.days) && w.days.includes(day) &&
            /^([01]\\d|2[0-3]):[0-5]\\d$/.test(w.start) &&
            /^([01]\\d|2[0-3]):[0-5]\\d$/.test(w.end) &&
            w.start < w.end && time >= w.start && time < w.end
        );
    } catch {
        return false;
    }
}

export function resolveSmartLink({ destinations = [], rules = [], defaultDestinationId, country, source, now = new Date(), random = Math.random }) {
    const active = new Map(destinations.filter((d) => d.is_active).map((d) => [d.id, d]));
    const ordered = rules.filter((r) => r.is_active && Object.hasOwn(PRIORITY, r.type))
        .sort((a, b) => PRIORITY[a.type] - PRIORITY[b.type] || a.position - b.position);

    for (const rule of ordered) {
        const config = rule.configuration || {};
        let matches = false;
        if (rule.type === "location") matches = (config.countries || []).includes(String(country || "").toUpperCase());
        if (rule.type === "referrer") matches = Boolean(source) && (config.sources || []).includes(source);
        if (rule.type === "schedule") matches = matchesSchedule(config, now);
        if (rule.type === "random") matches = true;
        if (!matches) continue;

        const candidates = (rule.destinations || []).filter((d) => active.has(d.destination_id) && Number.isFinite(d.weight) && d.weight > 0);
        if (!candidates.length) continue;
        let chosen = candidates[0];
        if (rule.type === "random") {
            const total = candidates.reduce((sum, d) => sum + d.weight, 0);
            let point = Math.min(Math.max(random(), 0), 1 - Number.EPSILON) * total;
            for (const candidate of candidates) {
                point -= candidate.weight;
                if (point < 0) { chosen = candidate; break; }
            }
        }
        return { destination: active.get(chosen.destination_id), ruleId: rule.id };
    }
    const destination = active.get(defaultDestinationId);
    return destination ? { destination, ruleId: null } : null;
}

export function whatsappUrl(destination) {
    const phone = String(destination?.phone_number || "");
    if (!/^[1-9]\d{7,14}$/.test(phone)) throw new Error("Número de WhatsApp inválido");
    const url = new URL("https://wa.me/" + phone);
    if (destination.message) url.searchParams.set("text", destination.message);
    return url.toString();
}
