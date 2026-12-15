const page = await fetch('https://stefan-china.github.io/keyboard-skies/', { headers: { 'User-Agent': 'SeaGull' } })
const text = await page.text()
console.log('page', page.status, 'len', text.length)
const script = text.match(/<script src="([^"]+)"/)?.[1]
console.log('script:', script)
const logo = text.match(/<img src="([^"]+)"/)?.[1]
console.log('logo:', logo)
const style = text.match(/<style>[\s\S]*?<\/style>/)?.[0]
console.log('styles inlined:', !!style)
const t = await (await fetch(new URL(script, 'https://stefan-china.github.io/keyboard-skies/'), { headers: { 'User-Agent': 'SeaGull' } })).text()
const blob = t.match(/const ART=([^;]+);/)?.[1] ?? ''
const binUrls = [...blob.matchAll(/\.\/([a-zA-Z0-9_]+\.(?:bin|webp))[^\"]*/g)].map((m) => m[1]).slice(0, 30)
console.log('bin urls found:', binUrls.join(', '), 'count', binUrls.length)
console.log('asset status:', await Promise.all([...new Set(binUrls.slice(0, 6))].map(async (f) => {
  const r = await fetch('https://stefan-china.github.io/keyboard-skies/' + f, { headers: { 'User-Agent': 'SeaGull' } })
  return r.status + ' ' + Math.round(Number(r.headers.get('content-length') ?? 0) / 1024) + 'KB ' + f
})))
