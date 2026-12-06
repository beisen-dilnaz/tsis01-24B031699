import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { Portfolio } from "@/components/portfolio/Portfolio";
import { LANGUAGE_STORAGE_KEY } from "@/components/portfolio/LanguageProvider";
import { content, sectionIds } from "@/lib/portfolio-content";
import { portfolioPhotos } from "@/lib/portfolio-photos";

describe("Dilnaz Beisenova academic portfolio", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
  });

  afterEach(() => {
    cleanup();
  });

  it("AC-01 renders exactly eight meaningful main sections", () => {
    const { container } = render(<Portfolio />);
    const sections = container.querySelectorAll("main section[data-section]");

    expect(sections).toHaveLength(8);
    expect(Array.from(sections).map((section) => section.getAttribute("data-section"))).toEqual(
      sectionIds,
    );
    sections.forEach((section) => expect(section.textContent?.trim().length).toBeGreaterThan(80));
  });

  it("AC-02 uses English and the en HTML language code by default", () => {
    render(<Portfolio />);

    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("heading", { level: 1, name: "Dilnaz Beisenova" })).toBeVisible();
    expect(screen.getByText(content.en.intro.description)).toBeVisible();
  });

  it("AC-03 switches all visible portfolio copy to Russian without reloading", () => {
    render(<Portfolio />);

    fireEvent.click(screen.getByTestId("lang-ru"));

    expect(document.documentElement.lang).toBe("ru");
    expect(screen.getByText(content.ru.intro.description)).toBeVisible();
    expect(screen.getByText(content.ru.subjects.items[0]!.title)).toBeVisible();
    expect(screen.getByTestId("lang-ru")).toHaveAttribute("aria-pressed", "true");
  });

  it("AC-04 switches to Kazakh using the kk language code", () => {
    render(<Portfolio />);

    fireEvent.click(screen.getByTestId("lang-kk"));

    expect(document.documentElement.lang).toBe("kk");
    expect(screen.getByText(content.kk.intro.description)).toBeVisible();
    expect(screen.getByText(content.kk.projects.items[0]!.contribution)).toBeVisible();
    expect(document.documentElement.lang).not.toBe("kz");
  });

  it("AC-05 saves the selected language and restores it on a later visit", async () => {
    const firstVisit = render(<Portfolio />);
    fireEvent.click(screen.getByTestId("lang-kk"));
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe("kk");
    firstVisit.unmount();

    render(<Portfolio />);
    await waitFor(() => expect(document.documentElement.lang).toBe("kk"));
    expect(screen.getByTestId("lang-kk")).toHaveAttribute("aria-pressed", "true");
  });

  it("AC-06 opens and closes the accessible mobile navigation", () => {
    render(<Portfolio />);
    const toggle = screen.getByTestId("menu");

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("mobile-navigation")).toBeVisible();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("AC-07 links navigation to all eight section anchors", () => {
    render(<Portfolio />);
    sectionIds.forEach((section) => {
      expect(document.querySelector(`a[href="#${section}"]`)).not.toBeNull();
    });
  });

  it("AC-08 links only to the supplied GitHub profile with safe external-link attributes", () => {
    render(<Portfolio />);
    const link = screen.getByRole("link", {
      name: `${content.en.contact.button}: ${content.en.contact.linkLabel}`,
    });

    expect(link).toHaveAttribute("href", "https://github.com/beisen-dilnaz");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("AC-09 states the academic purpose and privacy rules without a data-collection form", () => {
    const { container } = render(<Portfolio />);

    expect(container.querySelector("form")).toBeNull();
    expect(screen.getByText(content.en.privacy.description)).toBeVisible();
    expect(screen.getByText(content.en.privacy.items[1]!)).toBeVisible();
  });

  it("AC-10 provides translated alternative text for every configured photograph", () => {
    const { container } = render(<Portfolio />);
    const configuredPhotoCount = Object.values(portfolioPhotos).filter(Boolean).length;
    const images = container.querySelectorAll("img");

    expect(images).toHaveLength(configuredPhotoCount);
    images.forEach((image) => {
      expect(image.getAttribute("alt")?.trim().length).toBeGreaterThan(0);
      expect(image.getAttribute("src")?.trim().length).toBeGreaterThan(0);
    });
  });

  it("AC-11 preserves the exact academic project technologies and contributions", () => {
    render(<Portfolio />);

    expect(content.en.projects.items[0]!.technologies).toEqual([
      "Lovable",
      "Supabase",
      "PostgreSQL",
    ]);
    expect(screen.getByText(content.en.projects.items[0]!.contribution)).toBeVisible();
    expect(screen.getByText(content.en.projects.items[1]!.contribution)).toBeVisible();
  });

  it("AC-12 preserves Cyrillic and Kazakh-specific characters in visible translations", () => {
    render(<Portfolio />);
    fireEvent.click(screen.getByTestId("lang-kk"));

    expect(screen.getByText(content.kk.nav.activities)).toHaveTextContent("Қызығушылықтар");
    const majorLabels = screen.getAllByText(content.kk.intro.facts[1]!.value);
    expect(majorLabels.length).toBeGreaterThan(0);
    majorLabels.forEach((label) => expect(label).toHaveTextContent("Ақпараттық жүйелер"));
    expect(screen.getByText(content.kk.footer.backToTop)).toHaveTextContent("Жоғарыға");
  });
});
