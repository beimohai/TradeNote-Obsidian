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

import tseslint from "typescript-eslint";
import obsidianmd from "eslint-plugin-obsidianmd";

// Keep the marketplace review checks reproducible locally and in CI.
export default [{
  files: ["src/**/*.ts"],
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: { project: "./tsconfig.json", tsconfigRootDir: import.meta.dirname },
  },
  plugins: { "@typescript-eslint": tseslint.plugin, obsidianmd },
  rules: {
    "@typescript-eslint/await-thenable": "error",
    "@typescript-eslint/no-unsafe-assignment": "error",
    "@typescript-eslint/no-unnecessary-type-assertion": "error",
    "@typescript-eslint/no-deprecated": "error",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    "obsidianmd/prefer-instanceof": "error",
    "obsidianmd/no-static-styles-assignment": "error",
    "obsidianmd/no-unsupported-api": "error",
    "obsidianmd/hardcoded-config-path": "error",
    "obsidianmd/no-forbidden-elements": "error",
    "obsidianmd/no-global-this": "error",
    "obsidianmd/no-tfile-tfolder-cast": "error",
    "obsidianmd/no-sample-code": "error",
    "obsidianmd/platform": "error",
    "obsidianmd/sample-names": "error",
    "obsidianmd/validate-manifest": "error",
    "obsidianmd/editor-drop-paste": "error",
    "obsidianmd/settings-tab/no-manual-html-headings": "error",
    "obsidianmd/settings-tab/no-deprecated-display": "error",
    "obsidianmd/settings-tab/prefer-setting-definitions": "error",
    "obsidianmd/settings-tab/prefer-update-over-display": "error",
    "obsidianmd/settings-tab/require-display": "error",
  },
}];
