import baseAPI from '../baseAPI'
// 一级模块
class globalInfo extends baseAPI{
    constructor(controller:string){
        super(`/api/app`,`/global${controller}`)
    }
}
// 子模块
let childrenModules = ['app','user','configparts','configwhole','dictype','dictionary','domain','ftp','label','langs','organ','sertype','resclass','country','xzqh','areatype']
let globalModules = {}
childrenModules.forEach(item=>{
    globalModules[item] = new globalInfo(`/${item}`)
})
export default  globalModules
