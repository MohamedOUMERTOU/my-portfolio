import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { personalDetails, projectDetails } from "./Details";

const renderAt = (path) => {
  localStorage.setItem("portfolio-lang", "en");
  window.history.pushState({}, "", path);
  return render(<App />);
};

const mainNav = () => screen.getAllByRole("navigation", { name: "Main navigation" })[0];

test("home page shows the name and the main navigation", () => {
  renderAt("/");
  expect(screen.getByRole("heading", { level: 1, name: personalDetails.name })).toBeInTheDocument();
  ["Home", "About", "Skills", "Projects", "Contact"].forEach((label) =>
    expect(within(mainNav()).getByRole("link", { name: label })).toBeInTheDocument()
  );
});

test("about page lists experience and education sections", () => {
  renderAt("/about");
  expect(screen.getByRole("heading", { level: 1, name: "About Me" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Professional Experience" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Education" })).toBeInTheDocument();
});

test("projects page renders one card per project", () => {
  renderAt("/projects");
  projectDetails.forEach(({ title }) =>
    expect(screen.getByRole("heading", { level: 2, name: title.en })).toBeInTheDocument()
  );
});

test("navigating updates the page and the document title", async () => {
  renderAt("/");
  await userEvent.click(within(mainNav()).getByRole("link", { name: "Contact" }));
  expect(await screen.findByRole("button", { name: "Send Message" })).toBeInTheDocument();
  expect(document.title).toMatch(/^Contact/);
});

test("unknown URLs redirect to the home page", () => {
  renderAt("/does-not-exist");
  expect(screen.getByRole("heading", { level: 1, name: personalDetails.name })).toBeInTheDocument();
});

test("language switch translates the interface", async () => {
  renderAt("/");
  await userEvent.click(screen.getAllByRole("button", { name: "Passer en français" })[0]);
  const nav = screen.getAllByRole("navigation", { name: "Navigation principale" })[0];
  expect(within(nav).getByRole("link", { name: "Projets" })).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("fr");
});

test("route pages served with a trailing slash (GitHub Pages) still work", () => {
  renderAt("/about/");
  expect(screen.getByRole("heading", { level: 1, name: "About Me" })).toBeInTheDocument();
  expect(document.title).toMatch(/^About/);
});

test("download CV link matches the selected language", async () => {
  renderAt("/");
  expect(screen.getByRole("link", { name: /Download CV/ })).toHaveAttribute("href", expect.stringMatching(/-EN\.pdf$/));
  await userEvent.click(screen.getAllByRole("button", { name: "Passer en français" })[0]);
  expect(screen.getByRole("link", { name: /Télécharger mon CV/ })).toHaveAttribute("href", expect.stringMatching(/-FR\.pdf$/));
});

test("home page lists the four freelance services", () => {
  renderAt("/");
  const section = screen.getByRole("region", { name: "What I can do for you" });
  expect(within(section).getAllByRole("listitem")).toHaveLength(4);
});
