import { DropdownVariantEnum } from './DropdownVariantEnum';
import { SizeEnum } from '../../enums/SizeEnum';
import { default as React } from 'react';
export interface IDropdownProps {
    className?: string;
    variant?: DropdownVariantEnum;
    color?: string;
    size?: SizeEnum;
    itemSize?: SizeEnum;
    children: React.ReactNode;
    title: string;
}
