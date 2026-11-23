export const formatDate = (value: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(
    new Date(value),
  );

export const tagSlug = (tag: string) =>
  tag.trim().toLowerCase().replace(/\s+/g, "-");
