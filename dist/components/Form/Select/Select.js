import { jsx as e } from "react/jsx-runtime";
import { WrapInput as S } from "../WrapInput.js";
import { Field as N } from "formik";
import w, { components as L } from "react-select";
import { selectClassNames as M } from "./selectClassNames.js";
import { useInputSelect as v } from "./useInputSelect.js";
const x = (t) => /* @__PURE__ */ e(L.DropdownIndicator, { ...t, children: /* @__PURE__ */ e("div", { className: "h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent dark:border-blue-400" }) }), y = () => null, F = (t) => {
  const {
    label: p = "",
    name: n,
    formik: r,
    disabled: c = !1,
    options: a = [],
    isMulti: i = !1,
    onChange: u,
    onInputChange: m,
    className: g = "",
    isSearchable: f = !0,
    filterOption: o = null,
    isClearable: b = !0,
    isLoading: l = !0,
    OptionComponent: s,
    SingleValueComponent: d,
    noOptionsMessage: h = "Sin opciones"
  } = t, { selectedValue: I, handleOnChange: C } = v({
    name: n,
    formik: r,
    options: a,
    isMulti: i,
    onChange: u
  });
  return /* @__PURE__ */ e(S, { name: n, formik: r, label: p, className: g, children: /* @__PURE__ */ e(N, { disabled: c, name: n, id: n, children: () => /* @__PURE__ */ e(
    w,
    {
      value: I,
      options: a,
      isSearchable: f,
      onChange: C,
      onInputChange: m,
      isMulti: i,
      isClearable: b,
      isLoading: l,
      loadingMessage: () => "Cargando...",
      noOptionsMessage: () => h,
      components: {
        ...l ? { DropdownIndicator: x, LoadingIndicator: y } : {},
        ...s ? { Option: s } : {},
        ...d ? { SingleValue: d } : {}
      },
      filterOption: o !== null ? typeof o == "function" ? o : () => o : void 0,
      menuPortalTarget: document.body,
      styles: {
        menuPortal: (O) => ({ ...O, zIndex: 9999 })
      },
      classNames: M
    }
  ) }) });
};
export {
  F as default
};
