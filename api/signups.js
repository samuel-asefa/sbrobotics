// How many teams are signed up for one of our tournaments, straight from VEX Events.
//   GET /api/signups?event=VE-V5-27-66292  →  { "teams": 31 }
//
// VEX only answers with a key, so this runs on Vercel, where the key is saved as
// VEX_EVENTS_TOKEN. Never put the key in this repo or in anything under src/.
// Without a key it answers { "teams": null } and the page keeps the count
// saved in src/data/hostedEvents.json.

const API = 'https://events.vex.com/api/v2';

const reply = (teams, seconds) =>
  new Response(JSON.stringify({ teams }), {
    headers: {
      'Content-Type': 'application/json',
      // One answer is shared by everyone who asks within this many seconds.
      'Cache-Control': `public, max-age=0, s-maxage=${seconds}, stale-while-revalidate=60`,
    },
  });

export async function GET(request) {
  const event = new URL(request.url, 'https://sbrobotics.vercel.app').searchParams.get('event') ?? '';
  const token = process.env.VEX_EVENTS_TOKEN;
  if (!token || !/^[A-Z]{2}-V5(RC)?-\d{2}-\d{4,6}$/.test(event)) return reply(null, 300);

  const ask = async (path) => {
    const res = await fetch(API + path, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`VEX Events answered ${res.status}`);
    return res.json();
  };

  try {
    const found = (await ask(`/events?sku[]=${event}`)).data?.[0];
    // Only answers for tournaments held at our school.
    if (!found?.location?.venue?.includes('South Brunswick')) return reply(null, 300);
    const total = (await ask(`/events/${found.id}/teams?per_page=1`)).meta?.total;
    return reply(Number.isInteger(total) ? total : null, 60);
  } catch (err) {
    console.error(`signups: ${err.message}`);
    return reply(null, 60);
  }
}
