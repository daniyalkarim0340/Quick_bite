import { PK_PHONE_REGEX } from "./partnerSchema";

export const handlePhoneKeyDown = (e) => {
  const allowed = [
    "Backspace",
    "Delete",
    "Tab",
    "Escape",
    "Enter",
    "ArrowLeft",
    "ArrowRight",
    "Home",
    "End",
  ];
  if (allowed.includes(e.key)) return;

  if (e.key === "+") {
    const input = e.target;
    if (input.selectionStart === 0 && !input.value.startsWith("+")) return;
    e.preventDefault();
    return;
  }

  if (!/^[0-9]$/.test(e.key)) e.preventDefault();
};

export const handlePhonePaste = (e) => {
  const pasted = e.clipboardData.getData("text");
  if (!PK_PHONE_REGEX.test(pasted)) e.preventDefault();
};

export const normalizePhone = (phone) => {
  const trimmed = phone.trim();
  if (trimmed.startsWith("+92")) return trimmed;
  if (trimmed.startsWith("0")) return "+92" + trimmed.slice(1);
  return "+92" + trimmed;
};
