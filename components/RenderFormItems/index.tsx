/* styles */
import styles from './styles.module.scss'

/* third lib */
import {
    Divider,
    FormControl,
    FormLabel,
    Slider,
    Switch,
    TextField,
} from '@mui/material'
import { useCallback, useEffect } from 'react'
import classNames from 'classnames'
import { Controller, useForm, type ValidationRule } from 'react-hook-form'

/** local components & methods */
import MultiSelect from '../MultiSelect'
import Select from '../Select'
import { getDeepValue } from '@/utils'
import SelectWithCreation from '../SelectWithCreation'
import RadioGroupTwoOptions from '../RadioGroupTwoOptions'
import SelectNative from '../SelectNative'
import SelectOrText from '../SelectOrText'

type v = string | number

export type Item = {
    dataKey: string
    width?: number
    defaultValue?: string | null
    label?: string
    type: number
    placeholder?: string
    className?: Types.ClassValue
    fieldClassName?: Types.ClassValue
    format?: string
    options?: {
        label: React.ReactNode
        value: string | number
    }[]
    nonMultiple?: boolean
    multiple?: boolean
    fieldType?: string
    fullWidth?: boolean
    rule?: number
    maxLength?: number
    required?: boolean
    variant?: 'filled' | 'outlined' | 'standard'
    freeSolo?: boolean
    textOnly?: boolean
    native?: boolean
    labelClass?: string
    vertical?: boolean
    rows?: number
    multiline?: boolean
    disabled?: boolean
    creatable?: boolean
    flexRow?: boolean
    marks?:
        | boolean
        | {
              value: number
              label?: React.ReactNode
          }[]
    valueLabelDisplay?: 'on' | 'auto' | 'off'
    valueLabelFormat?:
        | string
        | ((value: number, index: number) => React.ReactNode)
    prependSlot?: React.ReactNode
    apppendSlot?: React.ReactNode
    customValues?: v[]
}

const REQUIRED_MESSAGE: {
    [key: number]: string
} = {
    0: 'Please select ',
    1: 'Please enter ',
    2: 'Please select ',
}

const WIDTH_MAP: {
    [key: number]: number
} = {
    33: 33.3333,
    66: 66.6666,
}

