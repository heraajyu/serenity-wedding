/**
 * @param {import('./$types').PageLoadEvent} event
 */
export async function load({ params, fetch }) {
  const slug = params.slug;

  // 🔹 Ambil data pernikahan dari tab DataWedding
  const resWedding = await fetch(
    `https://sheetdb.io/api/v1/823o1fkbmecsm/search?sheet=DataWedding&slug=${slug}`,
  );
  const weddingData = await resWedding.json();

  if (!weddingData.length) {
    return { error: "Undangan tidak ditemukan" };
  }

  // 🔹 Ambil RSVP dari tab RSVP_Ucapan berdasarkan slug yang sama
  const resRSVP = await fetch(
    `https://sheetdb.io/api/v1/823o1fkbmecsm/search?sheet=RSVP_Ucapan&slug=${slug}`,
  );
  const rsvpData = await resRSVP.json();

  return {
    invite: weddingData[0],
    rsvpData,
  };
}
