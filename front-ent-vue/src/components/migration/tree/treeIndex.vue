<template>
    <section class="tree">
        <div class="grid-content" style="padding: 0 20px;" v-if="showTypeFilter">
            <el-select v-model="source" clearable filterable @change="typeChange" placeholder="请选择"
                :disabled="treeTypeS">
                <el-option v-for="(item, index) in options" :key="index" :label="item.name"
                    :value="item.cddValue"></el-option>
            </el-select>
        </div>
        <div v-show="isIpt" style="padding: 0 20px;margin-top: 16px">
            <el-input size="small" suffix-icon="Search" placeholder="请输入" v-model="filterText"
                clearable></el-input>
        </div>
        <div class="treeBox" v-loading="loading">
            <el-tree v-if="isShowTree" class="tree1" :class="isDialog ? singleCheck ? 'singleCheckT' : '' : 'tree11'"
                highlight-current :load="loadNode" :lazy="isLazy" node-key="id" :data="treeData" :ref="refName"
                :props="defaultProps" :check-strictly="true" :filter-node-method="filterNode"
                :expand-on-click-node="false" :default-expand-all="false" @node-click="handleNodeClick"
                :default-expanded-keys="expandDefault" :show-checkbox="showCheckbox" @check-change="checkChange"
                @check="handleCheck" current-node-key="selected">
                <template v-slot="{ node, data }">
                    <div class="custom-tree-node" >
                    <div class="sp">
                        <img v-if="(!isAreaTree)&&(data.childNum && data.childNum > 0)" style="width: 14px; height: 14px; margin-right: 5px"
                            src="./img/folder.png" />
                            <img v-else style="width: 14px; height: 14px; margin-right: 5px"
                            src="./img/file.png" />
                        <span class="sp">{{ node.label }}</span>
                    </div>
                </div>
                </template>
            </el-tree>
        </div>
    </section>
