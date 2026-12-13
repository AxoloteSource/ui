import { ChangeEvent, ClipboardEvent, useMemo, useState } from 'react'
import Select, { type ClassNamesConfig, type GroupBase, type SingleValue } from 'react-select'
import { IOptions } from '../../Select/interfaces/IOptions'
import { selectClassNames } from '../../Select/selectClassNames'
import { PhoneFieldProps } from '../interfaces/PhoneFieldProps'
import { COUNTRIES, countryFlag, getCountryByDialCode, getCountryByIso2 } from './countries'

const DEFAULT_COUNTRY = 'mx'
const FALLBACK_MAX_LENGTH = 15

const sanitizeNumber = (value: string) => value.replace(/\D/g, '')

const getMaxLength = (lengths: number[]) => (lengths.length ? Math.max(...lengths) : FALLBACK_MAX_LENGTH)

export const PhoneField = ({ field, form, nameCode, country = DEFAULT_COUNTRY, disabled = false }: PhoneFieldProps) => {
  const initialCountry = getCountryByIso2(country) ?? getCountryByIso2(DEFAULT_COUNTRY) ?? COUNTRIES[0]

  const [pickedIso2, setPickedIso2] = useState<string>(initialCountry.iso2)

  const countryOptions = useMemo<IOptions[]>(
    () =>
      COUNTRIES.map((item) => ({
        value: item.iso2,
        label: `${countryFlag(item.iso2)} +${item.dialCode} ${item.name}`
      })),
    []
  )

  const formDialCode = sanitizeNumber(String(form.values[nameCode] ?? ''))
  const pickedCountry = getCountryByIso2(pickedIso2)
  const matchingCountry = getCountryByDialCode(formDialCode)

  const selectedCountry =
    pickedCountry && (!formDialCode || pickedCountry.dialCode === formDialCode)
      ? pickedCountry
      : (matchingCountry ?? pickedCountry ?? initialCountry)

  const selectedOption = countryOptions.find((option) => option.value === selectedCountry.iso2) ?? null

  const maxLength = getMaxLength(selectedCountry.lengths)

  /**
   * Removes the selected country dial code from a value that already includes it
   * (e.g. `+52 55 1234 5678` or `525512345678`), only when the remaining digits
   * match one of the country national lengths.
   */
  const stripDialCode = (digits: string) => {
    if (!digits.startsWith(selectedCountry.dialCode)) return digits

    const nationalNumber = digits.slice(selectedCountry.dialCode.length)

    if (!nationalNumber) return digits

    return selectedCountry.lengths.includes(nationalNumber.length) ? nationalNumber : digits
  }

  const handleCountryChange = async (option: SingleValue<IOptions>) => {
    if (!option || typeof option.value !== 'string') return

    const nextCountry = getCountryByIso2(option.value)

    if (!nextCountry) return

    const currentNumber = sanitizeNumber(String(form.values[field.name] ?? ''))

    await form.setFieldValue(nameCode, nextCountry.dialCode)

    if (currentNumber.length > getMaxLength(nextCountry.lengths)) {
      await form.setFieldValue(field.name, currentNumber.slice(0, getMaxLength(nextCountry.lengths)))
    }

    setPickedIso2(nextCountry.iso2)
  }

  const handleNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    let digits = sanitizeNumber(event.target.value)

    if (digits.length > maxLength) {
      digits = stripDialCode(digits)
    }

    void form.setFieldValue(field.name, digits.slice(0, maxLength))
  }

  const handleNumberPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    const pasted = sanitizeNumber(event.clipboardData.getData('text'))

    if (!pasted) return

    const nationalNumber = stripDialCode(pasted)

    if (nationalNumber === pasted) return

    event.preventDefault()
    void form.setFieldValue(field.name, nationalNumber.slice(0, maxLength))
  }

  const handleNumberBlur = () => {
    void form.setFieldTouched(field.name, true)
  }

  const classNames = selectClassNames as ClassNamesConfig<IOptions, false, GroupBase<IOptions>>

  return (
    <div className="flex w-full gap-2">
      <div className="w-44 shrink-0">
        <Select<IOptions, false>
          inputId={`${field.name}-country`}
          options={countryOptions}
          value={selectedOption}
          onChange={handleCountryChange}
          isDisabled={disabled}
          isClearable={false}
          isSearchable
          placeholder="+52"
          noOptionsMessage={() => 'Sin opciones'}
          aria-label="Código de país"
          menuPortalTarget={typeof document === 'undefined' ? undefined : document.body}
          styles={{
            menuPortal: (base) => ({ ...base, zIndex: 9999 })
          }}
          classNames={classNames}
        />
      </div>
      <input
        type="tel"
        id={field.name}
        name={field.name}
        value={(field.value as string | undefined) ?? ''}
        onChange={handleNumberChange}
        onPaste={handleNumberPaste}
        onBlur={handleNumberBlur}
        maxLength={maxLength}
        disabled={disabled}
        placeholder="5512345678"
        autoComplete="tel-national"
        className="form-input w-full font-nunito disabled:pointer-events-none disabled:bg-[#eee] dark:border-gray-800 dark:bg-[#121e32] dark:disabled:bg-[#1b2e4b]"
      />
    </div>
  )
}
