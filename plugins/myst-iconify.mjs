// Iconify Plugin for MyST
// Bundled version - see https://github.com/choldgraf/myst-iconify
// Generated: 2026-09-18T21:59:26.920Z


// src/index.mjs
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "fs";
import { join } from "path";
var ICONIFY_API = "https://api.iconify.design";
var DEFAULT_PREFIX = "mdi";
var CACHE_DIR = "_build/cache/iconify";
var BUTTON_CLASSES = [
  "inline-flex items-center align-middle leading-none p-1 rounded no-underline",
  "text-stone-700 dark:text-white",
  "hover:bg-neutral-100 dark:hover:bg-slate-700 transition-colors"
].join(" ");
function normalize(raw) {
  const s = raw.trim();
  return s.includes(":") ? s : `${DEFAULT_PREFIX}:${s}`;
}
async function fetchIcon(key) {
  const [prefix, name] = key.split(":");
  const cachePath = join(CACHE_DIR, prefix, `${name}.svg`);
  if (existsSync(cachePath))
    return readFileSync(cachePath, "utf8");
  try {
    const res = await fetch(`${ICONIFY_API}/${prefix}/${name}.svg`);
    if (!res.ok)
      return null;
    const svg = await res.text();
    mkdirSync(join(CACHE_DIR, prefix), { recursive: true });
    writeFileSync(cachePath, svg);
    return svg;
  } catch {
    return null;
  }
}
var plugin = {
  name: "Iconify Icons",
  roles: [
    {
      name: "icon",
      doc: "Inline icon from Iconify. Usage: {icon}`mdi:home` or {icon color=red}`home`",
      body: { type: String, required: true },
      options: {
        color: { type: String, doc: "CSS color for the icon (e.g. red, #ff0000)." }
      },
      run(data) {
        return [{ type: "iconifyPlaceholder", key: normalize(data.body), color: data.options?.color }];
      }
    }
  ],
  transforms: [
    {
      name: "iconify-resolve",
      stage: "document",
      plugin: (_, utils) => async (tree) => {
        const placeholders = utils.selectAll("iconifyPlaceholder", tree);
        if (!placeholders.length)
          return;
        const keys = [...new Set(placeholders.map((n) => n.key))];
        const svgs = {};
        await Promise.all(keys.map(async (k) => {
          svgs[k] = await fetchIcon(k);
        }));
        for (const node of placeholders) {
          const { key, color } = node;
          const svg = svgs[key];
          Object.keys(node).forEach((k) => delete node[k]);
          if (!svg) {
            console.warn(`\u26A0\uFE0F  iconify: could not fetch icon "${key}" - check the name at https://icon-sets.iconify.design`);
            Object.assign(node, { type: "text", value: `[${key}]` });
            continue;
          }
          const finalSvg = color ? svg.replace(/currentColor/g, color) : svg;
          Object.assign(node, buildIconNode(key, finalSvg));
        }
        for (const link of utils.selectAll("link", tree)) {
          const icons = (link.children || []).flatMap(collectIcons);
          if (!icons.length)
            continue;
          for (const icon of icons) {
            icon.style = { ...icon.style, verticalAlign: "middle" };
          }
          const meaningful = (link.children || []).filter(
            (c) => !(c.type === "text" && !c.value?.trim())
          );
          if (meaningful[0] === icons[0]) {
            link.class = [link.class, BUTTON_CLASSES].filter(Boolean).join(" ");
            if (meaningful.length === 1 && icons.length === 1) {
              icons[0].style = { ...icons[0].style, width: "1.25em", height: "1.25em" };
            }
          }
        }
      }
    }
  ]
};
function collectIcons(node) {
  if (!node)
    return [];
  if (node.type === "span" && node.class === "iconify-icon")
    return [node];
  return (node.children || []).flatMap(collectIcons);
}
function buildIconNode(key, finalSvg) {
  const dataUri = `data:image/svg+xml;base64,${Buffer.from(finalSvg).toString("base64")}`;
  const isMono = finalSvg.includes("currentColor");
  const url = `url("${dataUri}")`;
  const style = {
    display: "inline-block",
    verticalAlign: "-0.125em",
    width: "1em",
    height: "1em"
  };
  if (isMono) {
    Object.assign(style, {
      backgroundColor: "currentColor",
      maskImage: url,
      maskSize: "contain",
      maskRepeat: "no-repeat",
      maskPosition: "center",
      WebkitMaskImage: url,
      WebkitMaskSize: "contain",
      WebkitMaskRepeat: "no-repeat",
      WebkitMaskPosition: "center"
    });
  } else {
    Object.assign(style, {
      backgroundImage: url,
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center"
    });
  }
  return {
    type: "span",
    class: "iconify-icon",
    style,
    children: [{ type: "image", url: dataUri, alt: key, width: "0", height: "0", class: "not-prose" }]
  };
}
var src_default = plugin;
export {
  src_default as default
};
