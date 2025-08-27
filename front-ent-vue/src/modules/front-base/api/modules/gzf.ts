import requestModule from '../request-module-url'
import base from '../base'

let requestUrl = function(actionName,type){
    return requestModule("gzf",actionName,type)
}
// ngs 模块
export default {
    requestUrl,
    ...base,
}
