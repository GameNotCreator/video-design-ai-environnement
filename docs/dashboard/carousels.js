/* Local drafts only. The published register in carousel-data.js is authoritative. */
"use strict";

window.pageCarousels = function pageCarousels() {
  const items = window.WLI_CAROUSELS;
  if (!items?.length) return head("Carrousels", items ? "Aucun carrousel pour le moment." : "Le registre des carrousels est indisponible. Recharge la page.");
  const status = { pending: "À examiner", accepted: "Approuvé", rejected: "Refusé", automatic: "Diffusion automatique" };
  const automatic = item => item.status === "pending" && item.distribution === "automatic" &&
    ["Welockin2", "Welockin3", "Welockin4"].includes(item.brand);
  const reviewable = item => item.status === "pending" && !automatic(item);
  const ref = item => item.id + " v" + item.version;
  const storageKey = item => "welockin.carrousels." + ref(item);
  const local = new Map(), slides = new Map(), cards = new Map();
  const notice = h("p", { class: "car-note small", role: "status", hidden: true },
    "Le stockage local est indisponible. Copie tes choix avant de quitter la page.");
  const level = item => automatic(item) ? "automatic" : local.get(item) || item.status;
  for (const item of items) {
    try {
      const draft = localStorage.getItem(storageKey(item));
      if (draft && !reviewable(item)) localStorage.removeItem(storageKey(item));
      else if (draft === "accepted" || draft === "rejected") local.set(item, draft);
    } catch { notice.hidden = false; }
  }

  const list = h("div", { class: "car-grid" });
  const tally = h("span", { class: "car-count soft small num", role: "status" });
  const empty = h("p", { class: "card", hidden: true }, "Aucun carrousel ne correspond à ces filtres.");
  let account = "", filter = "";
  const filters = h("div", { class: "filters car-filters" },
    select("Compte", account, [["", "Tous les comptes"], ...[...new Set(items.map(c => c.brand))].sort().map(b => [b, b])],
      value => { account = value; refresh(); }),
    select("Statut", filter, [["", "Tous les statuts"], ["pending", status.pending], ["automatic", status.automatic], ["local", "Choix locaux"],
      ["accepted", "Approuvés"], ["rejected", "Refusés"]], value => { filter = value; refresh(); }), tally);

  const viewer = h("dialog", { class: "car-viewer", "aria-label": "Carrousel agrandi",
    onclick: event => { if (event.target === viewer) viewer.close(); },
    onkeydown: event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        viewer.querySelector(event.key === "ArrowLeft" ? ".car-prev" : ".car-next").click();
      }
    } });
  const send = h("a", { class: "btn car-issue", target: "_blank", rel: "noopener noreferrer" }, "Préparer sur GitHub ↗");
  const total = h("strong", { role: "status" });
  const preview = h("textarea", { rows: 4, readonly: true, spellcheck: "false", "aria-label": "Décisions à envoyer" });
  const report = h("span", { class: "small", role: "status" });
  const details = h("details", {}, h("summary", {}, total), preview);
  const copy = h("button", { class: "btn", onclick: async () => {
    try {
      await navigator.clipboard.writeText(preview.value);
      report.textContent = "Copié. Colle le texte dans le chat.";
    } catch {
      details.open = true; preview.focus(); preview.select();
      report.textContent = "Copie le texte sélectionné, puis colle-le dans le chat.";
    }
  } }, "Copier pour le chat");
  const tray = h("section", { class: "card car-tray", "aria-label": "Transmettre les choix", hidden: true },
    h("div", { class: "car-summary" }, details,
      h("div", { class: "car-links" }, copy, send)),
    h("div", { class: "small soft" }, "Tous tes choix locaux sont inclus, même ceux masqués par les filtres. Envoie le texte dans le chat ou confirme le ticket public sur GitHub avec « Create ». ", report));

  function refresh() {
    let count = 0;
    for (const [item, card] of cards) {
      const match = !filter || (filter === "local" ? local.has(item) : level(item) === filter);
      card.hidden = Boolean((account && account !== item.brand) || !match);
      if (!card.hidden) count++;
    }
    tally.textContent = plural(count, "carrousel") + " sur " + items.length;
    empty.hidden = count !== 0;
    const decisions = items.filter(c => reviewable(c) && local.has(c));
    tray.hidden = !decisions.length;
    report.textContent = "";
    total.textContent = plural(decisions.length, "choix local", "choix locaux");
    preview.value = decisions.map(c => ref(c) + " " + local.get(c)).join("\n");
    const issue = new URL("https://github.com/GameNotCreator/video-design-ai-environnement/issues/new");
    issue.searchParams.set("title", "WeLockIn · Validation carrousels");
    issue.searchParams.set("body", preview.value);
    if (decisions.length) send.href = issue.href;
    else send.removeAttribute("href");
  }

  function decisions(item) {
    if (automatic(item)) {
      const badge = h("span", { class: "car-badge" }, tag("", "", status.automatic));
      const box = h("div", { class: "car-actions small soft" }, "Instagram et TikTok · ", h("a", { href: "#calendrier" }, "Consulter le calendrier"));
      return { box, badge, updateChoice() {} };
    }
    const box = h("div", { class: "car-actions", role: "group", "aria-label": "Décision pour " + ref(item) });
    const badge = h("span", { class: "car-badge", "aria-live": "polite" });
    const action = (label, value) => h("button", { class: "btn car-" + value, onclick: () => {
      if (item.status !== "pending") return;
      if (value === "undo") local.delete(item);
      else local.set(item, value);
      try {
        if (local.has(item)) localStorage.setItem(storageKey(item), value);
        else localStorage.removeItem(storageKey(item));
      } catch { notice.hidden = false; }
      cards.get(item).updateChoice();
      if (viewer.open) viewer.updateChoice();
      refresh();
    } }, label);
    const yes = action("Approuver", "accepted"), no = action("Refuser", "rejected"), undo = action("Annuler", "undo");
    if (item.status === "pending") box.append(yes, no, undo);
    else box.append(h("span", { class: "small soft" }, "Décision enregistrée"));
    const updateChoice = () => {
      const s = level(item);
      badge.replaceChildren(tag(s === "pending" ? "warn" : s === "accepted" ? "good" : "bad", "",
        status[s] + (local.has(item) ? " · local" : "")));
      yes.setAttribute("aria-pressed", String(s === "accepted"));
      no.setAttribute("aria-pressed", String(s === "rejected"));
      undo.disabled = !local.has(item);
    };
    updateChoice();
    return { box, badge, updateChoice };
  }

  function photo(item, large) {
    const count = item.images.length;
    const counter = h("span", { class: "small num", "aria-live": "polite" });
    const image = h("img", { loading: large ? "eager" : "lazy", decoding: "async", width: 1080, height: 1350, draggable: "false" });
    const error = h("a", { class: "car-error small", target: "_blank", rel: "noopener", hidden: true }, "Image indisponible · Ouvrir sur GitHub ↗");
    image.addEventListener("error", () => { error.hidden = false; });
    image.addEventListener("load", () => { error.hidden = true; });
    const frame = large ? h("div", { class: "car-photo" }, image) :
      h("button", { class: "car-photo", "aria-label": "Agrandir " + ref(item), onclick: () => enlarge(item) }, image,
        h("span", { class: "car-expand", "aria-hidden": "true" }, "⤢"));
    const dots = item.images.map((_, i) => h("button", { "aria-label": "Voir l’image " + (i + 1), onclick: () => move(i) }));
    const current = () => slides.get(item) || 0;
    const draw = () => {
      const i = current(), path = item.images[i];
      counter.textContent = (i + 1) + " / " + count;
      error.hidden = true;
      error.href = D.blob + path;
      image.alt = item.title + " · " + (["Couverture", "Guide", "WeLockIn"][i] || "Image " + (i + 1));
      image.src = D.raw + path;
      dots.forEach((dot, n) => dot.setAttribute("aria-pressed", String(n === i)));
    };
    function move(i) {
      slides.set(item, (i + count) % count);
      draw();
      if (large) cards.get(item).syncPhoto();
    }
    let start;
    frame.addEventListener("touchstart", e => { start = e.touches[0]; }, { passive: true });
    frame.addEventListener("touchend", e => {
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - start.clientX, dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.4)) move(current() + (dx < 0 ? 1 : -1));
      start = null;
    }, { passive: true });
    draw();
    const controls = h("div", { class: "car-controls" },
      h("button", { class: "car-prev", "aria-label": "Image précédente", onclick: () => move(current() - 1) }, "‹"),
      h("div", { class: "car-dots" }, dots), counter,
      h("button", { class: "car-next", "aria-label": "Image suivante", onclick: () => move(current() + 1) }, "›"));
    return { media: h("div", { class: "car-media" }, frame, error, controls), draw };
  }

  const heading = (c, badge) => h("div", { class: "car-meta" }, brand(c.brand), h("span", { class: "small soft" }, ref(c)), badge);
  const caption = c => h("p", { class: "car-caption", lang: "en-GB" }, c.caption);

  function enlarge(item) {
    const { box, badge, updateChoice } = decisions(item);
    const { media } = photo(item, true);
    viewer.updateChoice = updateChoice;
    viewer.replaceChildren(h("div", { class: "car-inner" },
      h("div", { class: "car-dialog-head" }, heading(item, badge),
        h("button", { class: "btn", autofocus: true, onclick: () => viewer.close() }, "Fermer")),
      media, h("div", { class: "car-info" }, h("p", { class: "small soft" }, item.topic + " · " + day(item.date)),
        h("h2", { lang: "en-GB" }, item.title), caption(item), box)));
    viewer.showModal(); viewer.scrollTop = 0;
  }

  for (const c of items) {
    const { media, draw } = photo(c, false);
    const { box, badge, updateChoice } = decisions(c);
    const card = h("article", { class: "card car-item", "aria-label": ref(c) }, heading(c, badge), media,
      h("p", { class: "car-topic small soft" }, c.topic + " · " + dm(c.date)),
      h("h2", { lang: "en-GB" }, c.title),
      h("details", { class: "car-details" }, h("summary", {}, "Légende"), caption(c)), box);
    card.updateChoice = updateChoice;
    card.syncPhoto = draw;
    cards.set(c, card);
    list.append(card);
  }
  refresh();
  return [head("Carrousels", "Un diaporama par jour et par marque à 18 h, heure de Zurich. Sur Welockin, TikTok et Facebook sont automatiques. Seul Instagram officiel demande ta validation par version. Un refus exclut la version de tous les réseaux. Les comptes secondaires restent automatiques. Consulte le calendrier pour vérifier les programmations."),
    h("section", { class: "car-page" }, notice, filters, list, empty, tray, viewer)];
};
