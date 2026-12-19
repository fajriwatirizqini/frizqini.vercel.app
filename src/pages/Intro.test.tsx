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

describe("Intro UI Design inside Work", () => {
  it("opens UI Design from the query string", () => {
    renderAt("/?tab=work&role=ui-design");

    expect(screen.getByRole("heading", { name: "Logistic Tech" })).toBeInTheDocument();
  });

  it("switches to UI Design from the Work tab", async () => {
    renderAt("/?tab=work");

    expect(screen.queryAllByAltText(/ preview \d/)).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "UI Design" }));

    expect(await screen.findByRole("heading", { name: "Logistic Tech" })).toBeInTheDocument();
  });

  it("has no top-level UI Design tab", () => {
    renderAt("/");

    expect(screen.queryByRole("button", { name: "UI Design" })).not.toBeInTheDocument();
    expect(screen.queryAllByAltText(/ preview \d/)).toHaveLength(0);
  });
});