function RenderFormItems(props: {
    bottomSlot?: React.ReactNode
    items: Array<Item | null>
    values: Types.PlainObject
    className?: Types.ClassValue
    onChange?(values: Types.PlainObject): void
}) {
    const {
        items,
        values = {},
        className,
        onChange = () => {},
        bottomSlot,
    } = props
    const { control, setValue, getValues, trigger } = useForm()

    const getFormFieldByType = useCallback((type: number) => {
        const formFields = [
            MultiSelect, // 0
            TextField, // 1
            Select, // 2
            SelectWithCreation, // 3
            RadioGroupTwoOptions, // 4
            SelectNative, // 5
            Slider, // 6
            Switch, // 7
            SelectOrText, // 8
        ]
        return formFields[type]
    }, [])

    const getFieldProps = useCallback((type: number, data: Item) => {
        const props = [
            {
                options: data.options,
                nonMultiple: data.nonMultiple,
            },
            {
                placeholder: data.placeholder,
                type: 'text',
                rows: data.rows,
                multiline: data.multiline,
                disabled: data.disabled,
            },
            {
                options: data.options,
                multiple: data.multiple,
                native: data.native,
            },
            {
                placeholder: data.placeholder,
                options: data.options,
                creatable: data.creatable,
                multiple: data.multiple,
                freeSolo: data.freeSolo,
            },
            {
                options: data.options,
                vertical: data.vertical,
            },
            {
                options: data.options,
                multiple: data.multiple,
            },
            {
                marks: data.marks,
                valueLabelDisplay: data.valueLabelDisplay,
                valueLabelFormat: data.valueLabelFormat,
            },
            {
                // checked: data.
            },
            {
                options: data.options,
                placeholder: data.placeholder,
                customValues: data.customValues,
            },
        ]
        return props[type]
    }, [])

    useEffect(() => {
        const oldValues = getValues()
        const keys = Object.keys(values)
        for (const key of keys) {
            if (values[key] !== void 0 && oldValues[key] !== values[key]) {
                setValue(key, values[key])
            }
        }
    }, [values, setValue, getValues])

    return (
        <form className={classNames(className)}>
            {items.map((item, i) => {
                if (!item)
                    return (
                        <Divider
                            variant="middle"
                            key={i}
                            className="!mt-8 !mb-2"
                        />
                    )
                if (!item.dataKey) {
                    return (
                        <FormControl
                            key={i}
                            className={classNames(
                                item.className,
                                styles.formItem,
                                {
                                    '!flex-row': item.flexRow,
                                },
                            )}
                            style={{
                                width: `${
                                    WIDTH_MAP[item.width!] || item.width
                                }%`,
                                marginRight: item.fullWidth
                                    ? `${
                                          100 -
                                          (WIDTH_MAP[item.width!] ||
                                              item.width ||
                                              0)
                                      }%`
                                    : '',
                            }}
                        >
                            <FormLabel className={item.labelClass}></FormLabel>
                            {item.apppendSlot}
                        </FormControl>
                    )
                }

                const Component = getFormFieldByType(item.type)

                return (
                    <FormControl
                        key={item.dataKey}
                        className={classNames(item.className, styles.formItem, {
                            '!flex-row items-center': item.flexRow,
                        })}
                        style={{
                            width: `${WIDTH_MAP[item.width!] || item.width}%`,
                            marginRight: item.fullWidth
                                ? `${
                                      100 -
                                      (WIDTH_MAP[item.width!] ||
                                          item.width ||
                                          0)
                                  }%`
                                : '',
                        }}
                    >
                        <FormLabel className={item.labelClass}>
                            {item.label}
                            {item.required ? (
                                <span className="text-red-700 ml-2">*</span>
                            ) : null}
                        </FormLabel>

                        <Controller
                            name={item.dataKey}
                            control={control}
                            defaultValue={getValue(
                                item,
                                getDeepValue(values, item.dataKey),
                            )}
                            rules={{
                                required: {
                                    value: Boolean(item.required),
                                    message: `${
                                        REQUIRED_MESSAGE[item.type]
                                    }${item.label}`,
                                },
                                pattern: getRule(item.rule),
                                maxLength: item.maxLength,
                            }}
                            render={({
                                field: { onChange: changeHandler, value },
                                fieldState: { error },
                            }) => (
                                // @ts-expect-error no errors
                                <Component
                                    className={classNames(
                                        item.fieldClassName,
                                        styles.fieldComponent,
                                        {
                                            [styles.error]: error,
                                        },
                                    )}
                                    size="small"
                                    // slotProps={
                                    //     item.type === 5
                                    //         ? {
                                    //               textField: {
                                    //                   size: 'small',
                                    //               },
                                    //           }
                                    //         : undefined
                                    // }
                                    fullWidth
                                    variant={item.variant || 'filled'}
                                    value={
                                        item.type === 6 ? value || null : value
                                    }
                                    checked={item.type === 7 ? value : null}
                                    placeholder={item.placeholder}
                                    onChange={(
                                        data: unknown,
                                        value: unknown,
                                    ) => {
                                        if ([6, 7].indexOf(item.type) > -1) {
                                            changeHandler(value)
                                            setValue(item.dataKey, value)
                                            onChange(getValues())
                                            trigger(item.dataKey)
                                            return
                                        }
                                        if (data instanceof Event) {
                                            if ([1].indexOf(item.type) > -1) {
                                                const target =
                                                    data.target as HTMLInputElement
                                                changeHandler(target.value)
                                                setValue(
                                                    item.dataKey,
                                                    target.value,
                                                )
                                                onChange(getValues())
                                                trigger(item.dataKey)
                                                return
                                            }
                                        }
                                        changeHandler(data)
                                        setValue(item.dataKey, data)
                                        onChange(getValues())
                                        trigger(item.dataKey)
                                    }}
                                    onBlur={() => {
                                        trigger(item.dataKey)
                                    }}
                                    {...getFieldProps(item.type, item)}
                                />
                            )}
                        />
                        {item.apppendSlot}
                    </FormControl>
                )
            })}
            {bottomSlot}
        </form>
    )

    function getValue(item: Item, value: Types.PlainObject) {
        let v: unknown = item.defaultValue || ''
        if ([1, 3].includes(item.type)) {
            if (typeof value === 'string') {
                v = value
            }
            if (typeof value === 'object' && value.length) {
                v = value[0]
            }
        }
        return v
    }

    function getRule(rule?: number) {
        if (!rule) return void 0
        const ruleMap: {
            [key: number]: ValidationRule<RegExp>
        } = {
            1: {
                value: /^\d$/,
                message: 'Not a valid number.',
            },
        }
        return ruleMap[rule]
    }
}

export default RenderFormItems
