import { readFileSync } from 'fs'
const s = readFileSync(process.argv[2], 'utf8')
const lines = s.split('\n')
if (lines.at(-1) === '') lines.pop()
const seen = new Set<string>()
const kept: string[] = []
for (let i = lines.length - 1; i >= 0; i--) {
  if (!seen.has(lines[i])) {
    seen.add(lines[i])
    kept.push(lines[i])
  }
}
kept.reverse()
if (kept.length) process.stdout.write(kept.join('\n') + '\n')
