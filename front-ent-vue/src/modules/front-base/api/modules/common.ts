import request from '../http'
import axios from 'axios'

// 用户登录
export default {
    // 获取站点基础信息
    getBaseInfo() {
        let token =  window.SITE_CONFIG.appSite
        const nonce = "123456789abcdefg";
        const timeStamp = Date.parse(new Date())/ 1000;
        const accountId = token;
        
        const str = timeStamp+token+nonce+","+accountId+",,,"+timeStamp;
        const sign = CryptoJS.SHA256(str).toString().toUpperCase();
        
        return request({
            url: '/platLogin',
            method: 'POST',
            headers: {
                "Content-Type":"application/json",
                "token": token,
                "x-ll-uid":token,
                "x-ll-timestamp":timeStamp,
                "x-ll-signature": sign,
                "x-ll-nonce":nonce,
                "ll-account-id": accountId
            }
        })
    },

    // 统一保存数据方法
    saveDataInfo: function (params) {
        return request({
            url: '/api/app/member/op',
            method: 'post',
            data: params
        })
    },
    // 统一上传附件
    uploadFile: function (file) {
        let data = new FormData()
        data.append("file", file)
        return request({
            url: SITE_CONFIG.fileUploadUrl,
            method: 'post',
            data: data,
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
    },
    getJSON: function (url) {
        return request({
            url: url,
            method: 'get'
        })
    },
    getDynamicTotal: function (url) {
        return this.getJSON(url)
    },
    // 统一获取数据方法
    getDataInfo: function (params, cancelObj) {
        let APIList = {
            "ioc-admin-www": {
                url: "/api/app/member/entry",
                method: "get"
            },
            "ioc-web-www": {
                url: "/api/pub/cms/V1/entry",
                method: "get"
            },
            "ioc-app-cms": {
                url: "/api/app/member/cms/V1/entry",
                method: "get"
            }
        }
        // 取key
        let apiKey = params.APIType
        if (!apiKey) {
            apiKey = "ioc-admin-www"
        }
        let apiItem = APIList[apiKey]
        let reqParams = {
            url: apiItem.url,
            method: apiItem.method,
            cancelToken: new axios.CancelToken(function executor(c) { // 设置 cancel token
                cancelObj.apiSource = c;
            }),
            params:{},
            data:{}
        }
        delete params["APIType"]
        // request 修改
        if (apiItem.method === "get") {
            reqParams.params = params
        } else {
            reqParams.data = params
        }

        return request(reqParams)
    },

    //修改用户基本信息
    modifyUserInfo: function (params) {
        return request({
            url: '/api/app/member/V2/modifyUserInfo',
            method: 'post',
            data: params
        })
    },
    //选择网格
    getAddressV1Entry: function (params) {
        return request({
            url: '/api/pub/address/V1/entry',
            method: 'get',
            params: params
        })
    },


   /**
     * 工作首页信息刷新
     *
     * @param params type 0:组 1:端方式 2:城市地域方式
     *               actionType：0默认，10业务应用，20运营运维，30租户机构用户
     *               accountId：40:市民云 41:政务微信 42:微信 43:支付宝
     *               areaId：城市代码，310000，110000
     *               groupId:分组ID
     *               positionId:岗位ID
     * @return
     */
    // 业务应用的菜单
    getWorkIndexBiz: function (params:any) {
        return this.getWorkIndexBase(10,params)
    },
    // 运营运维的菜单
    getWorkIndexOperation: function (params:any) {
        return this.getWorkIndexBase(20,params)
    },
    // 租赁用户的菜单
    getWorkIndexEnt: function (params:any) {
        return this.getWorkIndexBase(30,params)
    },
    getWorkIndexBase:function(actionType:any,params:any){
        let nParams = Object.assign({},params,{
            type:0,
            actionType:actionType
        })
        return request({
            url: '/api/app/gateway/V2/appIndexInfo',
            method: 'get',
            params: nParams
        })
    },
    getMenus: function (params:any) {
        let loginDefaultRole = localStorage.loginDefaultRole
        switch(loginDefaultRole){
            case "10":
                return this.getWorkIndexBiz(params)
            case "20":
                return this.getWorkIndexOperation(params)
            case "30":
                return this.getWorkIndexEnt(params)
            default:
                return this.getWorkIndexOperation(params)
        }

    },
    // 换取运营平台 token
    getSsbsmySession(params) {
        return request({
            url: '/api/app/member/V2/getSsbsmySession',
            method: 'get',
            params: params
        })
    }
}





