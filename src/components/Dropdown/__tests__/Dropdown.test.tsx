import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { SizeEnum } from '../../../enums/SizeEnum'
import Dropdown from '../Dropdown'
import DropdownItem from '../DropdownItem'

describe('Dropdown', () => {
  it('opens the menu on click', async () => {
    render(
      <Dropdown title="Menú">
        <li>Opción 1</li>
      </Dropdown>
    )
    expect(screen.queryByText('Opción 1')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Menú/ }))
    expect(screen.getByText('Opción 1')).toBeInTheDocument()
  })

  it('applies the button size and inherits it for items', async () => {
    render(
      <Dropdown title="Menú" size={SizeEnum.XS}>
        <DropdownItem>Editar</DropdownItem>
      </Dropdown>
    )

    const trigger = screen.getByRole('button', { name: /Menú/ })
    expect(trigger).toHaveClass('p-1.5', 'text-xs')

    await userEvent.click(trigger)

    expect(screen.getByRole('button', { name: 'Editar' })).toHaveClass('p-1.5', 'text-xs')
  })

  it('allows overriding the item size', async () => {
    render(
      <Dropdown title="Menú" size={SizeEnum.XS} itemSize={SizeEnum.SM}>
        <DropdownItem>Editar</DropdownItem>
      </Dropdown>
    )

    await userEvent.click(screen.getByRole('button', { name: /Menú/ }))

    expect(screen.getByRole('button', { name: 'Editar' })).toHaveClass('p-2', 'text-sm')
  })
})
