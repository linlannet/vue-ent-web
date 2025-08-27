<template>
  <section class="levelTree">
    <el-dialog
      v-model="isVisible"
      :close-on-click-modal="false"
      width="30%"
      @close="cancelOrganTree"
      top="24px"
    >
      <div slot="title" class="titleDialog">
        <div class="titleText1">{{ treeTitle }}</div>
      </div>
      <div
        class="dialog-body"
        style="height: 250px; overflow-y: auto"
        v-loading="loading"
      >
        <div class="search">
          <el-input
            
            v-model="keyWords"
            placeholder="请输入"
            clearable
          ></el-input>
          <el-button
            style="margin-left: 8px"
            type="primary"
            color="#046BCA"
            @click="handleTreeFilter"
            >查 询</el-button
          >
        </div>
        <el-tree
          :check-strictly="true"
          ref="gridTree"
          :data="levelTreeData"
          node-key="label"
          :props="defaultProps"
          @node-click="handleNodeClick"
          @check-change="handleCheckChange"
          @check="handleCheck"
          :filter-node-method="filterNode"
          :current-node-key="curren"
          highlight-current
          :expand-on-click-node="false"
          :default-expand-all="true"
        >
        <template v-slot="{ node, data }">
          <div class="custom-tree-node" >
            <div class="sp">
              <img
                v-if="data.children == '' && data.children.length > 0"
                style="width: 14px; height: 14px; margin-right: 5px"
                src="./img/folder.png"
              />
              <img
                v-else
                style="width: 14px; height: 14px; margin-right: 5px"
                src="./img/file.png"
              />
              <span class="sp">{{ node.label }}</span>
            </div>
          </div>
        </template>
        </el-tree>
      </div>
      <div class="dialogButton" slot="footer">
        <el-button  @click="cancelOrganTree">取消</el-button>
        <el-button  type="primary" @click="submit" color="#046BCA">确定</el-button>
      </div>
    </el-dialog>
  </section>
</template>
<script>
export default {
  name: "levelTree",
  props: {
    treeTitle: {
      type: String,
      default: "父节点",
    },
    organTreeVisible: {
      type: Boolean,
      default: false,
    },
    organTreeDefault: {
      type: Array,
      default: () => {
        return [];
      },
    },
    levelTreeData: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  
  data() {
    return {
      keyWords: "", //搜索关键字
      defaultProps: {
        children: "children",
        label: "label",
      },
      loading: false,
      curren: "",
    };
  },
  computed: {
        isVisible: {
            set(val) {
                this.$emit("update:organTreeVisible", val)
            },
            get() {
                return this.organTreeVisible
            },
        }
    },
  watch: {
    levelTreeData: {
      handler(val) {
        if (this.organTreeVisible == true) {
          this.init();
        } else {
          this.$refs.gridTree.setCheckedNodes([]);
        }
      },
    },
    organTreeDefault: {
      handler(val) {
        if (this.organTreeVisible == true) {
          this.init();
        } else {
          this.$refs.gridTree.setCurrentKey([]);
        }
      },
    },
  },
  created() {},
  methods: {
    
    //搜索
    handleTreeFilter() {
      this.$refs.gridTree.filter(this.keyWords);
    },
    //节点点击时的回调
    handleNodeClick(data) {
      this.$emit("handleNodeorganTreeClick", data);
    },
    //节点选中状态发生变化时的回调
    handleCheckChange(data, checked, indeterminate) {},
    //当复选框被点击的时候触发
    handleCheck(curr, allData) {
      this.$refs.gridTree.setCheckedNodes([curr]);
    },
    init() {
      this.keyWords = "";
      if (this.organTreeDefault.length > 0) {
        this.curren = this.organTreeDefault[0].label;
        this.$refs.gridTree.setCurrentKey(this.curren);
      }
    },
    //树形过滤
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },
    //确定
    submit() {
      let selectedArr = this.$refs.gridTree.getCheckedNodes();
      if (selectedArr.length > 0) {
        this.$emit("organTreeChange", selectedArr[0]);
      }
      this.cancelOrganTree();
      
    },
    //取消
    cancelOrganTree() {
      this.isVisible=false
      this.$emit("cancelOrganTree", false);
    },
  },
};
</script>
<style lang="less" scoped>
.levelTree {
  //弹出框样式
  :deep(.el-dialog) {
    border-radius: 16px;
    //头部标题样式
    .el-dialog__header {
      padding: 24px 24px 0px 24px;
      border-bottom: 1px solid #e6e6e6;
    }
    //中部内容样式
    .el-dialog__body {
      padding: 24px;
    }
    //底部按钮样式
    .el-dialog__footer {
      padding: 0px 24px 16px 24px;
      border-top: 1px solid #e6e6e6;
    }
  }
  //弹出框按钮样式
  .dialogButton {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-top: 24px;
    // border-top:1px solid #E6E6E6;
  }
  //弹出框标题样式
  .titleDialog {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    // border-bottom:1px solid #E6E6E6;
    padding-bottom: 24px;
    .titleText1 {
      font-size: 16px;
      font-weight: 600;
      color: #333333;
    }
  }
  //弹出框主体样式
  .dialog-body {
    .search {
      display: flex;
      align-items: center;
      padding-bottom: 24px;
    }
  }
}
</style>