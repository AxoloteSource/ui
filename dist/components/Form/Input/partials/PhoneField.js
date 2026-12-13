import { jsxs as T, jsx as d } from "react/jsx-runtime";
import { useState as w, useMemo as B } from "react";
import M from "react-select";
import { selectClassNames as O } from "../../Select/selectClassNames.js";
import { getCountryByIso2 as i, COUNTRIES as y, countryFlag as A, getCountryByDialCode as V } from "./countries.js";
const v = "mx", $ = 15, u = (n) => n.replace(/\D/g, ""), m = (n) => n.length ? Math.max(...n) : $, R = ({ field: n, form: a, nameCode: g, country: N = v, disabled: h = !1 }) => {
  const p = i(N) ?? i(v) ?? y[0], [f, x] = w(p.iso2), C = B(
    () => y.map((e) => ({
      value: e.iso2,
      label: `${A(e.iso2)} +${e.dialCode} ${e.name}`
    })),
    []
  ), c = u(String(a.values[g] ?? "")), l = i(f), D = V(c), o = l && (!c || l.dialCode === c) ? l : D ?? l ?? p, F = C.find((e) => e.value === o.iso2) ?? null, r = m(o.lengths), b = (e) => {
    if (!e.startsWith(o.dialCode)) return e;
    const t = e.slice(o.dialCode.length);
    return t && o.lengths.includes(t.length) ? t : e;
  }, k = async (e) => {
    if (!e || typeof e.value != "string") return;
    const t = i(e.value);
    if (!t) return;
    const s = u(String(a.values[n.name] ?? ""));
    await a.setFieldValue(g, t.dialCode), s.length > m(t.lengths) && await a.setFieldValue(n.name, s.slice(0, m(t.lengths))), x(t.iso2);
  }, S = (e) => {
    let t = u(e.target.value);
    t.length > r && (t = b(t)), a.setFieldValue(n.name, t.slice(0, r));
  }, I = (e) => {
    const t = u(e.clipboardData.getData("text"));
    if (!t) return;
    const s = b(t);
    s !== t && (e.preventDefault(), a.setFieldValue(n.name, s.slice(0, r)));
  }, L = () => {
    a.setFieldTouched(n.name, !0);
  }, P = O;
  return /* @__PURE__ */ T("div", { className: "flex w-full gap-2", children: [
    /* @__PURE__ */ d("div", { className: "w-44 shrink-0", children: /* @__PURE__ */ d(
      M,
      {
        inputId: `${n.name}-country`,
        options: C,
        value: F,
        onChange: k,
        isDisabled: h,
        isClearable: !1,
        isSearchable: !0,
        placeholder: "+52",
        noOptionsMessage: () => "Sin opciones",
        "aria-label": "Código de país",
        menuPortalTarget: typeof document > "u" ? void 0 : document.body,
        styles: {
          menuPortal: (e) => ({ ...e, zIndex: 9999 })
        },
        classNames: P
      }
    ) }),
    /* @__PURE__ */ d(
      "input",
      {
        type: "tel",
        id: n.name,
        name: n.name,
        value: n.value ?? "",
        onChange: S,
        onPaste: I,
        onBlur: L,
        maxLength: r,
        disabled: h,
        placeholder: "5512345678",
        autoComplete: "tel-national",
        className: "form-input w-full font-nunito disabled:pointer-events-none disabled:bg-[#eee] dark:border-gray-800 dark:bg-[#121e32] dark:disabled:bg-[#1b2e4b]"
      }
    )
  ] });
};
export {
  R as PhoneField
};
