import { useClass as w } from "../../hooks/useClass.js";
import { useState as o, useEffect as y, useImperativeHandle as R } from "react";
import { usePopper as g } from "react-popper";
import { buttonClasses as z, buttonSizeClasses as x } from "../Buttons/useButton.js";
const D = {
  ...z,
  points: "points-class",
  "points-alt": "points-alt-class"
}, k = (i) => {
  const { variant: c, color: l, size: a, forwardedRef: m } = i, { customClass: f } = w(D, c, l), p = x[a], [u, s] = o(!1), [e, d] = o(null), [t, E] = o(null), { styles: b, attributes: v } = g(e, t, {
    placement: "bottom-end",
    strategy: "fixed",
    modifiers: [
      {
        name: "offset",
        options: {
          offset: [0, 0]
        }
      }
    ]
  });
  return y(() => {
    const n = (C) => {
      const r = C.target;
      e?.contains(r) || t?.contains(r) || s(!1);
    };
    return document.addEventListener("mousedown", n), () => {
      document.removeEventListener("mousedown", n);
    };
  }, [e, t]), R(m, () => ({
    close() {
      s(!1);
    }
  })), {
    referenceRef: { current: e },
    setVisibility: s,
    visibility: u,
    popperRef: { current: t },
    setReferenceElement: d,
    setPopperElement: E,
    styles: b,
    attributes: v,
    customClass: f,
    sizeClass: p
  };
};
export {
  D as classes,
  k as useDropdown
};
