// Renders the projects from projects.ts and wires up the filter buttons.

import { projects, smallProjects, type Project, type SmallProject } from "./projects.js";

type Child = Node | string | null | undefined;

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | undefined> = {},
  children: Child[] = []
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) {
    if (child) node.append(child);
  }
  return node;
}

function externalLink(label: string, url: string, className?: string): HTMLAnchorElement {
  return el("a", { class: className, href: url, target: "_blank", rel: "noopener", text: label });
}

function media(project: Project): HTMLDivElement {
  if (project.image) {
    return el("div", { class: "project-media" }, [
      el("img", {
        src: project.image,
        alt: `Screenshot of ${project.name}`,
        loading: "lazy",
        width: "1600",
        height: "1000"
      })
    ]);
  }
  // No screenshot yet: a quiet placeholder with the project's initial.
  return el("div", { class: "project-media placeholder", "aria-hidden": "true" }, [
    el("span", { text: project.name.charAt(0) })
  ]);
}

function projectCard(project: Project): HTMLElement {
  const title = el("h3", { class: "project-title" }, [project.name]);
  if (project.status) title.append(el("span", { class: "status", text: project.status }));

  return el("article", { class: "project", "data-tags": project.tags.join(" ") }, [
    media(project),
    el("div", { class: "project-body" }, [
      title,
      el("p", { class: "project-summary", text: project.summary }),
      el("p", { class: "project-description", text: project.description }),
      el("ul", { class: "tech", "aria-label": "Technology used" }, project.tech.map((t) => el("li", { text: t }))),
      el("div", { class: "project-links" }, project.links.map((l) => externalLink(`${l.label} ↗`, l.url)))
    ])
  ]);
}

function smallItem(project: SmallProject): HTMLLIElement {
  return el("li", {}, [
    el("div", { class: "small-main" }, [
      externalLink(project.name, project.url, "small-name"),
      el("span", { class: "small-description", text: project.description })
    ]),
    el("span", { class: "small-tech", text: project.tech })
  ]);
}

function setUpFilters(cards: HTMLElement[]): void {
  const usedTags = new Set<string>(projects.flatMap((p) => p.tags));
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".filter"));

  for (const button of buttons) {
    const filter = button.dataset.filter ?? "all";
    // Hide filters that would show nothing.
    if (filter !== "all" && !usedTags.has(filter)) button.hidden = true;

    button.addEventListener("click", () => {
      for (const b of buttons) {
        const active = b === button;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      }
      for (const card of cards) {
        const tags = (card.dataset.tags ?? "").split(" ");
        card.hidden = filter !== "all" && !tags.includes(filter);
      }
    });
  }
}

const list = document.getElementById("project-list");
const smallList = document.getElementById("small-list");
const year = document.getElementById("year");

const cards = projects.map(projectCard);
list?.append(...cards);
smallList?.append(...smallProjects.map(smallItem));
setUpFilters(cards);
if (year) year.textContent = String(new Date().getFullYear());
