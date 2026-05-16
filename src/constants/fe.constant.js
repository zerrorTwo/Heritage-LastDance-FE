let BASE_URL = ''
let SOCKET_URL = ''
if (import.meta.env.VITE_BUILD_MODE === 'dev') {
    BASE_URL = 'http://localhost:8017/api'
    SOCKET_URL = 'http://localhost:8017'
}
if (import.meta.env.VITE_BUILD_MODE === 'production') {
    BASE_URL = 'https://heritage.thuandev.id.vn/api'
    SOCKET_URL = 'https://heritage.thuandev.id.vn'
}
export { BASE_URL, SOCKET_URL }
