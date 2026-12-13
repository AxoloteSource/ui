const e = {
  control: (t) => `form-input p-0! border-[var(--border)]! bg-[var(--input-background)]! shadow-[var(--input-shadow)] ${t.isFocused ? " border-[var(--primary)]! shadow-none!" : ""}`,
  menu: () => "mt-1! p-1! bg-[var(--input-background)]! rounded-lg! shadow-lg! z-[9999]!",
  option: (t) => `cursor-pointer! select-none! rounded-md! p-2! ${t.isSelected ? "bg-blue-500! text-white!" : t.isFocused ? "bg-[var(--background)]! text-[var(--text)]!" : "text-black! dark:text-gray-200!"}`,
  singleValue: () => "text-[var(--text)]!",
  placeholder: () => "text-gray-400! dark:text-white-dark",
  dropdownIndicator: () => "text-gray-400! dark:text-white-dark",
  indicatorSeparator: () => "hidden!",
  menuList: () => "p-2!",
  input: () => "text-black! dark:text-white-dark!",
  loadingIndicator: () => "text-blue-500! dark:text-blue-400!",
  loadingMessage: () => "text-gray-600! dark:text-gray-300! p-2!"
};
export {
  e as selectClassNames
};
