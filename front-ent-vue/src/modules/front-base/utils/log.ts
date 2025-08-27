
import { useSiteStore } from '../stores'
let uWebLog = function(collections){
    loadjs.ready("wioclog",()=>{
        _wioc(collections)
    })
}
// 获取终端的前缀
let getTerminalPrefix = function(){
    let preFixRelation = {
        "weixinmini":"微信小程序",
        "weixinmp":"微信公众号",
        "alipaymini":"支付宝小程序",
        "alipayfuwu":"支付宝生活号",
    }
    let preFix = preFixRelation[useSiteStore().platForm]
    if(!preFix) preFix = 'APP'

    return `${preFix}-`
}
let baseLogAPIRecored = function(response){
    // 未启用不记录
    if(!SITE_CONFIG['logEnable'] ){
        return false
    }
    let config = response.config
    if(!config){
      return false
    }
    let data = response.data
    let preFix = getTerminalPrefix()
    let url = config.url
    if(url.indexOf('api/pub/sas/V1/entIndexInfo') > -1){
        let baseInfo = data.organBaseInfo
        let eventName = '街镇旗舰店'
        // 日志埋点 访问旗舰店
        if(baseInfo.id == baseInfo.baseAreaId){
            eventName = '区旗舰店'
        }
        uWebLog(['_trackEvent', preFix + eventName, '访问旗舰店',  `${baseInfo.entName}（${baseInfo.id}）`])
        
    }
    else if(url.indexOf('api/app/member/V2/appUserInfo') > -1){
        let userInfo = data.memberUserInfo
        _wioc('user.set',userInfo.id)
    }
    else if(url.indexOf('api/pub/sas/V1/op') > -1){
        let postData = JSON.parse(config.data)
        if(postData.servCode == 1038 && postData.type == "organ" ) {
            let jsonData = JSON.parse(postData.json)
            // 关注
            if(postData.actionType == "follow"){
                if(jsonData.subType == 1){
                    // 日志埋点 取消关注
                    uWebLog(['_trackEvent', preFix + '区旗舰店', '取消关注', `${document.title}（${jsonData.id}）`])
                }else{
                    // 日志埋点 关注
                    uWebLog(['_trackEvent', preFix + '区旗舰店', '关注', `${document.title}（${jsonData.id}）`])

                }
            }
            // 点赞
            if(postData.actionType == "up"){
              uWebLog(['_trackEvent', preFix + '区旗舰店', '点赞', `${document.title}（${jsonData.id}）`])
            }
        }
    }else if(url.indexOf('api/pub/cms/V1/entry') > -1){
        let params = config.params
        if(params.servCode == 1021){
            let info = data
            // 日志埋点 软文访问(news、mater)
            uWebLog(['_trackEvent', document.title, '访问软文', `${info.title}（${info.id}）`])
        }
    }
}
// 通过api 请求进行埋点
export function logAPIRecored(response){
    try{
        baseLogAPIRecored(response)
    }catch(e){
        console.log(e)
    }
}
// 通过用户点击应用埋点
export function logPageRecored(item){
    // 未启用不记录
    if(!SITE_CONFIG['logEnable'] ){
        return false
    }
    uWebLog(['_trackEvent', document.title,'访问应用', `${item.name}（${item.id}）`])
}