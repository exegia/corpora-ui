import { renameSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import themeData from "../../gpui/crates/corpora-ui/src/foundations/theme.toml"
import paletteData from "../../gpui/crates/corpora-ui/src/foundations/palette.toml"

type Mode = "light" | "dark"
type Modes<T> = Record<Mode, T>
type Role = Modes<string> & Partial<Record<`${Mode}-alpha`, number>>

const { colors, ...sections } = themeData
const roles = colors as Record<string, Role>
const groups = sections as Record<string, string | Modes<string[]>>
const palette = new Map<string, string>()
for (const [name, entry] of Object.entries(
  paletteData.colors as Record<string, string | Record<string, string>>
)) {
  if (typeof entry === "string") {
    palette.set(name, entry)
  } else {
    for (const [step, value] of Object.entries(entry)) {
      palette.set(`${name}.${step}`, value)
    }
  }
}

function paletteProperty(reference: string): string {
  return `--color-${reference.replace(".", "-")}`
}

function resolveColor(reference: string): string {
  if (reference.startsWith("#")) return reference
  if (!palette.has(reference))
    throw new Error(`Unknown shared palette reference: ${reference}`)
  return `var(${paletteProperty(reference)})`
}

// Tailwind already reserves --shadow for its default box-shadow geometry.
function property(role: string): string {
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(role)) {
    throw new Error(`Shared color names must use kebab-case: ${role}`)
  }
  return role === "shadow" ? "--corpora-shadow" : `--${role}`
}

function declarations(mode: Mode): Map<string, string> {
  const result = new Map<string, string>()
  for (const [name, role] of Object.entries(roles)) {
    const color = resolveColor(role[mode])
    const alpha = role[`${mode}-alpha`] ?? 1
    result.set(
      name,
      alpha === 1
        ? color
        : `color-mix(in srgb, ${color} ${alpha * 100}%, transparent)`
    )
  }
  for (const [group, stops] of Object.entries(groups)) {
    if (typeof stops === "string") continue // Theme name and description.
    stops[mode].forEach((stop, index) => {
      result.set(`${group}-${index + 1}`, resolveColor(stop))
    })
  }
  return result
}

function block(selector: string, declarations: string[]): string {
  return `${selector} {\n${declarations.join("\n")}\n}`
}

export function sharedColorStyles(): string {
  const light = declarations("light")
  const dark = declarations("dark")
  const properties = (roles: Map<string, string>) =>
    Array.from(roles, ([name, value]) => `  ${property(name)}: ${value};`)
  const primitives = Array.from(
    palette,
    ([name, value]) => `  ${paletteProperty(name)}: ${value};`
  )
  const bindings = Array.from(
    light.keys(),
    (name) => `  --color-${name}: var(${property(name)});`
  )
  return (
    [
      "/* Generated from the shared Corpora TOML theme. Run bun run colors to update. */",
      block("@theme", primitives),
      block(":root", properties(light)),
      block(".dark", properties(dark)),
      block("@theme inline", bindings),
    ].join("\n\n") + "\n"
  )
}

if (import.meta.main) {
  const path = fileURLToPath(
    new URL("../src/assets/css/colors.generated.css", import.meta.url)
  )
  const css = sharedColorStyles()
  const existing = Bun.file(path)
  if (!(await existing.exists()) || (await existing.text()) !== css) {
    const temporary = `${path}.${process.pid}.tmp`
    writeFileSync(temporary, css)
    renameSync(temporary, path)
  }
}
