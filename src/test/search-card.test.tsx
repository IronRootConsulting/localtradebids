/** @vitest-environment jsdom */
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { liveListingStates } from "@/data/listingStates";
import { STATES } from "@/data/ltb";

const navigate = vi.fn();

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    Link: ({
      to,
      children,
      className,
    }: {
      to: string;
      children: React.ReactNode;
      className?: string;
    }) => (
      <a href={typeof to === "string" ? to : "/"} className={className}>
        {children}
      </a>
    ),
    useNavigate: () => navigate,
  };
});

import { SearchCard } from "@/routes/index";

afterEach(() => {
  cleanup();
  navigate.mockReset();
});

describe("homepage SearchCard multi-state picker", () => {
  it("lists every live state and starts with no state selected", () => {
    render(<SearchCard />);
    const select = screen.getByLabelText("State") as HTMLSelectElement;
    const live = liveListingStates();
    expect([...select.options].map((o) => o.value)).toEqual(["", ...live.map((s) => s.slug)]);
    expect(select.value).toBe("");
    expect(screen.getByPlaceholderText("Pick a state, then type a county")).toBeTruthy();
    expect(screen.queryByPlaceholderText(/Type a Florida county/)).toBeNull();
    expect(
      screen.getByText(new RegExp(`Live in ${live.length} states`)),
    ).toBeTruthy();
    expect(screen.getByRole("link", { name: "see all states" }).getAttribute("href")).toBe(
      "/states/",
    );
    if (STATES.some((s) => !s.live)) {
      expect(screen.getByRole("link", { name: "Join the waitlist" }).getAttribute("href")).toBe(
        "/coming-soon/",
      );
    }
  });

  it("asks the visitor to pick a state before searching a county", () => {
    render(<SearchCard />);
    fireEvent.change(screen.getByPlaceholderText("Pick a state, then type a county"), {
      target: { value: "Collier" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(screen.getByText("Pick a state first.")).toBeTruthy();
    expect(navigate).not.toHaveBeenCalled();
  });

  it("switches the county list with the selected state and clears the county field", () => {
    render(<SearchCard />);
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "florida" } });
    const county = screen.getByPlaceholderText(/Type a Florida county/) as HTMLInputElement;
    fireEvent.change(county, { target: { value: "Collier" } });
    expect(county.value).toBe("Collier");

    fireEvent.change(screen.getByLabelText("State"), { target: { value: "georgia" } });
    const next = screen.getByPlaceholderText(/Type a Georgia county/) as HTMLInputElement;
    expect(next.value).toBe("");
    const options = [...document.querySelectorAll("#county-list option")].map(
      (o) => (o as HTMLOptionElement).value,
    );
    expect(options).toContain("Fulton");
    expect(options).not.toContain("Collier");
  });

  it("uses parish or borough wording in the search placeholder for Louisiana and Alaska", () => {
    render(<SearchCard />);
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "louisiana" } });
    expect(screen.getByPlaceholderText(/Type a Louisiana parish/)).toBeTruthy();
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "alaska" } });
    expect(screen.getByPlaceholderText(/Type an Alaska borough or census area/)).toBeTruthy();
  });

  it("navigates to the selected state's county page", () => {
    render(<SearchCard />);
    fireEvent.change(screen.getByLabelText("State"), { target: { value: "georgia" } });
    fireEvent.change(screen.getByPlaceholderText(/Type a Georgia county/), {
      target: { value: "Fulton" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(navigate).toHaveBeenCalledWith({
      to: "/$state/$county/",
      params: { state: "georgia", county: "fulton" },
    });
  });

  it("points unpublished states at the waitlist instead of rejecting live states", () => {
    render(<SearchCard />);
    fireEvent.change(screen.getByPlaceholderText("Pick a state, then type a county"), {
      target: { value: "Ohio" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    if (liveListingStates().some((s) => s.slug === "ohio")) {
      expect(screen.getByText(/Ohio is live/)).toBeTruthy();
    } else {
      expect(screen.getByText(/We currently list bids in/)).toBeTruthy();
    }
    expect(navigate).not.toHaveBeenCalled();
  });
});
