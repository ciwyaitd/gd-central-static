/** create at: 2026-06-24 10:24:35 */
/* styles */
import styles from './styles.module.scss'

/* third lib */
import { Tab, Tabs } from '@mui/material'

/** local components & methods */

function Tabsbar(props: {
    value: string
    variant?: 'standard' | 'scrollable' | 'fullWidth'
    scrollButtons?: 'auto' | boolean
    tabs: {
        label: React.ReactNode
        value: string
        disabled?: boolean
    }[]
    onChange(value: string): void
}) {
    const { value, variant, scrollButtons, tabs, onChange } = props

    return (
        <Tabs
            className={styles.tabsbar}
            scrollButtons={scrollButtons}
            value={value}
            variant={variant}
            onChange={(_, v) => {
                onChange(v)
            }}
        >
            {tabs.map((v, i) => (
                <Tab
                    key={i}
                    label={v.label}
                    value={v.value}
                    disabled={v.disabled}
                    disableRipple
                />
            ))}
        </Tabs>
    )
}

export default Tabsbar
