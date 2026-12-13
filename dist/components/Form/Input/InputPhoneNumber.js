import { jsxs as d, jsx as n } from "react/jsx-runtime";
import f from "clsx";
import { Field as p } from "formik";
import { getCountryByDialCode as v, getCountryByIso2 as b } from "./partials/countries.js";
import { PhoneField as C } from "./partials/PhoneField.js";
const N = "El número no tiene una longitud válida para el país seleccionado", L = (m) => {
  const {
    label: s,
    name: r,
    formik: e,
    disabled: c = !1,
    nameCode: o,
    country: i = "mx",
    invalidLengthMessage: u = N
  } = m, h = f({
    "has-error": e.submitCount && (e.errors[r] || e.errors[o])
  }), g = v(String(e.values[o] ?? "")) ?? b(i);
  return /* @__PURE__ */ d("div", { className: h, children: [
    s && /* @__PURE__ */ n("label", { htmlFor: r, children: s }),
    /* @__PURE__ */ n(p, { name: r, validate: (t) => {
      const l = String(t ?? "").replace(/\D/g, "");
      if (!l) return;
      const a = g?.lengths ?? [];
      if (!(!a.length || a.includes(l.length)))
        return u;
    }, children: (t) => /* @__PURE__ */ n(C, { ...t, nameCode: o, country: i, disabled: c }) }),
    e.submitCount && (e.errors[r] || e.errors[o]) ? /* @__PURE__ */ d("div", { className: "text-danger mt-1", children: [
      e.errors[r],
      " ",
      e.errors[o]
    ] }) : ""
  ] });
};
export {
  L as default
};
