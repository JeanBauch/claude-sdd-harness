import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";

// Smoke test: proves Vitest, jsdom and the `@/` alias work. Replace it with real tests.
test("the home page renders its main heading", () => {
  render(<Home />);

  expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
});
