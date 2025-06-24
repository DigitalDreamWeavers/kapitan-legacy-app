'use strict'
const merge = require('webpack-merge')
const prodEnv = require('./prod.env')

module.exports = merge(prodEnv, {
	NODE_ENV: '"development"',
    APP_NAME: '"BCMP"',
    APP_VERSION: '"dev 101"',
    APP_URL: '"http://account.kapitan.loc:81"',
	APP_API_URL: '"http://api.kapitan.loc"',
	APP_WEB_URL: '"http://kapitan.loc"',
    APP_API_VERSION: '"v1"',
    APP_API_USER: '"admin"',
    APP_DOMAIN_REGISTRATION: 1,
    APP_COOKIE_URL: '"kapitan.loc"',
    APP_ACCESS_TOKEN: '"kptnph_ccsstkn"',
    APP_REFRESH_TOKEN: '"kptnph_rfrshtkn"',
    APP_SOCKET_PORT: '"6001"',
    APP_SOCKET_CONNECTION: true,
    APP_BASE64: true,
    APP_DEBUG: true,
})

// module.exports = merge(prodEnv, {
// 	NODE_ENV: '"development"',
//     APP_NAME: '"BCMP"',
//     APP_VERSION: '"dev 101"',
//     APP_URL: '"http://account.kabataan.loc:81"',
// 	APP_API_URL: '"http://api.kapitan.loc"',
// 	APP_WEB_URL: '"http://kabataan.loc"',
//     APP_API_VERSION: '"v1"',
//     APP_API_USER: '"admin"',
//     APP_DOMAIN_REGISTRATION: 1,
//     APP_COOKIE_URL: '"kabataan.loc"',
//     APP_ACCESS_TOKEN: '"kbtnph_ccsstkn"',
//     APP_REFRESH_TOKEN: '"kbtnph_rfrshtkn"',
//     APP_SOCKET_PORT: '"6001"',
//     APP_SOCKET_CONNECTION: true,
//     APP_BASE64: true,
//     APP_DEBUG: true,
// })