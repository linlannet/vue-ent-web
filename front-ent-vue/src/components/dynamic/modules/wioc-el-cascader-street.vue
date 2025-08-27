<template>
  <section class="wioc-el-cascader">
    <el-cascader :size="size" ref="myCascader" v-model="cascaderValue" :props="cascaderProps" :placeholder="placeholder"
      @change="handleChange" style="width: 100%" :options="streetList" :show-all-levels="false"></el-cascader>
  </section>
</template>

<script>
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'
export default {
  name: "wioc-el-cascader-type",
  props: {
    placeholder: {
      type: String,
      default: "请选择"
    },
    modelValue: {
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ""
    },
    siteIdValue: {},
    entIdValue: {}
  },
  data() {
    return {
      cascaderValue: [],
      cascaderProps: {
        checkStrictly: true, //每一级都可以选择，小圆圈
        lazy: true,
        lazyLoad: this.lazyLoad
      },
      siteId: "",
      entId: "",

      streetList:[],
    }
  },
  created() {
    if (this.siteIdValue) {
      this.siteId = this.siteIdValue;
    } else {
      this.siteId = this.$parent.$parent.$parent.$parent.$parent.$parent.siteId;
    }
    if (this.entIdValue) {
      this.entId = this.entIdValue;
    } else {
      this.entId = this.$parent.$parent.$parent.$parent.$parent.$parent.entId;
    }
    if(this.modelValue){
      this.cascaderValue = [this.modelValue]
    }
    this.getStreetList()
    this.getCheckedNodes()
  },
  methods: {
    // 级联选择（父栏目id）
    async lazyLoad(node, resolve) {
      if (node.value != null && node.value != '') {
        let params = {
          servCode: "22190",
          orderBy: 5,
          status: 1,
          baseAreaId: node.value,
          groupLevel: 9,
          page: 1,
          limit: 999,
        }
        let numReg = /^[0-9]+$/
        //全数字，如，310000,地域机构，传groupLevel
        if (numReg.test(node.value)) {
          params.groupLevel = node.value.length + 3
          if (node.level == 1) {
            let stringV = node.value.toString();
            if (stringV.length == 6 && stringV.substring(4, 6) == '00') {
              params.groupLevel = 6
            }
          }
        }

        REQ.getUrlEntry(params, '/api/app/member/sas/V3/entry').then(res => {
          if (res && res.code == 0) {
            let nodes = res.data.list.map(item => {
              let obj = {};
              if (node.level >= 3) {
                obj.leaf = true//控制是否还有下一级，true为无
                obj.label = item.entName
                obj.value = item.id
              } else {
                obj.leaf = false
                obj.label = item.entName
                obj.value = item.id
              }
              return obj;
            })
            // 通过调用resolve将子节点数据返回，通知组件数据加载完成
            resolve(nodes);
          }
        })
      }
    },
    async getCheckedNodes() {
      if(!this.modelValue){
        return false
      }
      let params = {
        servCode: 22237,
        id: this.modelValue
      };
      const res = await API.cms.getMemberEntry(params)
      if (res.code == 0 && res.data) {
        this.cascaderValue = res.data.map(item => item.cmsKey)
      }
    },
    async getStreetList(){
      let entParams = {
        siteId:this.siteId
      }//为了限制，站点与渠道是一个区
      let params = {
        servCode: 22190,
        organId: this.entId ? this.entId : JSON.parse(sessionStorage.getItem("deaultUserRole")).organId,
        status: 1,
        orderBy: 5,
        page:1,
        limit:99,
      };
      const res = await APIBS.getEntlist(entParams)
      // 渠道默认值
      if (res.code == 0 && res.data.length > 0) {
        let organId = ''
        let organIdData = []
        res.data.forEach(item=>{
          organIdData.push(item.organId)
        })
        organId = organIdData.join(',')
        params.organId = organId
      }
      const result = await REQ.getUrlEntry(params, '/api/app/member/sas/V3/entry');
      if (result.code == 0) {
        this.streetList = result.data.list.map((item) => {
          return {
            label: item.entName,
            value: item.id
          }
        })
        return true
      } else {
        this.$message({
          message: "获取数据失败！",
          type: "error"
        });
      }
    },
    // 级联选择相关事件
    handleChange() {
      let changeData = this.$refs.myCascader.getCheckedNodes()[0].data;
      this.$emit("update:modelValue", changeData.value);
      this.$refs.myCascader.dropDownVisible = false;
    }
  },
  watch: {
    modelValue(val) {
      // this.cascaderValue = val;
      if(val == ''){
        this.cascaderValue = ''
      }
    },
  }
}
</script>