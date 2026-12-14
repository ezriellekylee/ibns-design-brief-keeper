/**
 * Catalogue photos come in three sizes named `<name>-mobile.jpg` (800 px), `-tablet.jpg` (1200 px) and `-desktop.jpg` (1600 px).
 * The product keeps ONE url (the mobile one); this builds the srcSet so each screen loads the right size.
 * Any other url (for example one pasted in the admin) gets no srcSet.
 */
export function imgSrcSet(url: string | undefined): string | undefined {
  if (!url || !/-mobile\.jpg$/.test(url)) return undefined;
  const b = url.replace(/-mobile\.jpg$/, "");
  return `${b}-mobile.jpg 800w, ${b}-tablet.jpg 1200w, ${b}-desktop.jpg 1600w`;
}
