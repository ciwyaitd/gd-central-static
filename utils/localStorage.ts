const _localStorage = window.localStorage

export class Storage {
    constructor(private _preKey = '') {
        this._preKey = _preKey
    }

    get key() {
        return {
            AUTH: 'auth',
            AUTH_WIX: 'auth-wix',
            API_AUTH: 'api-auth',
            ACCESS_TOKEN: 'acess-token',
            REFRESH_TOKEN: 'refresh-token',
        }
    }

    public get<T>(key: string, defaultVal: T): T {
        const data = _localStorage.getItem(this.getFullKey(key))
        if (!data) return defaultVal
        try {
            return JSON.parse(data)
        } catch (error) {
            console.log(error)
        }
        return defaultVal
    }

    public set(key: string, value: any) {
        _localStorage.setItem(this.getFullKey(key), JSON.stringify(value))
    }

    public remove(key: string) {
        _localStorage.removeItem(this.getFullKey(key))
    }

    public keys() {
        const keys: string[] = []
        for (let i = 0; i < _localStorage.length; i++) {
            const key = _localStorage.key(i) || ''
            if (key.indexOf(this._preKey) === 0) {
                keys.push(key)
            }
        }

        return keys
    }

    public clear() {
        this.keys().forEach((k) => this.remove(k))
    }

    private getFullKey(key = '') {
        return this._preKey + key
    }
}

const storage = new Storage('dag-maker:')
export default storage
