/* styles */
// import styles from './styles.module.scss'

/* third lib */
import { CircularProgress, IconButton, Tooltip, Button } from '@mui/material'
import classNames from 'classnames'
import { useState } from 'react'

/** local components & methods */

function LoadingBtn(props: {
    title?: string
    component?: string
    className?: Types.ClassValue
    children?: React.ReactNode
    size?: 'large' | 'small'
    disabled?: boolean
    iconButton?: boolean
    color?:
        | 'inherit'
        | 'primary'
        | 'secondary'
        | 'success'
        | 'error'
        | 'info'
        | 'warning'
    endIcon?: React.ReactNode
    startIcon?: React.ReactNode
    variant?: 'text' | 'outlined' | 'contained'
    onClick?(): Promise<void>
}) {
    const {
        color,
        component,
        children,
        disabled,
        onClick = () => {},
        startIcon,
        endIcon,
        variant,
        iconButton,
        title,
        className,
    } = props
    const [loading, setLoading] = useState(false)

    const BtnComponent = iconButton ? (
        <IconButton
            className={classNames(className)}
            disabled={loading || disabled}
            onClick={async () => {
                setLoading(true)
                await onClick()
                setLoading(false)
            }}
            color={color}
        >
            {loading ? (
                <CircularProgress
                    style={{ width: '1.5rem', height: '1.5rem' }}
                />
            ) : (
                children
            )}
        </IconButton>
    ) : (
        <Button
            component={component as 'label'}
            className={classNames(className)}
            loading={loading}
            color={color}
            disabled={disabled}
            onClick={async () => {
                setLoading(true)
                await onClick()
                setLoading(false)
            }}
            startIcon={startIcon}
            endIcon={endIcon}
            variant={variant}
        >
            {children}
        </Button>
    )

    return title && !disabled ? (
        <Tooltip arrow title={props.title}>
            {BtnComponent}
        </Tooltip>
    ) : (
        BtnComponent
    )
}

export default LoadingBtn
