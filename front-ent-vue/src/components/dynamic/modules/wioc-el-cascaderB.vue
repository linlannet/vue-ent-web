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
      :disabled="$route.name=='informationMangeEdit' || $route.name == 'informationMangeModify'"
    ></el-cascader>
  </section>
</template>

<script>
import API from '@/modules/front-base/api/index';
import REQ from '@/api/req'
export default {
  name: "wioc-el-cascader",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请选择"
    },
    modelValue: {
      // default: ""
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
      cascaderValue: "",
      cascaderProps: {
        checkStrictly: true, //每一级都可以选择，小圆圈
        label: "name",
        value: "id",
        lazy: true,
        lazyLoad: this.lazyLoad
      },
      siteId: "",
      entId: "",
      resolve:{},
      node:{},
    };
  },
  created() {
    if (this.modelValue) {
      // 解决数值类型不能split,以为级联选择器传的参数必须为数值类型
      let valueUp = [];
      let str = this.modelValue;
      if (typeof str !== "string") {
        str = str.toString().split(",");
      }
      str.forEach((item) => {
        valueUp.push(Number(item));
      });
      this.cascaderValue = valueUp;
    }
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
    lazyLoad(node, resolve) {
      this.node = node
      this.resolve = resolve
      this.levelChange(node, resolve);
    },

    levelChange(node, resolve) {
      //如果展开第一级节点，从后台加载一级节点列表
      if (node.level == 0) {
        this.loadfirstnode(resolve);
      }
      //如果展开其他级节点，动态从后台加载下一级节点列表
      if (node.level >= 1) {
        this.loadchildnode(node, resolve);
      }
    },

    //加载第一级节点
    async loadfirstnode(resolve) {
      let params = {
        servCode: 23624,
        siteId: this.siteId,
        actionType: 10,
        entId: this.entId,
        parentId: this.modelValue[0],
        pid: this.modelValue[0],//新版，旧版字段不同，先传两个进行兼容处理
      };
      // let url = '/api/app/entry/channel/channel/tree/list'
      let url = 'api/app/entry/scene/channel/getChannelTreeList'
      const res = await REQ.getUrlEntry(params,url);
      let arr = [];
      if(res.data){
        res.data.forEach((item) => {
          if (item.parentChannelList.rgt == item.parentChannelList.lft + 1) {
            item.parentChannelList.isLeaf = true;
          } else {
            item.parentChannelList.isLeaf = false;
          }
          arr.push(item.parentChannelList);
        });
      }
      return resolve(arr);
    },

    //加载节点的子节点集合
    async loadchildnode(node, resolve) {
      let params = {
        servCode: 23624,
        siteId: this.siteId,
        actionType: 10,
        entId: this.entId,
        parentId: node.data.id,
        pid: node.data.id,//新版，旧版字段不同，先传两个进行兼容处理
      };
      // let url = '/api/app/entry/channel/channel/tree/list'
      let url = 'api/app/entry/scene/channel/getChannelTreeList'
      const res = await REQ.getUrlEntry(params,url);
      let arr = [];
      if(res.data){
        res.data.forEach((item) => {
          item.sasChannelList.forEach((subItem) => {
            if (subItem.rgt == subItem.lft + 1) {
              subItem.isLeaf = true;
            } else {
              subItem.isLeaf = false;
            }
            arr.push(subItem);
          });
        });
      }
      return resolve(arr);
    },
    // 级联选择相关事件
    handleChange(value) {
      let changeData = this.$refs.myCascader.getCheckedNodes()[0].data;
      this.cascaderValue = changeData.id;
      this.$refs.myCascader.dropDownVisible = false;
    }
  },
  watch: {
    cascaderValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.cascaderValue = val;
    },
    entIdValue(val){
      this.entId = val
      this.$refs.myCascader.panel.lazyLoad()
    }
  }
};
</script>
