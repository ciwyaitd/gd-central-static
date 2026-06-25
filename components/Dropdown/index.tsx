/* styles */
import styles from './styles.module.scss'

/* third lib */
import {
    Button,
    Divider,
    IconButton,
    Popover,
    type PopoverOrigin,
    Typography,
} from '@mui/material'
import classNames from 'classnames'
import { createRef, Fragment, useEffect, useState } from 'react'

/** local components & methods */
import ArrowDropDown from '@/assets/icons/ArrowDropDown'

type Option = {
    label: React.ReactNode
    color?:
        | 'info'
        | 'inherit'
        | 'primary'
        | 'secondary'
        | 'success'
        | 'error'
        | 'warning'
    value?: unknown
    disabled?: boolean
    startIcon?: React.ReactNode
    endIcon?: React.ReactNode
    onClick?(): void
    [key: string]: unknown
}

function Dropdown(props: {
    iconButton?: boolean
    className?: Types.ClassValue
    btnClassName?: Types.ClassValue
    divider?: boolean
    label: React.ReactNode
    color?:
        | 'info'
        | 'inherit'
        | 'primary'
        | 'secondary'
        | 'success'
        | 'error'
        | 'warning'
    size?: 'small' | 'medium' | 'large'
    variant?: 'text' | 'outlined' | 'contained'
    startIcon?: React.ReactNode
    options: Option[]
    anchorOrigin?: PopoverOrigin
    transformOrigin?: PopoverOrigin
    onSelect?(v: unknown, item: Option): void
}) {
    const {
        className,
        btnClassName,
        label,
        startIcon,
        color = 'info',
        size = 'small',
        options,
        iconButton,
        divider = true,
        variant,
        anchorOrigin = {
            vertical: 'bottom',
            horizontal: 'left',
        },
        transformOrigin,
        onSelect = () => {},
    } = props
    const [open, setOpen] = useState(false)
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)
    const buttonRef = createRef<HTMLButtonElement>()

    useEffect(() => {
        setAnchorEl(buttonRef.current!)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <>
            {iconButton ? (
                <IconButton
                    ref={buttonRef}
                    size={size}
                    onClick={() => setOpen(!open)}
                    className={classNames(btnClassName)}
                >
                    {label}
                </IconButton>
            ) : (
                <Button
                    ref={buttonRef}
                    color={color}
                    size={size}
                    startIcon={startIcon}
                    endIcon={<ArrowDropDown />}
                    onClick={() => setOpen(!open)}
                    variant={variant}
                    className={classNames(btnClassName)}
                >
                    {typeof label === 'string' ? (
                        <Typography>{label}</Typography>
                    ) : (
                        label
                    )}
                </Button>
            )}
            <Popover
                className={classNames(styles.dropdown, className)}
                open={open}
                anchorEl={anchorEl}
                onClose={() => setOpen(false)}
                anchorOrigin={anchorOrigin}
                transformOrigin={transformOrigin}
            >
                {options.map((v, i) => (
                    <Fragment key={i}>
                        <Button
                            color={v.color || 'info'}
                            disabled={v.disabled}
                            onClick={() => {
                                setOpen(false)
                                if (v.onClick) {
                                    v.onClick()
                                    return
                                }
                                onSelect(v.value, v)
                            }}
                            startIcon={v.startIcon}
                            endIcon={v.endIcon}
                            className={styles.item}
                        >
                            {v.label}
                        </Button>
                        {i === options.length - 1 || !divider ? null : (
                            <Divider variant="middle" />
                        )}
                    </Fragment>
                ))}
            </Popover>
        </>
    )
}

export default Dropdown
