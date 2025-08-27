import API from '../api'
import { useUserStore, useSiteStore } from '../stores'
import { cookieGet } from './cookie'
import { redirectUrl } from './base'
import { exitAccount } from './eshimin'
const durationKey = 'wioc-duration'
const checkUserDuration = function () {
  let flag = false
  const duration = localStorage.getItem(durationKey)
  // token 失效日期
  if (duration && parseInt(duration) > new Date().getTime()) {
    const token = localStorage.getItem('token')
    sessionStorage.setItem('token', token)
    flag = true
  }
  return flag
}
// 获取登录平台信息
const getPlatform = function () {
  const siteStore = useSiteStore()
  let tplatform = siteStore.platForm
  if (['weixinmini', 'wechat', 'weixinmp', 'alipaymini', 'alipayfuwu'].indexOf(tplatform) > -1) {
    tplatform = 'ywtb'
  }
  return tplatform
}
// 检查是否实名
const realUserCheck = function () {
  const userStore = useUserStore()
  const userInfo = userStore.userInfo?.memberUserInfo
  if (!(userInfo.name && userInfo.name != '' && userInfo.idNum && userInfo.idNum != '')) {
    window.currentApp.config.globalProperties.$router.replace({ path: '/controlEpidemic/noPower' })
    return false
  }
  return true
}
// 检查用户的登录状态
export function checkUserStatus() {
  let flag = false
  // 市民云客户端存储
  const tempTGT = cookieGet('TGT') || cookieGet('CASTGC')
  if (tempTGT != '') {
    // 用户最近一次登录认证信息（本地存储）
    const lastTGG = localStorage.getItem('token-TGT')
    if (tempTGT == lastTGG) {
      flag = checkUserDuration()
    } else {
      localStorage.setItem('token-TGT', tempTGT)
    }
  } else {
    flag = checkUserDuration()
  }
  return flag
}

const goAuthorizeBase = function (platForm) {
  API.common.getBaseInfo(platForm).then((res) => {
    if (res.code == 0) {
      const data = res.iocPlatAccount
      const url = `${data.serverUrl}/api/oauth/authorize?client_id=${data.clientId}&response_type=code&redirect_uri=${data.serverConf1}`
      location.replace(url)
    }
  })
}

// 根据平台信息，去第三方平台认证用户
export function goAuthorize(gotoUrl) {
  // 记录上一次需要转向的 url
  if (!gotoUrl) {
    const currentRoute = window.currentApp.config.globalProperties.$route
    gotoUrl = JSON.stringify({
      path: currentRoute.path,
      query: currentRoute.query
    })
  }
  localStorage.setItem('goToUrl', gotoUrl)
  const platForm = getPlatform()
  if (platForm) {
    // oauthor认证
    if (platForm != 'ywtb') {
      // 获取平台信息
      goAuthorizeBase(platForm)
    } else {
      localStorage.removeItem(durationKey)
      let redireUrl = location.href
      if (redireUrl.indexOf('?') > -1) {
        redireUrl += '&code'
      } else {
        redireUrl += '?code'
      }
      const pubRange = localStorage.getItem('pubRange')
      // 旗舰店在小程序（微信、支付宝）的跳转方式。
      if (pubRange == '32') {
        exitAccount()
        //wx.miniProgram.navigateTo({ url: '/suishenban-main-mine/pages/external/web?is=0&ac=1&if=0&url=' + encodeURIComponent(redireUrl) })
      } else if (pubRange == '64') {
        my.navigateTo({
          url:
            '/packageB/pages/newWebView/newWebView?url=' +
            encodeURIComponent(redireUrl) +
            '&key=&isUserInfo=1'
        })
      } else {
        // 一网通办用户
        goAuthorizeBase(platForm)
      }
    }
  }
}

// 根据第三方平台获取code，在平台上认证登录（新用户自动注册）
export async function authLogin(code, callback) {
  const tplatform = getPlatform()
  // eslint-disable-next-line prefer-const
  let postObj = {
    code: code,
    source: tplatform
  }
  // 根据code值进行登录 注：特殊处理
  await API.user.unilogin(postObj).then((res) => {
    setUserState(res)
  })
  
  await getUserInfo()
  //登录后转向修改
  const gotoUrl = localStorage.getItem('goToUrl') || JSON.stringify({ path: '/' })
  if (callback) callback(gotoUrl)
}
// 获取登录用户信息
export async function getUserInfo() {
  await API.user.getUserInfo().then((res) => {
    const userStore = useUserStore()
    userStore.initUserInfo(res)
  })
}
export async function getWorkUserInfo() {
  await API.gateway.V2.getWorkUserInfo().then((res) => {
    const userStore = useUserStore()
    userStore.initUserInfo(res)
  })
}
//检查实名
export function iSRealUser() {
  return realUserCheck()
}
// 根据wechat token 获取信息并登录
export async function authLoginWechat(query) {
  // 根据code值进行登录
  const token = query.code
  localStorage.setItem('token', token)
  sessionStorage.setItem('token', token)
  // 定位信息
  if (query.x) {
    localStorage.setItem(
      'wechat-gps',
      JSON.stringify({
        latitude: query.x,
        longitude: query.y
      })
    )
  }

  localStorage.setItem(
    durationKey,
    query.duration || new Date().getTime() + 1000 * 60 * 60 * 24 * 30 + ''
  )
  // 获取登录用户信息
  await getUserInfo()
  //登录后转向修改
  redirectUrl(query.qrcode || '/index')
}

// 设置已经登录用户的会话状态
export function setUserState(userInfo) {
  if (userInfo.code == 0) {
    const data = userInfo.data
    localStorage.setItem('token', data.token)
    sessionStorage.setItem('token', data.token)
    localStorage.setItem(
      durationKey,
      new Date(userInfo.data.expire.replace(/-/g, '/')).getTime() - 1000 * 60 + ''
    )
  }
}

// 设置当前的城市
function getAreaCodeBack(cityCode, callback) {
  if (callback) callback(cityCode)
}
// 获取当前所在城市
export function getAreaCode(callback) {
  loadjs.ready('platFormSDK', {
    success: function () {
      eshimin.getCity({
        onResponse: function (res) {
          getAreaCodeBack(res.cityCode, callback)
        }
      })
    },
    error: function () {
      //默认值
      getAreaCodeBack('210200', callback)
    }
  })
}

// 分享功能
export function share(option) {
  loadjs.ready('platFormSDK', () => {
    eshimin.share(option)
  })
}
