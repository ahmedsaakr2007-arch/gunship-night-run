// Bundles dist/ into one self-contained HTML file (no external requests).
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const cssFile = html.match(/<link[^>]+href="\.\/(assets\/[^"]+\.css)"[^>]*>/);
const jsFile = html.match(/<script[^>]+src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/);
let out = html;
if (cssFile) {
  const css = fs.readFileSync(path.join(dist, cssFile[1]), 'utf8');
  out = out.replace(cssFile[0], `<style>\n${css}\n</style>`);
}
if (jsFile) {
  const js = fs.readFileSync(path.join(dist, jsFile[1]), 'utf8').replace(/<\/script>/g, '<\\/script>');
  out = out.replace(jsFile[0], `<script type="module">\n${js}\n</script>`);
}
fs.writeFileSync('dist-standalone/gunship-night-run.html'.replace('dist-standalone/', ''), out);
fs.writeFileSync('gunship-night-run.html', out);
console.log('standalone bytes', out.length, 'css', Boolean(cssFile), 'js', Boolean(jsFile));
