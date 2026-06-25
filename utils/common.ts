export function getDeepValue(data: Types.PlainObject, key: string) {
    const keyAry = key.split('.')
    return keyAry.reduce((preVal, curVal) => preVal[curVal], data) as any
}

export function getUuid() {
    return `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(/[xy]/g, (c) => {
        const r = Math.floor(Math.random() * 16)
        const v = c === 'x' ? r : (r % 4) + 8
        return v.toString(16)
    })
}
