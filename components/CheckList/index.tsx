/** create at: 2026-06-07 16:48:32 */
/* styles */
import styles from './styles.module.scss'

/* third lib */
import classNames from 'classnames'
import { Checkbox, Typography } from '@mui/material'
import { useMemo } from 'react'

/** local components & methods */

function CheckList(props: {
    className?: Types.ClassValue
    titleClassName?: Types.ClassValue
    title: string
    items: {
        label: string
        key: string
    }[]
    value: Types.BooleanObject
    onChange(value: Types.BooleanObject): void
}) {
    const { className, title, items, titleClassName, value, onChange } = props

    const status = useMemo(() => {
        const keys = Object.keys(value)
        if (keys.every((v) => value[v])) return 'checked'
        if (keys.some((v) => value[v])) return 'indeterminate'
        return ''
    }, [value])

    return (
        <div className={classNames(styles.checkList, className)}>
            <header className="flex justify-between items-center">
                <Typography className={classNames(titleClassName)} variant="h6">
                    {title}
                </Typography>
                <div className="flex items-center">
                    <Typography variant="caption">
                        (Select All / Clear All)
                    </Typography>
                    <Checkbox
                        indeterminate={status === 'indeterminate'}
                        checked={status === 'checked'}
                        onChange={(e) => {
                            const { checked } = e.target
                            const newValue: Types.BooleanObject = {}
                            const keys = Object.keys(value)
                            keys.forEach((key) => {
                                newValue[key] = checked
                            })
                            onChange(newValue)
                        }}
                    />
                </div>
            </header>
            {items.map((v) => (
                <div className="flex justify-between items-center" key={v.key}>
                    <Typography>{v.label}</Typography>
                    <Checkbox
                        checked={value[v.key]}
                        onChange={(e) => {
                            const { checked } = e.target
                            value[v.key] = checked
                            onChange({ ...value })
                        }}
                    />
                </div>
            ))}
        </div>
    )
}

export default CheckList
