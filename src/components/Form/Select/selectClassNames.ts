import type { ClassNamesConfig, GroupBase } from 'react-select'
import type { IOptions } from './interfaces/IOptions'

export const selectClassNames: ClassNamesConfig<IOptions, boolean, GroupBase<IOptions>> = {
  control: (state) =>
    `form-input p-0! border-[var(--border)]! bg-[var(--input-background)]! shadow-[var(--input-shadow)] ${state.isFocused ? ' border-[var(--primary)]! shadow-none!' : ''}`,
  menu: () => 'mt-1! p-1! bg-[var(--input-background)]! rounded-lg! shadow-lg! z-[9999]!',
  option: (state) =>
    `cursor-pointer! select-none! rounded-md! p-2! ${
      state.isSelected
        ? 'bg-blue-500! text-white!'
        : state.isFocused
          ? 'bg-[var(--background)]! text-[var(--text)]!'
          : 'text-black! dark:text-gray-200!'
    }`,
  singleValue: () => 'text-[var(--text)]!',
  placeholder: () => 'text-gray-400! dark:text-white-dark',
  dropdownIndicator: () => 'text-gray-400! dark:text-white-dark',
  indicatorSeparator: () => 'hidden!',
  menuList: () => 'p-2!',
  input: () => 'text-black! dark:text-white-dark!',
  loadingIndicator: () => 'text-blue-500! dark:text-blue-400!',
  loadingMessage: () => 'text-gray-600! dark:text-gray-300! p-2!'
}
