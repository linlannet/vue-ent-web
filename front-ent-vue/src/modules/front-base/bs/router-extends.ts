
import API from '../api'
import aes from '../utils/secret/aes'
import * as oAuth from '../utils/o-auth'
import { replaceUrl } from '../utils/base'
import { scanCode,setTitle } from '../utils/eshimin'
import { useSiteStore,useUserStore } from '../stores'

// 基础信息拦截
export function baseSetting(to){
    // 设置标题
    if (to.meta && to.meta.title) {
        setTitle(to.meta.title)
    }
    return true
}
// oauth 认证回调
export function authorize(to){
    const siteStore = useSiteStore()
    // 小程序登录入口
    if (to.name === 'authorize-wechat') {
        siteStore.setPlatForm('wechat')
        oAuth.authLoginWechat(to.query)
        return false
    }
    // oauth 认证回调
    else if (to.name === 'authorize') {
        oAuth.authLogin(to.query.code, (url) => {
            // 避免反复登录
            setTimeout(() => { sessionStorage.removeItem("authflag")}, 3000);
            window.currentApp.config.globalProperties.$router.replace(JSON.parse(url))
        })
        return false
    }
    return true
}
// oauth 认证回调
export function goAuthorize(to,next){
    const siteStore = useSiteStore()
    let flag = true
    // 静安旗舰店
    if(to.query['sh-token']){
        flag = false
        siteStore.setPlatForm('wioc_smy_api')
        oAuth.authLogin(to.query['sh-token'], () => {
            delete to.query['sh-token']
            next(to)
        })
    }else if(to.query.code){ // 兼容公众号
        oAuth.authLogin(to.query['code'], () => {
            delete to.query['code']
            next(to)
        })
        flag = false
    }else if (to.meta && to.meta.oAuth && !oAuth.checkUserStatus()) { // 过滤登录
        // 一网通办入口
        if (to.query.code) {
            oAuth.authLogin(to.query.code, () => {
                next()
            })
        }
        // 企业云
        else if(to.query['app-token']){
            siteStore.setPlatForm('qyy_user_account')
            oAuth.authLogin(to.query['app-token'], () => {
                next()
            })
        }
        // 企业云2
        else if(to.query.token) {
            siteStore.setPlatForm('qyywd_user_account')
            oAuth.authLogin(to.query.token, () => {
                if (to.name == 'xh-external' && to.query && to.query.xhex) {
                    replaceUrl(decodeURIComponent(to.query.xhex))
                } else{
                    next()
                }
            })
        }
        else {
            // 防止多次认证
            const keyName = 'authflag'
            const authFlag = sessionStorage.getItem(keyName)
            if (authFlag === keyName) {
                replaceUrl('/unAuthor')
                sessionStorage.removeItem(keyName)
            } else {
                sessionStorage.setItem(keyName, keyName)
                oAuth.goAuthorize(JSON.stringify({path: to.path,query: to.query}))
            }
        }
        flag = false
    }
    return flag
}

// oauth 过滤是否是工作人员
export function routerGoAuthorizeWork(to,next){
    const userStore = useUserStore()
    if (to.meta && to.meta.oAuthWork && userStore.userInfo.memberUserInfo && !userStore.userInfo.memberUserInfo.organId) {
        API.gateway.V2.getWorkUserInfo().then(res=>{
            userStore.setUserInfo(res.data)
            next()
        })
        return false
    }
    return true
}

// h5调用扫码后，返回对应的页面
export function routerScanCode(to){
    if(to.query.qrcode && to.query.qrcode == 'result'){
        return true
    }
    if(to.meta && to.meta.scancode ){
        scanCode((res)=>{
            // 二维码入口
            if(res.indexOf('/ioc-qrcode/') >= 0){
                replaceUrl(to.fullPath + window.atob(decodeURIComponent(res.split('/ioc-qrcode/')[1])) + '&qrcode=result')
            }else{
                location.replace(res)
            }
        })
        return false
    }
    return true
}
// 二维码解码(后期将移动该功能)
export function decode(to){
    if (to.name === 'de-qrcode') {
        const newUrl = window.atob(decodeURIComponent(to.params.qrcode))
        window.currentApp.config.globalProperties.$router.replace(newUrl)
        return false
    }
    return true
}
// 预置权限拦截
export function presetAuth(to,next){
    if(to.query.presetAuthType){
        const preType = to.query.presetAuthType
        API.common.getDynamicTotal(`/api/app/member/V2/presetAuth?type=${preType}`).then(res => {
            if (res.code == 0) {
                next()
            } else if (res.code == -1) {
                replaceUrl('/workbench/noAccess')
            }
        })
        return false
    }
    return true
}

// 第三方应用转向(不同区域用户角色)
export function trans2Apps(to,next){
    const userStore = useUserStore()
    if(to.query.areaCode){
        API.common.getMemberEntry({ servCode: 20006, id: to.query.areaCode }).then(res => {
            const userInfo = userStore.userInfo
            const tName = res.name
            userInfo.memberUserInfo.organId = to.query.areaCode
            userInfo.memberUserInfo.organName = tName
            userStore.setUserInfo(userInfo)
            if (to.meta && to.meta.extend && to.meta.link) {
                replaceUrl(`${to.meta.link}?code=${to.query.areaCode}&name=${tName}&token=`)
            } else {
                next()
            }
        })
        return false
    }
    return true
}

/* 加载站点信息 */
export function getSiteInfo (callback) {
    const siteStore = useSiteStore()
    if (siteStore.siteInfo) {
        callback()
    } else {
        API.plat.V2.platLogin().then(res => {
            // 站点未初始化
            if(res.code == '1202'){
                window.currentApp.config.globalProperties.$router.push('/initial')
            }else{
                setSiteInfo(res.data)
                callback()
            }
        })
    }
}

const setSiteInfo = function(siteInfo){
    const siteStore = useSiteStore()
    if(!siteInfo){
        return false
    }
    // 站点信息
    const appConfig = siteInfo.appConf.appConfJson
    // 站点信息（名称和图标修改）
    if(appConfig.WORK_SYS_INFO){
        try {
            appConfig.WORK_SYS_INFO = JSON.parse(appConfig.WORK_SYS_INFO) 
        } catch (error) { /* empty */ }
    } 
    if(!Array.isArray(appConfig.ENCRYPT_COLUMNS )){
        appConfig.ENCRYPT_COLUMNS = JSON.parse(appConfig.ENCRYPT_COLUMNS.toLowerCase())
        // 解密全局key
        appConfig.configINIDINID = aes.DecryptPrivate(appConfig.ENCRYPT_TEXT,window.atob('V29uZGVyczIwMjIwMTAxIQ'))
    }

    // encrypt ignore list 字符转成数组
    appConfig.CRYPT_NO_LIST = appConfig.CRYPT_NO_LIST.split(',')
    appConfig.CRYPT_LIST= appConfig.CRYPT_LIST.split(',')
    siteStore.setSiteInfo(siteInfo)
}