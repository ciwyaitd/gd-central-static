/* styles */
// import styles from './styles.module.scss'

/* third lib */
import React from 'react'
import {
    MenuItem,
    type MenuProps,
    Select,
    type SelectChangeEvent,
} from '@mui/material'
import classNames from 'classnames'

/** local components & methods */

function SelectC<T extends string | number>(props: {
    label?: string
    value: T
    options: {
        key?: string
        label: React.ReactNode
        value: T
    }[]
    variant?: 'filled' | 'outlined' | 'standard'
    size?: 'small' | 'medium'
    fullWidth?: boolean
    className?: Types.ClassValue
    MenuProps?: Partial<MenuProps>
    placeholder?: string
    renderValue?: (value: unknown) => React.ReactNode
    onChange(value: T): void
}) {
    const {
        value,
        options,
        size,
        fullWidth,
        MenuProps,
        className,
        variant,
        onChange,
        label,
        placeholder,
        renderValue,
    } = props

    return (
        <Select
            className={classNames(className)}
            fullWidth={fullWidth}
            variant={variant}
            size={size}
            label={label}
            displayEmpty
            MenuProps={MenuProps}
            onChange={(e: SelectChangeEvent<T>) => {
                const { value } = e.target
                onChange(value as T)
            }}
            value={value}
            renderValue={
                renderValue
                    ? renderValue
                    : (typeof value === 'string' && value.length) ||
                        typeof value === 'number'
                      ? void 0
                      : () => (
                            <div className="text-black opacity-40">
                                {placeholder || label}
                            </div>
                        )
            }
        >
            {options.map((option, index) => (
                <MenuItem
                    key={option.key || option.value || index}
                    value={option.value}
                    disableRipple
                >
                    <label>{option.label}</label>
                </MenuItem>
            ))}
        </Select>
    )
}

export default SelectC
