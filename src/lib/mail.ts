// The address is kept out of the page text and source so simple scrapers miss it.
const KEY = "dWRlLnNzYW11QGhnbmlzaHNuYXY=";

export function mailTo(subject: string, body: string) {
  const to = atob(KEY).split("").reverse().join("");
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
