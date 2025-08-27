<template>
  <section class="dictionaryTree">
    <div v-show="isSel" style="padding: 0 24px;margin-bottom: 10px;">
      <el-select v-model="typeMode" placeholder="请选择" @change="typeModeChange">
        <el-option v-for="(item,index) in tpyePatternOption" :key="index" :label="item.name"
          :value="item.value"></el-option>
      </el-select>
    </div>
    <div v-show="isIpt" style="padding: 0 24px">
      <el-input size="small" suffix-icon="Search" placeholder="搜索字典名称" v-model="filterText" clearable>
      </el-input>
    </div>
    <div class="grid-content" v-show="isTag">
      <span class="span1">标签类型：</span>
      <el-select v-model="source" clearable filterable @change="getSource" :disabled="isTagSelect" placeholder="请选择">
        <el-option v-for="(item, index) in unitSourceOption" :key="index" :label="item.name"
          :value="item.value"></el-option>
      </el-select>
    </div>
    <el-tree :class="isSel ? 'tree2': 'tree1'" highlight-current node-key="id" :data="treeData" ref="gridTree"
      :props="defaultProps" :check-strictly="true" :filter-node-method="filterNode" :expand-on-click-node="false"
      :default-expand-all="defaulExpandAll" @node-click="handleNodeClick" :default-expanded-keys="expandDefault">
      <template #default="{ node, data }">
        <div class="custom-tree-node">
          <div class="sp">
            <img v-if="data.children && data.children.length > 0" style="width: 14px; height: 14px; margin-right: 5px"
              src="./img/folder.png" />
            <img v-else style="width: 14px; height: 14px; margin-right: 5px" src="./img/file.png" />
            <span class="sp">{{ node.label }}</span>
          </div>
        </div>
      </template>
    </el-tree>
  </section>
</template>
<script>
import REQ from '@/api/req'
export default {
  name: "dictionaryTree",
  // components:{},
  props: {
    isIpt: {
      type: Boolean,
      default: false,
    },
    isTagLeaf:{
      type: Boolean,
      default: false,
    },
    isTag: {
      type: Boolean,
      default: false,
    },
    isSel:{
      type: Boolean,
      default: false,
    },
    treeData: {
      type: Array,
      default: () => {
        return [];
      },
    },
    treeDefault: {
      type: Array,
      default: () => {
        return [];
      },
    },
    defaulExpandAll:{
      type: Boolean,
      default: true,
    },//是否默认展开子节点
  },
  data() {
    return {
      filterText: "",
      defaultProps: {
        children: "children",
        label: "label",
      },
      source: "",
      unitSourceOption: [],
      curren: "",
      expandDefault:[],
      typeMode:"",
      tpyePatternOption:[{
        name:"全部",
        value:""
      },{
        name:"平面",
        value:0
      },{
        name:"树形",
        value:1
      }],
      isTagSelect:true
    };
  },
  watch: {
    filterText(val) {
      this.$refs.gridTree.filter(val);
      this.$emit("handleFilterText", val);
    },
    treeDefault: {
      handler(val) {
        this.expandDefault = this.treeDefault
        this.$nextTick(() => {
              document.querySelector('.el-tree-node__content').click()
          })
      },
    },
    
    // 'treeDefault':function(newVal, oldVal) {
    //    if(newVal){
    //      this.expandDefault = newVal
    //      this.$nextTick(() => {
    //           document.querySelector('.el-tree-node__content').click()
    //       })
    //    }
    //  }
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      if (this.isTag == true) {
        if(this.$route.params.type){
          this.isTagSelect = true
        }else{
          this.isTagSelect = false
        }
        let params = {
          servCode: "3103",
          typeCode: "LBAL_TYPE",
          delFlag: "0",
          orderBy: "0",
        };
        APIB.getSasV1MemberEntry(params).then((res) => {
          if (res.code == 0) {
            this.unitSourceOption = res.data;
            if(this.$route.params.type){
              this.source = this.getDataShow(
                this.$route.params.type,
                this.unitSourceOption
              );
              this.getSource(this.source)
            }
          }
        });
      }
    },
    getDataShow(val, list) {
      for (let i = 0; i < list.length; i++) {
        if (val == list[i].value) {
          return list[i].value;
        }
      }
    },
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    handleNodeClick(data) {
      this.$emit("handleNodeClick", data);
    },
    getSource(val) {
      this.$emit("getSourceTree", val);
    },
    typeModeChange(val){
      this.$emit("typeModeChange", val);
    }
  },
  mounted () {
    // this.initData();
  }
};
</script>
<style lang="less" scoped>
.dictionaryTree {
  height: 100%;
  //选择框样式
  :deep(.el-select) {
      width: 100%;
      .el-input__inner {
        height: 30px;
        line-height: 30px;
        // width: 266.67px;
      }
      .el-input__suffix {
        .el-input__suffix-inner {
          .el-select__caret {
            line-height: 30px;
          }
        }
      }
    }
  //搜索框样式
  .grid-content {
    display: flex;
    align-items: center;
    // padding-bottom: 15px;
    padding: 0 24px 0 10px;
    // border-bottom: 1px dashed #E6E6E6;
    span {
      flex-shrink: 0;
      font-size: 14px;
      font-family: PingFang, PingFang-SC;
      color: #333333;
      line-height: 14px;
    }
    .span1 {
      min-width: 70px;
      text-align: right;
    }
    //输入框样式
    :deep(.el-input ){
      .el-input__inner {
        height: 30px;
      }
      //清空图标样式
      .el-input__icon {
        line-height: 30px;
      }
    }
    //选择框样式
    :deep(.el-select) {
      width: 100%;
      .el-input__inner {
        height: 30px;
        line-height: 30px;
      }
      .el-input__suffix {
        .el-input__suffix-inner {
          .el-select__caret {
            line-height: 30px;
          }
        }
      }
    }
    //日期选择样式
    :deep(.el-date-editor) {
      width: 100%;
    }
  }
  :deep( .el-tree-node__content) {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    color: #333;
  }
  .custom-tree-node {
    align-items: center;
    display: flex;
    width: 100%;
    .sp {
      align-items: center;
      display: flex;
    }
  }
  .tree1{
    padding-top: 15px; 
    height: calc(100% - 30px); 
    overflow-y: auto;
  }
  .tree2{
    padding-top: 15px; 
    overflow-y: auto;
    height: calc(100% - 60px);
  }
}
&::-webkit-scrollbar {
    /*滚动条整体样式*/
    width: 10px;
    /*高宽分别对应横竖滚动条的尺寸*/
    height: 1px;
    margin-right: 5px;
  }

  &::-webkit-scrollbar-thumb {
    /*滚动条里面小方块*/
    // -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
    background: #eef5ff;
    border-radius: 5px;
  }

  &::-webkit-scrollbar-track {
    /*滚动条里面轨道*/
    //  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
    background: #f9f9f9;
    border-radius: 5px;
  }
</style>