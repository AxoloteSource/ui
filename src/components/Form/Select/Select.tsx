import { ISelect } from './interfaces/ISelect'
import { IOptions } from './interfaces/IOptions'
import { WrapInput } from '../WrapInput'
import { Field } from 'formik'
import Select, { components, type DropdownIndicatorProps, type GroupBase } from 'react-select'
import { selectClassNames } from './selectClassNames'
import { useInputSelect } from './useInputSelect'

const LoadingDropdownIndicator = (props: DropdownIndicatorProps<IOptions, boolean, GroupBase<IOptions>>) => {
  return (
    <components.DropdownIndicator {...props}>
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-500 border-t-transparent dark:border-blue-400" />
    </components.DropdownIndicator>
  )
}

const NoLoadingIndicator = () => null

const InputSelect = <T extends object>(props: ISelect<T>) => {
  const {
    label = '',
    name,
    formik,
    disabled = false,
    options = [],
    isMulti = false,
    onChange,
    onInputChange,
    className = '',
    isSearchable = true,
    filterOption = null,
    isClearable = true,
    isLoading = true,
    OptionComponent,
    SingleValueComponent,
    noOptionsMessage = 'Sin opciones'
  } = props

  const { selectedValue, handleOnChange } = useInputSelect({
    name,
    formik,
    options,
    isMulti,
    onChange
  })

  return (
    <WrapInput name={name} formik={formik} label={label} className={className}>
      <Field disabled={disabled} name={name} id={name}>
        {() => (
          <Select
            value={selectedValue}
            options={options}
            isSearchable={isSearchable}
            onChange={handleOnChange}
            onInputChange={onInputChange}
            isMulti={isMulti}
            isClearable={isClearable}
            isLoading={isLoading}
            loadingMessage={() => 'Cargando...'}
            noOptionsMessage={() => noOptionsMessage}
            components={{
              ...(isLoading ? { DropdownIndicator: LoadingDropdownIndicator, LoadingIndicator: NoLoadingIndicator } : {}),
              ...(OptionComponent ? { Option: OptionComponent } : {}),
              ...(SingleValueComponent ? { SingleValue: SingleValueComponent } : {})
            }}
            filterOption={filterOption !== null ? (typeof filterOption === 'function' ? filterOption : () => filterOption as boolean) : undefined}
            menuPortalTarget={document.body}
            styles={{
              menuPortal: (base) => ({ ...base, zIndex: 9999 })
            }}
            classNames={selectClassNames}
          />
        )}
      </Field>
    </WrapInput>
  )
}

export default InputSelect
