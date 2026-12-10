async function run() {
  const res = await fetch('https://gitapress.org/ebook/free');
  const text = await res.text();
  const hrefs = Array.from(text.matchAll(/href="([^"]+)"/g), (m) => m[1]);
  const unique = [...new Set(hrefs)];
  console.log('Unique hrefs on /ebook/free:');
  console.log(unique.filter(h => !h.startsWith('/_next')));
}
run();
