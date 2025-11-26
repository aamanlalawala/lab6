import React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../pages/home.jsx";

describe("Home page", () => {
  it("shows Aaman's main heading", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeTruthy();
    expect(heading.textContent.toLowerCase()).toContain("aaman");
  });

  it("has a button to view projects", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );

    const buttons = screen.getAllByRole("button", {
      name: /view my projects/i,
    });


    expect(buttons.length).toBeGreaterThan(0);
  });
});
