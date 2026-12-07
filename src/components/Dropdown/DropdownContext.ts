import { createContext } from 'react'
import { SizeEnum } from '../../enums/SizeEnum'

export const DropdownContext = createContext<SizeEnum>(SizeEnum.MD)
