/* styles */
import styles from './styles.module.scss'

/* third lib */
import {
    Button,
    CircularProgress,
    IconButton,
    Modal,
    Paper,
    Typography,
} from '@mui/material'
import classNames from 'classnames'

/** local components & methods */
import LoadingBtn from '../LoadingBtn'
import Clear from '@/assets/icons/Clear'

function CommonModal(props: {
    width?: string | number
    height?: string | number
    title?: React.ReactNode
    open: boolean
    children: React.ReactNode
    slot?: React.ReactNode
    btns?: Types.Button[]
    className?: string
    rootClassName?: string
    loading?: boolean
    onClose?(): void
}) {
    const {
        open,
        width,
        height,
        children,
        title,
        btns = [],
        className,
        rootClassName,
        slot,
        loading,
        onClose,
    } = props

    return (
        <Modal
            open={open}
            className={classNames(styles.commonModal, rootClassName)}
        >
            <Paper
                elevation={3}
                className={classNames(styles.content, className)}
                style={{
                    width,
                    height,
                }}
            >
                <IconButton
                    onClick={onClose}
                    color="error"
                    className={classNames(styles.closeBtn, {
                        '!hidden': !onClose,
                    })}
                >
                    <Clear />
                </IconButton>
                {title ? (
                    <Typography variant="h3" className={styles.title}>
                        {title}
                    </Typography>
                ) : null}
                {loading ? (
                    <div className="flex flex-1 justify-center items-center">
                        <CircularProgress className="!text-gray-600" />
                    </div>
                ) : (
                    <div className="overflow-auto">{children}</div>
                )}
                {btns.length ? (
                    <div className={styles.btnGroup}>
                        {btns.map((v) =>
                            v.loadingBtn ? (
                                <LoadingBtn
                                    key={v.label}
                                    color={v.color}
                                    variant={v.variant}
                                    className={classNames(
                                        styles.btn,
                                        v.className,
                                    )}
                                    onClick={async () => {
                                        await v.onClick()
                                    }}
                                    disabled={v.disabled}
                                >
                                    {v.label}
                                </LoadingBtn>
                            ) : (
                                <Button
                                    key={v.label}
                                    color={v.color}
                                    variant={v.variant}
                                    className={classNames(
                                        styles.btn,
                                        v.className,
                                    )}
                                    onClick={v.onClick}
                                    disabled={v.disabled}
                                >
                                    {v.label}
                                </Button>
                            ),
                        )}
                    </div>
                ) : null}
                {slot}
            </Paper>
        </Modal>
    )
}

export default CommonModal
