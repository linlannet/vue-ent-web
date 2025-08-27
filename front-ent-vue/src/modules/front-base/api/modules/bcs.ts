import requestModule from '../request-module-url'
import base from '../base'

let requestUrl = function(actionName,type){
    return requestModule("bcs",actionName,type)
}
// ngs 模块
export default {
    requestUrl,
    ...base,
}
