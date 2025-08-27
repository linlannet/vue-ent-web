import request from './http'

export default {
    // 基础变量与方法
    getEntry(url,params) {
        return request({
            url: url,
            method: 'get',
            params: params
        })
    },
    postEntry(url,params) {
        return request({
            url: url,
            method: 'post',
            data: params
        })
    },
    // 扩展方法
    getMemberEntry(params) {
        return this.getEntry(this.requestUrl('entry'),params)
    },
    getPubEntry(params) {
        return this.getEntry(this.requestUrl('entry','pub'),params)
    },
    MemberOp(params) {
        return this.postEntry(this.requestUrl('op'),params)
    },
    PubOp(params) {
        return this.postEntry(this.requestUrl('op','pub'),params)
    }
}