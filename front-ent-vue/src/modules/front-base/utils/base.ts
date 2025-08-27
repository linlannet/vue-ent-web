import { useComStore,useUserStore } from '../stores'
import API from '../api'

// 本站点提供给第三方token值
let getAccessToken = function(go){
    API.sas.getMemberEntry({servCode:2226}).then(res=>{
        go(res.data)
    })
}
let openCityService = function(code){
    let codeService = SITE_CONFIG['app-city-list'][code]
    if(codeService){
        let platNums = localStorage.getItem("pubRange")
        let serviceUrl = codeService[platNums]
        if(serviceUrl){
            switch(platNums){
                case "16":
                    location.href = serviceUrl
                    break;
                case "32":
                    wx.miniProgram.navigateTo({ url: serviceUrl})
                    break;
                case "64":
                    my.navigateTo({ url: serviceUrl})
                    break;
            }
        }
    }
}
let getRealNameAccessToken = function(go,vueObj){
    let userStore = useUserStore()
    let memberInfo = userStore.userInfo.memberUserInfo
    if((!memberInfo.idNum || memberInfo.idNum == null)||memberInfo.mobile == null){
        vueObj.$dialog({
            cancelBtnTxt:"我知道了",
            noOkBtn:true,
            title:'提示',
            customClass:'applist',
            onCancelBtn(event) {
                wx.miniProgram.navigateTo({url: '/pages/index/index'})
                return false;  
            },
            content: `该应用需要实名认证通过才可以使用，请先通过汇治理-个人中心-我的中心-实名认证模块，完成实名认证后再使用。`
        });
    }else{
        getAccessToken(go)
    }
}
// 获取汇治理的 token
let getHZLToken = function(go){
    API.user.getTxUserToken().then(res=>{
        go(res.data)
    })
}
// 获取汇治理的 token -- 预约
let getHZLYYToken = function(go,vueObj){
    API.sas.MemberOp({servCode:'3908'}).then(res=>{
        if(res.code == 0){
            go(res.data)
        }else{
            vueObj.$dialog({
                cancelBtnTxt:"我知道了",
                noOkBtn:true,
                title:'提示',
                customClass:'applist',
                content: `您暂时不在服务的企业名单内，若需开通相关业务预约功能，请向徐汇区人才服务中心提出申请。`
            });
        }
        
    })
}
// 获取汇治理的 token -- 一网通办
let getXLYWTB = function(go){
    API.user.getUserBaseInfo(1,1).then(res=>{
        go(res.data)
    })
}

let _BaseUrl = function(url,linkCall){
    if(!url){
        return false
    }
    let vueObj = window.currentApp.config.globalProperties;
    let tUrl = url.toLowerCase()
    // 外部 http 外链
    if(tUrl.startsWith("http") || tUrl.startsWith('/sh/')){
        linkCall(url)
    }
    // 市民云内部应用
    else if(tUrl.startsWith("!eshimin_showSearchResult://".toLocaleLowerCase())){
        if(SITE_CONFIG.systemInfo.isAndroid){
 
            var query = url.replace("!eshimin_showSearchResult://","")
            var vars = query.split("&")
            var tempObj = {}
            for (var i=0;i<vars.length;i++) {
                var pair = vars[i].split("=")
                tempObj[pair[0]] = pair[1] ? pair[1]:""
            }
            var getKeyVal = function(key){
                if(tempObj[key]){
                    return tempObj[key]
                }else{
                    return ""
                }
            }
            SmyJavaScriptClient.showSearchResult(getKeyVal("keyword"), getKeyVal("commercialKeyword"), getKeyVal("serverCode"), getKeyVal("communityCode"), getKeyVal("distance"), getKeyVal("title"))
        }else if(SITE_CONFIG.systemInfo.isIOS){
            linkCall(url)
        }
    }
    // 外部第三方应用
    else if(tUrl.startsWith("!external_")){
        getAccessToken((res)=>{
            linkCall(url.replace("!external_",'') + res.token)
        })
    }
    // 外部第三方应用(realname)
    else if(tUrl.startsWith("!real_external_")){
        getRealNameAccessToken((res)=>{
            linkCall(url.replace("!real_external_",'') + res.token)
        },vueObj)
    }

    // 外部第三方应用(汇治理)
    else if(tUrl.startsWith("!hzl_external_")){
        getHZLToken((res)=>{
            linkCall(url.replace("!hzl_external_",'') + res.token)
        })
    }
   
    // 外部第三方应用(汇治理)
    else if(tUrl.startsWith("!xhywtb_external_")){
        getXLYWTB((res)=>{
            url =  url.replace("!xhywtb_external_",'').replace("@phone",res.mobile).replace("@idcard",res.idNum)
            location.href = url
        })
    }
    // 汇治理--预约
    else if(tUrl.startsWith("!xhyy_external_")){
        getHZLYYToken((res)=>{
            url =  url.replace("!xhyy_external_",'')
            location.href = url
        },vueObj)
    }
    // 小程序跳转
    else if(tUrl.startsWith("miniprogram://")){
        url =  url.replace("miniprogram:/",'')
        wx.miniProgram.navigateTo({url: url})
    }
    // 市级服务
    else if(tUrl.startsWith("appservice://")){
        url =  url.replace("appservice://",'')
        openCityService(url)
    }
    else{
        vueObj.$router.push(url)
    }
}
let redirectBaseUrl = function(url){
    _BaseUrl(url,(goUrl)=>{
        setTimeout(() => {
            location.href = goUrl
        }, 200);
    })
}
export function replaceUrl(url){
    _BaseUrl(url,(goUrl)=>{
        setTimeout(() => {
            location.replace(goUrl)
        }, 200);
    })
}
// 获取街道外链地址
export function getStreetLinkUrl(id){
    let comStore = useComStore()
    let appCode = comStore.PRO_Code
    return `/sh/app/${appCode}/page?entId=${id}`
}
// 平台统一转向方式调整
export function redirectUrl(url){
    redirectBaseUrl(url)
}


export function redirectObject(item){
    let globalApp = window.currentApp.config.globalProperties
    switch(item.ctypeId){
        case 50:
            globalApp.$dialog({
                okBtnTxt:"我知道了",
                noCancelBtn:true,
                title:'提示',
                customClass:'applist',
                content: `该功能由"${item.author}"开发，点击确定进入`,
                onOkBtn:()=>{
                    redirectBaseUrl(item.url)
                }
            });
            break;
        case 51:
            globalApp.$dialog({
                cancelBtnTxt:"我知道了",
                noOkBtn:true,
                title:'提示',
                customClass:'applist',
                content: `该功能暂未开通,计划于${item.publishTime}开通`
            });
            break;
        case 52:
            globalApp.$router.push('/sh/enterImpower/' + item.id)
            break;
        default:
            redirectBaseUrl(item.url)
            break;
    }
}