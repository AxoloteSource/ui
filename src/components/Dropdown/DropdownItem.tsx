import { memo, useContext } from 'react'
import { SizeEnum } from '../../enums/SizeEnum'
import { buttonSizeClasses } from '../Buttons/useButton'
import { DropdownContext } from './DropdownContext'
import { IDropdownItemProps } from './IDropdownItemProps'

const DropdownItem = ({ children, onClick = () => undefined, disabled = false, size }: IDropdownItemProps) => {
  const contextSize = useContext(DropdownContext)
  const resolvedSize = size ?? contextSize

  return (
    <li>
      <button
        type="button"
        onClick={disabled ? undefined : onClick}
        disabled={disabled}
        className={`flex gap-3 ${buttonSizeClasses[resolvedSize]} ${disabled ? 'cursor-not-allowed opacity-50' : ''}`}
      >
        {children}
      </button>
    </li>
  )
}

export default memo(DropdownItem)
