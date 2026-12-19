import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import PlaygroundTab from "./PlaygroundTab";

const titles = [
  "Logistic Tech",
  "Fashion Tech",
  "E-Commerce: Grocery Mart",
  "Platform Courses (EdTech)",
  "E-Commerce (Property Technology)",
  "Messages Dashboard (SaaS)",
];
const counts = [2, 2, 2, 4, 3, 3];

describe("PlaygroundTab", () => {
  it("renders categories in order", () => {
    render(<PlaygroundTab />);

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(titles);
  });

  it("shows no creation dates", () => {
    render(<PlaygroundTab />);

    expect(screen.queryByText(/\b20\d\d\b/)).not.toBeInTheDocument();
  });

  it("renders every preview, lazy loaded", () => {
    render(<PlaygroundTab />);

    titles.forEach((title, i) => {
      const images = within(screen.getByRole("region", { name: title })).getAllByRole("img");
      expect(images).toHaveLength(counts[i]);
      images.forEach((img, n) => {
        expect(img.getAttribute("src")).toBeTruthy();
        expect(img).toHaveAttribute("loading", "lazy");
        expect(img).toHaveAttribute("alt", `${title} preview ${n + 1}`);
      });
    });
  });

  it("opens and closes the large view", () => {
    render(<PlaygroundTab />);
    const button = screen.getByRole("button", { name: "Enlarge Logistic Tech preview 1" });
    const thumbnailSrc = within(button).getByRole("img").getAttribute("src");

    fireEvent.click(button);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("img")).toHaveAttribute("src", thumbnailSrc);

    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