</template>
<script>
import REQ from '@/api/req'
import API from '@/modules/front-base/api/index'
export default {
    name: "treeIndex",
    props: {
        refName: {
            type: String,
            default: "gridTree",
        },
        isIpt: {//设置树过滤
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
        isLazy: {//设置懒加载
            type: Boolean,
            default: true,
        },
        showCheckbox: {//设置可选
            type: Boolean,
            default: false,
        },
        singleCheck: {//是否单选
            type: Boolean,
            default: true,
        },
        parentId: {//默认id
            type: String,
            default: "",
        },
        showTypeFilter: {//是否显示机构类型选择
            type: Boolean,
            default: false,
        },
        isAreaTree: {
            type: Boolean,
            default: false,
        },
        firstAll: {
            type: Boolean,
            default: true,
        },//是否树加载完成后，根据根节点，进行列表查询。
        treenode: {
            type: Boolean,
            default: false,
        },//新增成功后，树节点刷新
        type: {
            type: String,
            default: ""
        },
        wlType: {
            type: String,
            default: ""
        },//列表查询
        isDialog: {
            type: Boolean,
            default: false,
        },//区分弹框还是左侧树样式，false为左侧树
        treeTypeS: {
            type: Boolean,
            default: false,
        },//树类型筛选是否禁用，当路由无参数时，不禁用
        urlPath:{
            type: String,
            default: "/api/system/industry/tree"
        }
    },
    data() {
        return {
            filterText: "",
            defaultProps: {
                children: "children",
                label: "label",
                isLeaf: 'leaf'
            },
            source: "",
            curren: "",
            expandDefault: [],
            options: [],
            timers: null,
            isShowTree: true,
            currenNode: null,//当前选中节点
            loading: false
        };
    },

    watch: {
        filterText(val) {
            this.$refs[this.refName].filter(val);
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
        treenode: {
            handler(val) {
                if (val) {
                    this.partialRefrech();
                }
            }
        },
    },
    created() {
        if (this.showTypeFilter) {
            this.getTypeOptions()
            this.source = this.wlType
        }
        if (this.wlType && this.wlType != '') {
            this.source = this.wlType
        }
    },
    destroyed() {
        clearTimeout(this.timers)
    },
    methods: {
        getTypeOptions() {
            let params = {
                servCode: "20124",
                typeCode: "QUOTA_CATA_TYPE"
            }
            API.bcs.getMemberEntry(params).then(res => {
                if (res.code === 0) {
                    this.options = res.data || []
                }
            }).catch(err => {
                this.$message.error("数据加载失败！");
            })
        },
        filterNode(value, data) {
            if (!value) return true;
            return data.label.indexOf(value) !== -1;
        },
        handleNodeClick(data, node) {
            this.$emit("handleNodeClick", data, this.source);
            this.currenNode = node
            this.resolve = []
        },
        loadNode(node, resolve) {
            let { level } = node
            let params = {
                parentId: "",
            }
            this.currenNode = node
            if (level === 0) {
                params.parentId = this.parentId
                // this.$emit("handleNodeClick", node.data,this.source);
            } else {
                params.parentId = node.data.id
                if (this.showTypeFilter) {
                    this.$emit("handleNodeClick", node.data, this.source);
                }
            }
            this.loading = true
            REQ.getUrlEntry(params,this.urlPath).then(res => {
                if (res.code == 0) {
                    this.loading = false
                    let resArr = []
                    resArr = (res.data || []).map(item => {
                        return {
                            ...item,
                            leaf: item.childNum <= 0
                        }
                    });
                    if (level === 0 && this.firstAll) {
                        this.$emit("handleNodeClick", res.data[0], this.source);
                    }
                    return resolve(resArr);
                } else {
                    this.$message.error(res.msg || "加载数据失败！")
                    return resolve([]);
                }
            }).catch(err => {
                this.loading = false
                this.$message.error(err.toString() || "加载数据失败！")
                return resolve([]);
            })
        },
        //树 节点选中
        handleCheck(curr, allData) {
            if (this.singleCheck) this.$refs[this.refName].setCheckedNodes([curr]);
        },
        checkChange() {
            let CheckedNodes = this.$refs[this.refName].getCheckedNodes()
            this.$emit("checkChange", CheckedNodes);
        },
        typeChange(val) {
            this.isShowTree = false
            this.timers = setTimeout(() => {
                this.isShowTree = true
                this.$emit("typeChange", val);
            }, 500)
        },
        partialRefrech() {
            let currenNode = this.currenNode
            //新增修改时，更新当前节点
            currenNode.loaded = false
            currenNode.loadData();
        },
    },
};
</script>
<style lang="less" scoped>
.tree {
    height: 100%;
    // width: 100%;

    //搜索框样式
    .grid-content {
        display: flex;
        align-items: center;
        padding: 0 24px 0 10px;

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
        :deep( .el-input) {
            .el-input__inner {
                height: 30px;
            }

            //清空图标样式
            .el-input__icon {
                line-height: 30px;
            }
        }

        //选择框样式
        :deep( .el-select) {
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
        :deep( .el-date-editor) {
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

    .treeBox {
        overflow-x: auto;
        height: calc(100vh - 150px);
        overflow-y: auto;

        &::-webkit-scrollbar {
            /*滚动条整体样式*/
            width: 8px;
            /*高宽分别对应横竖滚动条的尺寸*/
            height: 8px;
            margin-right: 5px;
        }

        &::-webkit-scrollbar-thumb {
            /*滚动条里面小方块*/
            // -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
            background: #dbe7f8;
            border-radius: 5px;
        }

        &::-webkit-scrollbar-track {
            /*滚动条里面轨道*/
            //  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
            background: #f0f4f9;
            border-radius: 5px;
        }
    }

    .tree1 {
        padding-top: 16px;
    }

    .tree11 {
        padding-top: 16px;
        height: calc(100vh - 150px);
        display: inline-block;
        min-width: 100%;

    }

    :deep(.singleCheckT) {
        .el-tree-node {
            .el-tree-node__content {
                .el-checkbox {
                    .el-checkbox__input {
                        .el-checkbox__inner {
                            border-radius: 10px;
                        }
                    }
                }
            }
        }
    }
}
</style>
