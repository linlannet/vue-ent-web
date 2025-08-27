import baseAPI from '../baseAPI'
// 一级模块
class moduleInfo extends baseAPI{
    constructor(controller:string){
        super(`/api/app`,`/xiangcun${controller}`)
    }
}
// 子模块
let childrenModules = ['people', 'peoplehouse', 'things', 'publabel', 'nobindlabel', 'bindlabel', 'thingslog','scene', 'overall', 'taskcreate', 'taskext', 'taskdown', 'taskhandel', 'taskcreate', 'taskcheck', 'taskthingsproblem', 'taskinfo', 'taskthingsreport', 'taskscene', 'taskindex', 'house', 'housepeople']
let xiangCunModules = {}
childrenModules.forEach(item=>{
    xiangCunModules[item] = new moduleInfo(`/${item}`)
})
export default  xiangCunModules
