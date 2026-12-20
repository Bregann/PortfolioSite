// Renders the projects from projects.ts.
// Projects with a screenshot are shown large at the top; the rest are listed underneath.
import { projects, smallProjects } from "./projects.js";
function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
        if (value === undefined)
            continue;
        if (key === "class")
            node.className = value;
        else if (key === "text")
            node.textContent = value;
        else
            node.setAttribute(key, value);
    }
    for (const child of children) {
        if (child)
            node.append(child);
    }
    return node;
}
function externalLink(label, url, className) {
    return el("a", { class: className, href: url, target: "_blank", rel: "noopener", text: label });
}
function title(project, tag) {
    const heading = el(tag, {}, [project.name]);
    if (project.status)
        heading.append(el("span", { class: "status", text: project.status }));
    return heading;
}
function details(project) {
    return [
        el("p", { class: "summary", text: project.summary }),
        el("p", { class: "description", text: project.description }),
        el("p", { class: "tech", text: project.tech.join(" · ") }),
        el("p", { class: "links" }, project.links.map((l) => externalLink(l.label, l.url)))
    ];
}
function featuredProject(project) {
    return el("article", { class: "feature" }, [
        el("a", { class: "shot", href: project.links[project.links.length - 1]?.url, target: "_blank", rel: "noopener", "aria-hidden": "true", tabindex: "-1" }, [
            el("img", { src: project.image, alt: "", loading: "lazy", width: "1600", height: "1000" })
        ]),
        el("div", { class: "feature-text" }, [title(project, "h3"), ...details(project)])
    ]);
}
function moreProject(project) {
    return el("article", { class: "entry" }, [title(project, "h4"), ...details(project)]);
}
function smallItem(project) {
    return el("li", {}, [
        externalLink(project.name, project.url, "small-name"),
        el("span", { class: "small-description", text: project.description }),
        el("span", { class: "small-tech", text: project.tech })
    ]);
}
document.getElementById("featured")?.append(...projects.filter((p) => p.image).map(featuredProject));
document.getElementById("more")?.append(...projects.filter((p) => !p.image).map(moreProject));
document.getElementById("small-list")?.append(...smallProjects.map(smallItem));
const year = document.getElementById("year");
if (year)
    year.textContent = String(new Date().getFullYear());
