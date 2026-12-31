import './prepare-pages.js'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
const git = (...args) => execFileSync('git', args, { cwd: '.pages', stdio: 'inherit' })
if (!existsSync('.pages/.git')) {
  git('init', '--initial-branch=gh-pages')
  git('remote', 'add', 'origin', 'https://github.com/keylorvanega/webiacyber.git')
  const remote = execFileSync('git', ['ls-remote', 'origin', 'refs/heads/gh-pages'], { cwd: '.pages', encoding: 'utf8' })
  if (remote.trim()) {
    git('fetch', '--depth=1', 'origin', 'gh-pages')
    git('reset', '--mixed', 'FETCH_HEAD')
  }
}
const author = (key) => execFileSync('git', ['config', key], { encoding: 'utf8' }).trim()
git('config', 'user.name', author('user.name'))
git('config', 'user.email', author('user.email'))
git('add', '--all')
const changes = execFileSync('git', ['diff', '--cached', '--name-only'], { cwd: '.pages', encoding: 'utf8' })
if (changes.trim()) git('commit', '-m', 'Publicar HTML de WebIA Cyber en GitHub Pages')
git('push', 'origin', 'HEAD:refs/heads/gh-pages')
