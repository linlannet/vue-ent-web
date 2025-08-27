import { AxiosRequestConfig } from 'axios'
import request from './http'
class baseAPI {
    baseUrl:string;
    modelName:string;
    constructor(baseUrl: string,modelName: string){
        this.baseUrl = baseUrl
        this.modelName = modelName
    }
    // 基础变量与方法
    requestBase(url: string,method: string,opts: AxiosRequestConfig<any>){
        // 根据请求类型处理 api 路径
        return request({
            url: url,
            method: method,
            ...opts
        })
    }
    getEntry(url: string,params: any) {
        return this.requestBase(`${this.baseUrl}/entry${this.modelName}${url}`,'get',{params: params})
    }
    postEntry(url: any,data: any) {
        return this.requestBase(`${this.baseUrl}/op${this.modelName}${url}`,'post',{data: data})
    }
    // 模块的标准方法
    saveInfo(data: any) {
        return this.postEntry('/10/0',data)
    }
    deleteInfo(id: any){
        return this.postEntry(`/40/${id}`,{})
    }
    updateInfo(id: any,data: any){
        return this.postEntry(`/20/${id}`,data)
    }
    getInfo(id:any,params: any) {
        let type = this.filterParams(params)
        return this.getEntry(`/${id}/${type}`,params)
    }
    getList(params: any) {
        let type= this.filterParams(params)
        return this.getEntry(`/page/${type}`,params)
    }
    // 参数过滤(根据业务需求处理)
    filterParams(params:any){
        let type= 1
        if(params && params.type){
            type = params.type
            delete params.type
        }
        return type
    }
}
export default  baseAPI
