<template>
  <section class="wioc-el-cascader">
    <el-cascader
      :size="size"
      ref="myCascader"
      v-model="cascaderValue"
      :props="cascaderProps"
      :placeholder="placeholder"
      @change="handleChange"
      style="width: 100%"
    ></el-cascader>
  </section>
</template>

<script>
import API from '@/modules/front-base/api/index'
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
      entId: ""
    }
  },
  created() {
    this.getCheckedNodes()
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
  },
  methods: {
    // 级联选择（父栏目id）
    async lazyLoad(node, resolve) {
      let pid = node.level == 0 ? 0: node.data.value
      let params = {
        servCode: 23628,
        siteId: this.siteId,
        pid: pid,
        page:1,
        limit:100,
        orderBy:1
      };
      const res = await API.cms.getMemberEntry(params);
      let nodes = this.getNodeList(res)
      resolve(nodes)
    },
    async getCheckedNodes() {
      let params = {
        servCode: 23644,
        id:this.modelValue
      };
      const res = await API.cms.getMemberEntry(params)
      if(res.code == 0 && res.data){
        this.cascaderValue = res.data.map(item=>item.cmsKey)
      }
    },
    getNodeList(res){
      return res.data.map((item) =>{return {
                  value: item.pentity.cmsKey,
                  label: item.pentity.cmsValue,
                  leaf: item.clist && item.clist.length == 0
                }} )        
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
      this.cascaderValue = val;
    }
  }
}
</script>