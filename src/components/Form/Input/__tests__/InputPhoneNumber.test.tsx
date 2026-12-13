import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Formik } from 'formik'
import { describe, expect, it } from 'vitest'
import InputPhoneNumber from '../InputPhoneNumber'
import { getCountryByIso2 } from '../partials/countries'

const renderPhoneInput = (initialValues: { telefono: string; codigo: string }, withSubmit = false) =>
  render(
    <Formik initialValues={initialValues} onSubmit={() => {}}>
      {(formik) => (
        <>
          <InputPhoneNumber name="telefono" nameCode="codigo" label="Teléfono" formik={formik} />
          {withSubmit && (
            <button type="button" onClick={() => void formik.submitForm()}>
              enviar
            </button>
          )}
        </>
      )}
    </Formik>
  )

describe('InputPhoneNumber', () => {
  it('renders its label', () => {
    renderPhoneInput({ telefono: '', codigo: '' })

    expect(screen.getByText('Teléfono')).toBeInTheDocument()
  })

  it('shows the country of the initial dial code', () => {
    renderPhoneInput({ telefono: '', codigo: '52' })

    const mexico = getCountryByIso2('mx')

    expect(screen.getByText(new RegExp(`\\+${mexico?.dialCode}`))).toBeInTheDocument()
  })

  it('stores only digits in the phone field', async () => {
    const user = userEvent.setup()

    renderPhoneInput({ telefono: '', codigo: '52' })

    const input = screen.getByRole('textbox') as HTMLInputElement

    await user.type(input, '(55) 12-34-56')

    expect(input.value).toBe('55123456')
  })

  it('limits the phone field to the country max length', () => {
    renderPhoneInput({ telefono: '', codigo: '52' })

    const input = screen.getByRole('textbox') as HTMLInputElement

    fireEvent.change(input, { target: { value: '551234567890' } })

    expect(input.value).toBe('5512345678')
  })

  it('strips the dial code when pasting a full phone number', () => {
    renderPhoneInput({ telefono: '', codigo: '52' })

    const input = screen.getByRole('textbox') as HTMLInputElement

    fireEvent.paste(input, { clipboardData: { getData: () => '+52 55 1234 5678' } })

    expect(input.value).toBe('5512345678')
  })

  it('shows an error when the phone number is shorter than the country length', async () => {
    const user = userEvent.setup()

    renderPhoneInput({ telefono: '', codigo: '52' }, true)

    const input = screen.getByRole('textbox') as HTMLInputElement

    await user.type(input, '551234567')
    await user.click(screen.getByText('enviar'))

    await waitFor(() => {
      expect(screen.getByText('El número no tiene una longitud válida para el país seleccionado')).toBeInTheDocument()
    })
  })

  it('updates the dial code when another country is selected', async () => {
    const user = userEvent.setup()
    let submittedDialCode = ''

    render(
      <Formik initialValues={{ telefono: '', codigo: '52' }} onSubmit={() => {}}>
        {(formik) => (
          <>
            <InputPhoneNumber name="telefono" nameCode="codigo" formik={formik} />
            <button type="button" onClick={() => (submittedDialCode = String(formik.values.codigo))}>
              ver
            </button>
          </>
        )}
      </Formik>
    )

    await user.click(screen.getByRole('combobox'))
    await user.click(screen.getByText(/España/))
    await user.click(screen.getByText('ver'))

    expect(submittedDialCode).toBe(getCountryByIso2('es')?.dialCode)
  })
})
