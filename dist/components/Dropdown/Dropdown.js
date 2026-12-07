import { jsxs as t, jsx as e, Fragment as x } from "react/jsx-runtime";
import { forwardRef as k } from "react";
import { SizeEnum as g } from "../../enums/SizeEnum.js";
import { DropdownContext as y } from "./DropdownContext.js";
import { DropdownVariantEnum as C } from "./DropdownVariantEnum.js";
import { useDropdown as D } from "./useDropdown.js";
const N = (n, l) => {
  const { variant: s = C.Outline, color: d = "primary", size: o = g.MD, itemSize: a, children: m, className: p = void 0, title: c } = n, { setReferenceElement: f, setVisibility: i, visibility: r, setPopperElement: u, styles: w, attributes: v, customClass: h, sizeClass: b } = D({
    variant: s,
    color: d,
    size: o,
    forwardedRef: l
  });
  return /* @__PURE__ */ t("div", { className: "dropdown relative inline-flex align-middle", children: [
    /* @__PURE__ */ e(
      "button",
      {
        ref: f,
        type: "button",
        className: [h, b, p].filter(Boolean).join(" "),
        onClick: () => i(!r),
        children: /* @__PURE__ */ t(x, { children: [
          c,
          /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e("svg", { className: "inline-block h-4 w-4 ltr:ml-1 rtl:mr-1", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ e("path", { d: "M19 9L12 15L5 9", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ e("div", { ref: u, style: w.popper, ...v.popper, className: "z-[999]", onClick: () => i(!r), children: r && /* @__PURE__ */ e("ul", { className: "!min-w-[170px] overflow-hidden rounded-md border border-[var(--border)] bg-[var(--popover)] p-1 shadow-md", children: /* @__PURE__ */ e(y.Provider, { value: a ?? o, children: m }) }) })
  ] });
}, P = k(N);
export {
  P as default
};
