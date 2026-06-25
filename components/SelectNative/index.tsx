/* styles */
import styles from './styles.module.scss'

/* third lib */
import React from 'react'
import { type MenuProps, Select } from '@mui/material'
import classNames from 'classnames'

/** local components & methods */

function SelectNative(props: {
    label?: string
    value: string[]
    options: {
        key?: string
        label: React.ReactNode
        value: string | number
    }[]
    variant?: 'filled' | 'outlined' | 'standard'
    size?: 'small' | 'medium'
    fullWidth?: boolean
    className?: Types.ClassValue
    multiple?: boolean
    MenuProps?: Partial<MenuProps>
    onChange(value: string[]): void
    placeholder?: string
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
        multiple,
    } = props

    return (
        <Select<string[]>
            className={classNames(className)}
            native
            multiple
            fullWidth={fullWidth}
            variant={variant}
            size={size}
            label={label}
            displayEmpty
            MenuProps={MenuProps}
            // @ts-expect-error Typings are not considering `native`
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                const { value, options } = e.target
                if (multiple) {
                    const value: string[] = []
                    for (const option of options) {
                        if (!option.selected) continue
                        value.push(option.value)
                    }
                    onChange(value)
                    return
                }
                if (typeof value === 'object') {
                    onChange(value)
                    return
                }
                onChange([value])
            }}
            value={typeof value === 'object' ? value : [value]}
        >
            {options.map((option, index) => (
                <option
                    key={option.key || option.value || index}
                    value={option.value}
                >
                    {option.label}
                </option>
            ))}
        </Select>
    )
}
export default SelectNative
