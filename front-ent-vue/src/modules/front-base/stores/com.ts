import { defineStore } from 'pinia'

export const useComStore = defineStore( {
  id:"com",
  // 为了完整类型推理，推荐使用箭头函数
  state: () => {
    return {
        // 所有这些属性都将自动推断出它们的类型
        PRO_Code: "xh",          // 平台信息
        areaCode: '310104',
    }
  },
  actions: {
    setAreaCode:function(areaCode:any){
      this.areaCode = areaCode
	  },
    setProCode:function(PRO_Code:string){
      this.PRO_Code = PRO_Code
    }
  },
  persist: {
    enabled: true , // 这个配置代表存储生效，而且是整个store都存储
    strategies: [
      { storage: localStorage, paths: ["PRO_Code", "areaCode"] },
    ]
  }
})
