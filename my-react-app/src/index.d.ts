import { FC } from 'react';

export interface SelectMenuPluginsProps {
    className?: string;
    options?: string[];
    placeholder?: string;
    onChange?: (valeur: string) => void;
}

export const SelectMenuPlugins: FC<SelectMenuPluginsProps>;
export default SelectMenuPlugins;
