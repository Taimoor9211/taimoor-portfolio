/** Joins truthy class names together. */
export const cn = (...classes) => classes.filter(Boolean).join(" ");
