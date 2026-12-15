/* Longer browser cache for the site's media.
   GitHub Pages (via Cloudflare) sends max-age=14400 (4 h) for everything; images and video
   rarely change, so let browsers keep them for 7 days. Anything that isn't a 200 media file
   passes through unchanged. */
const MEDIA = /\.(webp|png|jpe?g|gif|svg|ico|mp4|webm|woff2?)$/i;
const WEEK = 60 * 60 * 24 * 7;

export default {
  async fetch(request) {
    const res = await fetch(request);
    const { pathname } = new URL(request.url);
    if (res.status !== 200 || !MEDIA.test(pathname)) return res;
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', `public, max-age=${WEEK}, stale-while-revalidate=86400`);
    return out;
  },
};
