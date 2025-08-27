import { defineStore } from 'pinia'

export const useSiteStore = defineStore( {
  id:"site",
  // 为了完整类型推理，推荐使用箭头函数
  state: () => {
    return {
        // 所有这些属性都将自动推断出它们的类型
        siteInfo:null,
        platForm:localStorage.getItem("platForm") || '',
        areaReg:'',
        axios:{
          request:null,
          response:null
        }
    }
  },
  actions: {
    setSiteInfo:function(siteInfo:any){
      this.siteInfo = siteInfo
	  },
    setPlatForm:function(platForm:string){
      this.platForm = platForm
    },
    setAreaReg:function(areaCode:string){
      this.areaReg = areaCode
    }
  },
  persist: {
    enabled: true , // 这个配置代表存储生效，而且是整个store都存储
    strategies: [
      { storage: sessionStorage, paths: ["siteInfo"] },
      { storage: localStorage, paths: ["platForm","areaReg"] }
    ]
  }
})
