import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Projects from "../pages/projects.jsx";

describe("Projects page", () => {
  it("renders the Projects heading", () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const heading = screen.getByRole("heading", { name: /projects/i });
    expect(heading).toBeTruthy();
  });

  it("shows at least one project card", () => {
    const { container } = render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const cards = container.querySelectorAll(".card-tech");
    expect(cards.length).toBeGreaterThan(0);
  });
});
