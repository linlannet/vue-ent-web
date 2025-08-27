import requestModule from '../request-module-url'
import request from '../http'
import base from '../base'

const requestUrl = function(actionName,type){
    return requestModule("sas",actionName,type)
}
// sas 模块
export default {
    requestUrl,
    ...base,
    // 获取站点配置
    getPubEntIndexInfo: function(params) {
        const tParams = Object.assign({orderBy:2},params)
        return request({
            url: requestUrl('sheQuEntIndexInfo',"pub"),
            method: 'get',
            params: tParams
        })
    },
    // 保存日志
    setPubLogs: function(params) {
        return request({
            url: requestUrl('saveOpLogs',"pub"),
            method: 'post',
            data: params
        })
    }
}
