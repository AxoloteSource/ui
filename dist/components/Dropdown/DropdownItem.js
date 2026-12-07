import { jsx as t } from "react/jsx-runtime";
import { memo as m, useContext as i } from "react";
import { buttonSizeClasses as l } from "../Buttons/useButton.js";
import { DropdownContext as p } from "./DropdownContext.js";
const c = ({ children: e, onClick: r = () => {
}, disabled: o = !1, size: n }) => {
  const s = i(p);
  return /* @__PURE__ */ t("li", { children: /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      onClick: o ? void 0 : r,
      disabled: o,
      className: `flex gap-3 ${l[n ?? s]} ${o ? "cursor-not-allowed opacity-50" : ""}`,
      children: e
    }
  ) });
}, v = m(c);
export {
  v as default
};
