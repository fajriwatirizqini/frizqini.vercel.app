import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Intro from "./Intro";

const renderAt = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Intro />
    </MemoryRouter>,
  );

describe("Intro playground inside Work", () => {
  it("opens playground from the query string", () => {
    renderAt("/?tab=work&role=playground");

    expect(screen.getByRole("heading", { name: "Logistic Tech" })).toBeInTheDocument();
  });

  it("switches to playground from the Work tab", async () => {
    renderAt("/?tab=work");

    expect(screen.queryAllByAltText(/ preview \d/)).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Playground" }));

    expect(await screen.findByRole("heading", { name: "Logistic Tech" })).toBeInTheDocument();
  });

  it("has no top-level Playground tab", () => {
    renderAt("/");

    expect(screen.queryByRole("button", { name: "Playground" })).not.toBeInTheDocument();
    expect(screen.queryAllByAltText(/ preview \d/)).toHaveLength(0);
  });
});
