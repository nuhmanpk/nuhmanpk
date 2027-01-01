export function configure(saved, inputs, repos) {
  const cfg = { ...saved };
  for (const key of [
    "working",
    "learning",
    "listening",
    "delivery",
    "palette",
    "featured",
    "stars",
    "followers",
    "streak",
  ]) {
    const value = inputs[key]?.trim();
    if (!value || (key === "palette" && value === "keep")) continue;
    if ((key === "working" || key === "learning") && value.includes("|")) {
      const [first, ...rest] = value.split("|").map((s) => s.trim());
      cfg[key] = first;
      cfg[key + "Queue"] = rest;
    } else if (key === "featured") cfg.featured = value.split(",").map((v) => v.trim());
    else if (["stars", "followers", "streak"].includes(key)) cfg[key] = Number(value);
    else cfg[key] = value;
  }
  for (const key of ["working", "learning", "listening"]) {
    if (!cfg[key]?.trim() || [...cfg[key]].length > 42 || /[\u0000-\u001f]/.test(cfg[key]))
      throw new Error(key + " must be 1 to 42 characters on one line");
  }
  for (const key of ["workingQueue", "learningQueue"]) {
    const list = cfg[key] ?? [];
    if (
      !Array.isArray(list) ||
      list.length > 8 ||
      list.some((v) => typeof v !== "string" || !v.trim() || [...v].length > 42 || /[\u0000-\u001f]/.test(v))
    )
      throw new Error(key + " must have up to 8 additional tasks of 1 to 42 characters");
  }
  for (const key of ["stars", "followers", "streak"]) {
    if (!Number.isInteger(cfg[key]) || cfg[key] < 1 || cfg[key] > 9999999)
      throw new Error("Invalid goal: " + key);
  }
  if (!/^[ -~]{1,10}$/.test(cfg.delivery))
    throw new Error("Auto sign must be 1 to 10 printable ASCII characters");
  if (!["backwater", "sunset", "lavender"].includes(cfg.palette)) throw new Error("Invalid palette");
  if (!Array.isArray(cfg.featured) || cfg.featured.length !== 4) throw new Error("Choose four repositories");
  const featured = cfg.featured.map((name) => {
    const repo = repos.find((r) => r.name.toLowerCase() === name.toLowerCase());
    if (!repo || !/^[a-z0-9_.-]{1,40}$/i.test(name))
      throw new Error("Unknown or too long public repository: " + name);
    return repo;
  });
  if (new Set(featured).size !== 4) throw new Error("Choose four different repositories");
  cfg.featured = featured.map((r) => r.name);
  return { cfg, featured };
}
export function recolor(svg, palette) {
  const options = {
    backwater: {},
    sunset: {
      "#e7ece8": "#faeee4",
      "#dfeae6": "#fce9df",
      "#e2e9e4": "#f9e5d9",
      "#16302a": "#39282a",
      "#f2f5f1": "#fffaf4",
      "#e3a92b": "#ee8950",
      "#badfc9": "#f1cabc",
    },
    lavender: {
      "#e7ece8": "#efedf9",
      "#dfeae6": "#e8e7f8",
      "#e2e9e4": "#e8e6f6",
      "#16302a": "#272542",
      "#f2f5f1": "#fafaff",
      "#e3a92b": "#ae91ea",
      "#badfc9": "#b7dadf",
    },
  };
  return svg.replace(/#[a-f0-9]{6}\b/g, (code) => options[palette][code] ?? code);
}
