/* styles */
import styles from './styles.module.scss'

/* third lib */
import { Autocomplete, createFilterOptions, TextField } from '@mui/material'
import { useMemo } from 'react'

/** local components & methods */
type Value = {
    label: string
    value: string
}
const filter = createFilterOptions<Value>()

function SelectWithCreation(props: {
    options?: string[]
    value: string | string[]
    multiple?: boolean
    variant?: 'outlined' | 'standard' | 'filled'
    placeholder?: string
    filterSelectedOptions?: boolean
    creatable?: boolean
    freeSolo?: boolean
    onChange(value: string | string[] | null): void
}) {
    const {
        options = [],
        multiple,
        value,
        variant,
        placeholder,
        filterSelectedOptions,
        creatable,
        freeSolo,
        onChange,
    } = props

    const getOptions = useMemo(
        () =>
            options.map((v) => ({
                label: v,
                value: v,
            })),
        [options],
    )

    const getValue = useMemo(
        () =>
            value
                ? typeof value === 'string'
                    ? {
                          label: value,
                          value: value,
                      }
                    : value.map((v) => ({
                          label: v,
                          value: v,
                      }))
                : multiple
                  ? []
                  : null,
        [value, multiple],
    )

    return (
        <Autocomplete
            className={styles.selectAndTextField}
            options={getOptions}
            disablePortal
            fullWidth
            autoHighlight
            multiple={multiple}
            // defaultValue={value}
            freeSolo={freeSolo}
            selectOnFocus
            clearOnBlur
            handleHomeEndKeys
            value={getValue}
            filterSelectedOptions={filterSelectedOptions}
            filterOptions={
                creatable
                    ? (options, state) => {
                          const filtered = filter(options, state)
                          const { inputValue } = state
                          const isExisting = options.some(
                              (o) => inputValue === o.label,
                          )
                          if (!isExisting && inputValue !== '') {
                              filtered.push({
                                  label: `create '${inputValue}'`,
                                  value: inputValue,
                              })
                          }
                          return filtered
                      }
                    : void 0
            }
            getOptionLabel={(option) =>
                typeof option === 'string'
                    ? option
                    : option.value
                      ? option.value
                      : option.label
            }
            renderOption={(props, option) => {
                const { key, ...optionProps } = props
                return (
                    <li key={key} {...optionProps}>
                        {option.label}
                    </li>
                )
            }}
            onChange={(_, value, _reason) => {
                if (typeof value === 'string') {
                    onChange(value)
                    return
                }
                if (value && value instanceof Array) {
                    onChange(
                        value.map((v) => (typeof v === 'string' ? v : v.value)),
                    )
                    return
                }
                onChange(value?.value || null)
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    placeholder={placeholder}
                    variant={variant}
                    size="small"
                />
            )}
        />
    )
}

export default SelectWithCreation
