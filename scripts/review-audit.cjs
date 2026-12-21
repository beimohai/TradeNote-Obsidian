/*
 * TradeNote-Obsidian
 * Copyright (C) 2026 北漠海 (beimohai)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

const fs = require('node:fs');
const assert = require('node:assert/strict');
const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const versions = JSON.parse(fs.readFileSync('versions.json', 'utf8'));
assert.match(manifest.description, /[.!?]$/, 'Manifest description must end with supported punctuation');
assert.equal(manifest.isDesktopOnly, false, 'TradeNote core remains compatible with mobile');
assert.equal(pkg.version, manifest.version);
assert.match(manifest.version, /^(0|[1-9][0-9]*)[.](0|[1-9][0-9]*)[.](0|[1-9][0-9]*)$/);
assert.equal('pnpm' in pkg, false, 'Keep pnpm configuration in pnpm-workspace.yaml');
assert.equal(pkg.packageManager, 'pnpm@11.25.0');
assert.equal(versions[manifest.version], manifest.minAppVersion);
assert.doesNotMatch(fs.readFileSync('styles.css', 'utf8'), /!important/i);
console.log('PASS: manifest punctuation, release metadata and CSS review checks');
