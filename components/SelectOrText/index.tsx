/** create at: 2026-06-08 09:29:19 */
/* styles */
import styles from './styles.module.scss'

/* third lib */
import classNames from 'classnames'
import { useEffect, useMemo, useState } from 'react'

/** local components & methods */
import SelectC from '../Select'
import { TextField } from '@mui/material'

type v = string | number

// 0 means Custom
function SelectOrText<T extends v>(props: {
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
    placeholder?: string
    customValues?: T[]
    onChange(value: T, selectedValue: T): void
}) {
    const {
        value,
        options,
        variant,
        size,
        fullWidth,
        className,
        placeholder,
        customValues = [0] as T[],
        onChange,
    } = props

    const [selectValue, setSelectValue] = useState<T>()

    const selectComputeValue = useMemo(() => {
        if (customValues.includes(value)) {
            return value
        }
        return selectValue === void 0 ? value : selectValue
    }, [value, customValues, selectValue])

    return (
        <div className={classNames(styles.selectOrText, className)}>
            <SelectC
                value={selectComputeValue}
                options={options}
                onChange={(v) => {
                    setSelectValue(v)
                    if (!customValues.includes(v as T)) {
                        onChange(v, v)
                        return
                    }
                    onChange('' as T, value)
                }}
                size={size}
                fullWidth={fullWidth}
                variant={variant}
            />
            <TextField
                className={classNames('!ml-4', {
                    '!hidden':
                        selectComputeValue &&
                        !customValues.includes(selectComputeValue as T),
                })}
                size={size}
                variant={variant}
                value={value}
                placeholder={placeholder}
                onChange={(e) => {
                    onChange(e.target.value as T, selectComputeValue)
                }}
            />
        </div>
    )
}

export default SelectOrText
