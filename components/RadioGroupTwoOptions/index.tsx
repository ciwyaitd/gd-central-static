/* styles */
import styles from './styles.module.scss'

/* third lib */
import { FormControlLabel, Radio, RadioGroup } from '@mui/material'

/** local components & methods */
import { getUuid } from '@/utils'

function RadioGroupTwoOptions(props: {
    value: unknown
    vertical?: boolean
    name?: string
    options: {
        label: string
        value: string
    }[]
    placeholder?: string
    onChange(v: string): void
}) {
    const {
        value,
        vertical,
        name = getUuid(),
        options = [],
        onChange = () => {},
    } = props

    return (
        <RadioGroup
            row={!vertical}
            value={value}
            name={name}
            className={styles.radioTwoButtons}
            onChange={(e) => {
                onChange(e.target.value)
            }}
        >
            {options.map((v, i) => (
                <FormControlLabel
                    key={i}
                    className="w-2/5"
                    label={v.label}
                    value={v.value}
                    control={<Radio />}
                />
            ))}
        </RadioGroup>
    )
}

export default RadioGroupTwoOptions
