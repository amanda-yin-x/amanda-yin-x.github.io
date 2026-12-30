export function validate(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)
    || Object.keys(data).some(k => !["note","name","website"].includes(k))
    || typeof data.note !== "string" || typeof (data.name ?? "") !== "string"
    || data.website || data.note.length > 280 || (data.name ?? "").length > 40) return;
  const note = data.note.normalize().trim();
  const name = (data.name || "").normalize().trim();
  if (!note || /[\r\n]/.test(name) || /[\p{Cc}\p{Cf}]/u.test((note + name).replace(/[\r\n\u200d]/g, ""))
    || /https?:|www\.|[\w-]+\.(com|net|org|io|ru|xyz)\b/i.test(note + " " + name)) return;
  return { note, name };
}
