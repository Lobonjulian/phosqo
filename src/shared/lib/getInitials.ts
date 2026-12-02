export const getInitials = (fullName: string): string => {
  return fullName
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLocaleLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toLocaleUpperCase())
    .join("");
};
