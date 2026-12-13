import clsx from 'clsx'
import { Field, FieldProps } from 'formik'
import { type ReactNode } from 'react'
import { IInputPhoneNumberProps } from './interfaces/IInputPhoneNumberProps'
import { getCountryByDialCode, getCountryByIso2 } from './partials/countries'
import { PhoneField } from './partials/PhoneField'

const DEFAULT_INVALID_LENGTH_MESSAGE = 'El número no tiene una longitud válida para el país seleccionado'

const InputPhoneNumber = <T extends object>(props: IInputPhoneNumberProps<T>) => {
  const {
    label,
    name,
    formik,
    disabled = false,
    nameCode,
    country = 'mx',
    invalidLengthMessage = DEFAULT_INVALID_LENGTH_MESSAGE
  } = props

  const containerClassName = clsx({
    'has-error': formik.submitCount && (formik.errors[name] || formik.errors[nameCode])
  })

  const selectedCountry = getCountryByDialCode(String(formik.values[nameCode] ?? '')) ?? getCountryByIso2(country)

  const validatePhoneNumber = (value?: unknown) => {
    const digits = String(value ?? '').replace(/\D/g, '')

    if (!digits) return undefined

    const lengths = selectedCountry?.lengths ?? []

    if (!lengths.length || lengths.includes(digits.length)) return undefined

    return invalidLengthMessage
  }

  return (
    <div className={containerClassName}>
      {label && <label htmlFor={name}>{label}</label>}
      <Field name={name} validate={validatePhoneNumber}>
        {(fieldProps: FieldProps) => (
          <PhoneField {...fieldProps} nameCode={nameCode} country={country} disabled={disabled} />
        )}
      </Field>

      {formik.submitCount ? (
        formik.errors[name] || formik.errors[nameCode] ? (
          <div className="text-danger mt-1">
            {formik.errors[name] as ReactNode} {formik.errors[nameCode] as ReactNode}
          </div>
        ) : (
          ''
        )
      ) : (
        ''
      )}
    </div>
  )
}

export default InputPhoneNumber
