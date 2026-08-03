export const formatPKR = (value) => {
  if (!value && value !== 0) return "PKR 0";
  return `PKR ${Number(value).toLocaleString("en-PK")}`;
};
