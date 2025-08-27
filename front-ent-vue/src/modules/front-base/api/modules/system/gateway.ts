import baseAPI from '../../baseAPI'
import { encrypt } from '../../../utils/secret/encrypt'
// 一级模块
class gateway extends baseAPI{
    constructor(controller:string){
        super(`/api/app`,`/gateway${controller}`)
    }
    login(data){
        return this.requestBase(`${this.baseUrl}${this.modelName}/login`,'post',{data:data})
    }
    getWorkUserInfo(){
        return this.requestBase(`${this.baseUrl}${this.modelName}/workUserInfo`,'get',{})
    }
    getWorkBaseInfo(params){
        return this.requestBase(`${this.baseUrl}${this.modelName}/workBaseInfo`,'get',{params:params})
    }
    getWorkUserPower(params){
        return this.requestBase(`${this.baseUrl}${this.modelName}/workUserPower`,'get',{params:params})
    }
    getAppUserPosition(groupId:string){
        let params ={
            type:1,
            groupId:groupId
        }
        return this.requestBase(`${this.baseUrl}${this.modelName}/appUserPosition`,'get',{params:params})
    } 
    getAppIndexInfo(params){
        return this.requestBase(`${this.baseUrl}${this.modelName}/appIndexInfo`,'get',params)
    }
    getWorkIndexBase(actionType,params){
        const nParams = Object.assign({},params,{
            type:0,
            actionType:actionType
        })
        return this.getAppIndexInfo({
            url: '/api/app/gateway/V2/appIndexInfo',
            method: 'get',
            params: nParams
        })
    }
    getMenusLifebox(params){
        const actionType = localStorage.loginDefaultRole || 20
        const nParams = Object.assign({},params,{
            type:0,
            actionType:actionType
        })
        return this.getAppIndexInfo({
            url: '/api/app/entry/lifebox/console',
            method: 'get',
            params: nParams
        })
    }
    
    getMenus(params:any) {
        let loginDefaultRole = localStorage.loginDefaultRole || 20
        return this.getWorkIndexBase(loginDefaultRole,params)
    }
    modifyPwd(data){
        data.oldPassword = encrypt(data.oldPassword)
        data.password = encrypt(data.password)
        return this.requestBase(`${this.baseUrl}${this.modelName}/modifyPwd`,'post',{data:data})
    }
    modifyUserInfo(data){
        return this.requestBase(`${this.baseUrl}${this.modelName}/modifyUserInfo`,'post',{data:data})
    }
}
// 子模块
let childrenModules = ['V2']
let globalModules = {}
childrenModules.forEach(item=>{
    globalModules[item] = new gateway(`/${item}`)
})
export default  globalModules