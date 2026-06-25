/* styles */
import styles from './styles.module.scss'

/* third lib */
import React, { useMemo, useRef, useState } from 'react'
import { InputBase, MenuItem, type MenuProps, Select } from '@mui/material'
import classNames from 'classnames'
import Search from '@/assets/icons/Search'

/** local components & methods */

export interface MulSelectOption {
    key?: string
    value: string
    label: React.ReactNode
    text?: string
}

function MultiSelect(props: {
    value: string
    options: MulSelectOption[]
    variant?: 'filled' | 'outlined' | 'standard'
    size?: 'small' | 'medium'
    fullWidth?: boolean
    nonMultiple?: boolean
    MenuProps?: Partial<MenuProps>
    className?: Types.ClassValue
    placeholder?: string
    onChange(value: string): void
    renderValue?(value: string | string[]): React.ReactNode
}) {
    const {
        value,
        options,
        size,
        fullWidth,
        MenuProps,
        nonMultiple,
        className,
        variant,
        placeholder,
        renderValue,
        onChange,
    } = props
    const isOpen = useRef(false)
    const [filterValue, setFilterValue] = useState('')

    const filterOptions = useMemo(() => {
        if (filterValue) {
            return options.filter((option) => {
                let text = option.text
                if (!text) {
                    text = String(option.label)
                }
                return new RegExp(
                    filterValue
                        .toLocaleLowerCase()
                        .replace(/[()[\]{}?*+\\/]/g, '\\$&'),
                ).test(text.toLocaleLowerCase())
            })
        }
        return options
    }, [filterValue, options])

    const valueList = useMemo(() => (value ? value.split(',') : []), [value])

    return (
        <Select
            className={classNames(className)}
            fullWidth={fullWidth}
            variant={variant}
            multiple={!nonMultiple}
            size={size}
            displayEmpty
            MenuProps={MenuProps}
            onClose={() => {
                isOpen.current = false
                setFilterValue('')
            }}
            onOpen={() => {
                isOpen.current = true
            }}
            onChange={(e) => {
                const { value } = e.target
                onChange(
                    nonMultiple
                        ? (value as string)
                        : (value as string[]).join(','),
                )
            }}
            renderValue={
                renderValue
                    ? renderValue
                    : () => {
                          if (!options.length) return null
                          if (typeof options[0]?.label === 'string') {
                              return valueList
                                  .map(
                                      (v) =>
                                          options.find(
                                              (option) => v === option.value,
                                          )?.label || '',
                                  )
                                  .join(',')
                          }
                          return valueList.join(',')
                      }
            }
        >
            <InputBase
                className={styles.filterInput}
                value={filterValue}
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                onChange={(e) => {
                    e.stopPropagation()
                    setFilterValue(e.target.value)
                }}
                autoFocus
                fullWidth
                placeholder={placeholder}
                startAdornment={<Search />}
            />
            {filterOptions.map((option, index) => (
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

export default MultiSelect
