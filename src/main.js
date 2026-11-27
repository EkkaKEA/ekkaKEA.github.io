const SITE = window.SITE;

const $ = (sel) => document.querySelector(sel);

function h(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else node.setAttribute(key, value);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    node.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function section(id, title) {
  return h("section", { id, class: "section" },
    h("h2", { class: "section-title" }, title));
}

function render() {
  const header = $("header");
  const main = $("main");
  main.replaceChildren();

  main.append(h("section", { class: "hero" },
    h("p", { class: "kicker" }, SITE.hero.kicker),
    h("h2", { class: "hero-title" }, SITE.hero.title),
    h("p", { class: "lead" }, SITE.hero.lead),
    h("a", { class: "btn", href: SITE.hero.cta.href }, SITE.hero.cta.label)));

  const about = section("about", SITE.about.title);
  const aboutBody = h("div", { class: "about-body" });
  SITE.about.text.forEach((p) => aboutBody.append(h("p", null, p)));
  if (SITE.about.facts?.length) {
    aboutBody.append(h("ul", { class: "facts" },
      SITE.about.facts.map((f) => h("li", null, f))));
  }
  if (SITE.about.team?.length) {
    aboutBody.append(h("div", { class: "team" },
      SITE.about.team.map((m) => h("div", { class: "card" },
        h("strong", null, m.name),
        h("p", { class: "muted" }, m.role)))));
  }
  if (SITE.brand.photo) {
    about.append(h("div", { class: "about" },
      h("img", { class: "about-photo", src: SITE.brand.photo, alt: SITE.brand.name, width: 180, height: 180 }),
      aboutBody));
  } else {
    about.append(aboutBody);
  }
  main.append(about);

  const services = section("services", SITE.services.title);
  services.append(h("div", { class: "grid" },
    SITE.services.items.map((s) => h("article", { class: "card" },
      h("h3", null, s.title),
      h("p", null, s.text)))));
  main.append(services);

  const cases = section("cases", SITE.cases.title);
  cases.append(h("div", { class: "grid cases" },
    SITE.cases.items.map((c) => {
      const card = h("article", { class: "card case" },
        h("div", { class: "case-meta" },
          h("span", { class: "tag" }, c.tag),
          h("span", { class: "muted" }, c.year)),
        h("h3", null, c.title),
        h("p", null, c.brief),
        h("p", { class: "muted" }, c.details));
      if (c.hue != null) card.style.setProperty("--hue", c.hue);
      return card;
    })));
  main.append(cases);

  const process = section("process", SITE.process.title);
  process.append(h("ol", { class: "steps" },
    SITE.process.steps.map((s) => h("li", null,
      h("h3", null, s.title),
      h("p", null, s.text)))));
  main.append(process);

  if (SITE.testimonials.items?.length) {
    const testimonials = section("testimonials", SITE.testimonials.title);
    testimonials.append(h("div", { class: "grid" },
      SITE.testimonials.items.map((i) => h("figure", { class: "card quote" },
        h("blockquote", null, i.quote),
        h("figcaption", null,
          h("strong", null, i.author),
          h("span", { class: "muted" }, ` — ${i.role}`))))));
    main.append(testimonials);
  }

  const contacts = section("contacts", SITE.contacts.title);
  contacts.append(
    h("p", { class: "lead" }, SITE.contacts.lead),
    h("p", null, h("a", { class: "btn", href: `mailto:${SITE.contacts.email}` }, SITE.contacts.email)),
    h("ul", { class: "socials" }, SITE.contacts.socials.map((s) =>
      h("li", null, h("a", { href: s.href, rel: "noopener noreferrer", target: "_blank" }, s.label)))));
  main.append(contacts);

  const avatar = SITE.brand.photo
    ? h("img", { class: "avatar", src: SITE.brand.photo, alt: SITE.brand.name, width: 48, height: 48 })
    : h("span", { class: "mono" }, SITE.brand.short);
  const brand = h("a", { class: "brand", href: "#top" },
    avatar,
    h("span", { class: "brand-text" },
      h("h1", { class: "brand-name" }, SITE.brand.name),
      h("small", null, SITE.brand.role)));
  const nav = h("nav", { class: "nav" },
    SITE.nav.map((link) => {
      const id = link.href.replace(/^#/, "");
      return document.getElementById(id) ? h("a", { href: link.href }, link.label) : null;
    }).filter(Boolean));
  header.replaceChildren(brand, nav);

  let footer = document.querySelector("footer");
  if (!footer) {
    footer = h("footer", { class: "wrap" });
    document.body.append(footer);
  }
  footer.replaceChildren(
    h("p", { class: "muted" }, `© ${new Date().getFullYear()} ${SITE.brand.name}`),
    h("p", { class: "muted" }, SITE.footer.note));
}

render();
