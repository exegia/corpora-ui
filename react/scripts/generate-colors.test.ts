import { expect, test } from "bun:test"
import { sharedColorStyles } from "./generate-colors"

test("the checked-in stylesheet matches the shared GPUI theme and palette", async () => {
  const stylesheet = Bun.file(
    new URL("../src/assets/css/colors.generated.css", import.meta.url)
  )
  expect(await stylesheet.text()).toBe(sharedColorStyles())
})
