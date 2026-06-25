/** create at: 2026-05-12 15:11:10 */
/* styles */
// import styles from './styles.module.scss'

/* third lib */

/** local components & methods */
import highPng from '@/assets/images/risk/high.png'
import mediumPng from '@/assets/images/risk/medium.png'
import lowPng from '@/assets/images/risk/low.png'
import { Typography } from '@mui/material'

const RISK_ICON_MAPPING = {
    low: {
        color: '#ffc000',
        icon: lowPng,
    },
    medium: { color: '#e97132', icon: mediumPng },
    high: { color: '#c00000', icon: highPng },
}

function Risk(props: { risk: 'low' | 'medium' | 'high' }) {
    const { risk } = props

    return (
        <div className="flex items-end ml-4">
            <img
                className="w-9 mr-2"
                src={RISK_ICON_MAPPING[risk].icon}
                alt={risk}
            />
            <Typography
                className="capitalize !font-semibold"
                style={{
                    color: RISK_ICON_MAPPING[risk].color,
                }}
            >
                {risk}
            </Typography>
        </div>
    )
}

export default Risk
