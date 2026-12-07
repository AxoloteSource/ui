import { default as React } from 'react';
import { SizeEnum } from '../../enums/SizeEnum';
export interface IDropdownItemProps {
    children: React.ReactNode;
    onClick?: () => unknown;
    disabled?: boolean;
    size?: SizeEnum;
}
