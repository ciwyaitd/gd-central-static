/** create at: 2026-05-13 09:40:18 */
/* styles */
import styles from './styles.module.scss'

/* third lib */
import { Typography } from '@mui/material'
import classNames from 'classnames'
import { useState } from 'react'

/** local components & methods */

function Progressbar(props: { placement?: 'top' | 'bottom'; text?: string }) {
    const { placement, text } = props
    const [progress, setProgress] = useState(74)

    return (
        <div className="flex-1 flex items-center relative">
            <div
                className={classNames('flex-1', {
                    'pb-12': placement !== 'top',
                })}
            >
                <div className="flex items-center">
                    <div className={styles.progressbar}>
                        <div
                            style={{
                                transform: `translateX(-${100 - progress}%)`,
                            }}
                        />
                    </div>
                </div>
                <Typography
                    className={`absolute right-0 ${placement === 'top' ? 'bottom-6' : ''} text-right !text-xl !mt-2`}
                >
                    {text || 'Uploading'} {progress}%
                </Typography>
            </div>
        </div>
    )
}

export default Progressbar
