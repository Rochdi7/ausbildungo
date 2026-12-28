// Search spelling: umlauts, accents and Arabic letter variants are treated alike. Runs in the browser too.
export const fold = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .replace(/[\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** Typed text → words to look for; the Arabic article is dropped so that both forms match. */
export const words = (s) => fold(s).split(/\s+/).filter(Boolean).map((w) => (w.length > 4 ? w.replace(/^ال/, '') : w));

/** Parts of a title between which a line may break: after the slash of "Assistent/in", not in "(m/w/d)" */
export const breakable = (title) => title.split(/(?<=\p{L}{2}\/)(?=\p{L}{2})/u);
