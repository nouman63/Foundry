import { validateListing } from "./validation.js";
import {
  cloud,
  user,
  login,
  logout,
  listCloud,
  createCloud,
  resolveCloud,
  canResolve,
} from "./cloud.js";
("use strict");
const $ = (s) => document.querySelector(s);
const samples = [
  {
    id: "sample1",
    type: "Found",
    title: "A notebook full of big ideas",
    category: "Books & stationery",
    location: "Library · ground floor",
    description:
      "A blue notebook was left near the reading desks. Please contact campus lost property and describe the contents to claim it.",
    icon: "📘",
  },
  {
    id: "sample2",
    type: "Lost",
    title: "Black wireless headphones",
    category: "Electronics",
    location: "Cafeteria",
    description:
      "Last seen at the cafeteria tables. If found, please hand them to campus lost property.",
    icon: "🎧",
  },
  {
    id: "sample3",
    type: "Found",
    title: "Keys looking for their owner",
    category: "Personal items",
    location: "Computing block",
    description:
      "A small set of keys found outside the computing block. Handed to campus lost property.",
    icon: "🔑",
  },
].map((x) => ({ ...x, demo: true, date: "Sample listing", resolved: false }));
let saved;
try {
  saved = JSON.parse(localStorage.getItem("foundry-items") || "[]");
  if (!Array.isArray(saved)) saved = [];
} catch {
  saved = [];
}
let items = cloud ? [] : [...saved, ...samples],
  filter = "All";
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function persist() {
  localStorage.setItem(
    "foundry-items",
    JSON.stringify(items.filter((i) => !i.demo)),
  );
}
function render() {
  const q = $("#search").value.toLowerCase(),
    cat = $("#category").value;
  const visible = items.filter(
    (i) =>
      !i.resolved &&
      (filter === "All" || i.type === filter) &&
      (cat === "All categories" || i.category === cat) &&
      `${i.title} ${i.location} ${i.description}`.toLowerCase().includes(q),
  );
  $("#list").replaceChildren();
  $("#count").textContent = `${visible.length} open items`;
  $("#empty").hidden = visible.length > 0;
  for (const i of visible) {
    const card = el("button", "card");
    card.type = "button";
    if (i.photo) {
      const img = el("img");
      img.src = i.photo;
      img.alt = i.title;
      card.append(img);
    } else card.append(el("div", "placeholder", i.icon));
    const b = el("div", "card-body");
    b.append(el("span", `badge ${i.type.toLowerCase()}`, i.type));
    if (i.demo) b.append(el("span", "demo", "SAMPLE"));
    b.append(
      el("h3", "", i.title),
      el("div", "meta", `${i.location} · ${i.date}`),
      el("p", "", i.description.slice(0, 100)),
    );
    card.append(b);
    card.onclick = () => details(i);
    $("#list").append(card);
  }
}
async function details(i) {
  const box = $("#detail");
  box.replaceChildren();
  if (i.photo) {
    const img = el("img");
    img.src = i.photo;
    img.alt = i.title;
    box.append(img);
  }
  box.append(
    el("h2", "", i.title),
    el("p", "", `${i.type} · ${i.category} · ${i.location}`),
    el("p", "", i.description),
  );
  if (!i.demo && (!cloud || (await canResolve(i)))) {
    const resolve = el("button", "", "Mark resolved");
    resolve.onclick = async () => {
      i.resolved = true;
      try {
        if (cloud) await resolveCloud(i.id);
        else persist();
        $("#detailDialog").close();
        render();
      } catch {
        i.resolved = false;
        resolve.textContent = "Could not save. Try again.";
      }
    };
    box.append(resolve);
  } else if (i.demo) box.append(el("p", "", "This is a sample listing."));
  $("#detailDialog").showModal();
}
$("#open").onclick = async () => {
  if (cloud && !(await user())) {
    await login();
    return;
  }
  $("#formDialog").showModal();
};
$("#close").onclick = () => $("#formDialog").close();
$("#detailClose").onclick = () => $("#detailDialog").close();
$("#search").oninput = render;
$("#category").onchange = render;
document.querySelectorAll("[data-filter]").forEach(
  (b) =>
    (b.onclick = () => {
      filter = b.dataset.filter;
      document
        .querySelectorAll("[data-filter]")
        .forEach((x) => x.classList.toggle("active", x === b));
      render();
    }),
);
$("#postForm").onsubmit = async (e) => {
  e.preventDefault();
  $("#error").textContent = "";
  const f = new FormData(e.target),
    file = f.get("photo");
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
    file.size > 2 * 1024 * 1024
  ) {
    $("#error").textContent = "Choose a JPG, PNG, or WebP image under 2 MB.";
    return;
  }
  try {
    const photo = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
    const item = {
      id: crypto.randomUUID(),
      type: f.get("type"),
      title: f.get("title").trim(),
      category: f.get("category"),
      location: f.get("location").trim(),
      description: f.get("description").trim(),
      photo,
      date: new Date().toLocaleDateString(),
      resolved: false,
    };
    validateListing(item);
    if (cloud) {
      await createCloud(item, file);
      items = await listCloud();
    } else {
      items.unshift(item);
      try {
        persist();
      } catch (err) {
        items.shift();
        throw Error("Browser storage is full. Try a smaller photo.", {
          cause: err,
        });
      }
    }
    e.target.reset();
    $("#formDialog").close();
    filter = "All";
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.classList.toggle("active", b.dataset.filter === "All"));
    $("#search").value = "";
    $("#category").value = "All categories";
    render();
  } catch (err) {
    $("#error").textContent = err.message || "Could not save the listing.";
  }
};
render();

if (cloud) {
  const authButton = el("button", "quiet");
  const current = await user();
  authButton.textContent = current ? "Sign out" : "Sign in with Google";
  authButton.onclick = async () => {
    try {
      if (current) {
        await logout();
        location.reload();
      } else await login();
    } catch (e) {
      document.querySelector("#status").textContent = e.message;
    }
  };
  document.querySelector("header").append(authButton);
  document.querySelector("footer span").textContent = "Campus community board";
  if (current) {
    try {
      items = await listCloud();
      render();
    } catch (e) {
      document.querySelector("#status").textContent = e.message;
    }
  } else
    document.querySelector("#status").textContent =
      "Sign in with Google to view and post campus items.";
}
