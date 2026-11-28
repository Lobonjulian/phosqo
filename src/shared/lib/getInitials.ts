export const getInitials = (fullName: string): string => {
  return fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toLocaleUpperCase())
    .join("");
};
