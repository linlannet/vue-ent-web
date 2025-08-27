<template>
    <section class="dictionaryTree">
        <div class="grid-content" style="padding: 0 10px;" v-if="showTypeFilter">
            <el-select v-model="source" clearable filterable @change="typeChange" placeholder="请选择机构类型"
                :disabled="treeTypeS">
                <el-option v-for="(item, index) in options" :key="index" :label="item.name"
                    :value="item.cddValue"></el-option>
            </el-select>
        </div>
        <div v-show="isIpt" style="padding: 0 10px;margin-top: 10px">
            <el-input suffix-icon="Search" placeholder="请输入" v-model="filterText" clearable></el-input>
        </div>
        <el-tree v-if="isShowTree" class="tree" :class="isDialog ? singleCheck ? 'singleCheckT' : '' : 'tree1'"
            highlight-current :load="loadNode" :lazy="isLazy" node-key="id" :data="treeData" :ref="refName"
            :props="defaultProps" :check-strictly="true" :filter-node-method="filterNode" :expand-on-click-node="false"
            :default-expand-all="false" @node-click="handleNodeClick" :default-expanded-keys="expandDefault"
            :show-checkbox="showCheckbox" @check-change="checkChange" @check="handleCheck" current-node-key="selected">
            <template #default="{ node, data }">
                <div class="custom-tree-node">
                    <div class="sp">
                        <img v-if="!isAreaTree" style="width: 14px; height: 14px; margin-right: 5px"
                            :src="node.expanded ? folder2 : data.childNum && data.childNum > 0 ? folder : file" />
                        <el-tooltip class="tooltip" effect="dark" :content="node.label" placement="top-start"
                            popper-class="toolPopper" :show-after="300">
                            <span class="sp">{{ node.label || '' }}</span>
                        </el-tooltip>
                    </div>
                </div>
            </template>
        </el-tree>
    </section>
</template>
<script>
import folder2 from '../../img/folder2.png'
import folder from '../../img/folder.png'
import file from '../../img/file.png'
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'
import { useSiteStore } from '@/modules/front-base/store'
import REQ from '@/api/req'
//yyyy-MM-dd HH:mm:ss
export default {
    name: "lazy-Tree",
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
        wlType: {
            type: String,
            default: ""
        },//列表查询，机构类型
        isDialog: {
            type: Boolean,
            default: false,
        },//区分弹框还是左侧树样式，false为左侧树
        treeTypeS: {
            type: Boolean,
            default: false,
        },//树类型筛选是否禁用，当路由无参数时，不禁用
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
            folder: folder,
            file: file,
            folder2: folder2,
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
            // this.source = this.wlType
            // this.$emit("typeChange", this.wlType);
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
                typeCode: "WL_TYPE"
            }
            REQ.getUrlEntry(params, '/api/app/member/sas/V3/entry').then(res => {
                if (res.code == 0) {
                    // let all = {
                    //     name:"全部",
                    //     cddValue:"",
                    // }
                    this.options = res.data || []
                    // this.options.unshift(all)
                    if (this.wlType == '0') {
                        this.source = this.options[0].cddValue
                        this.isShowTree = false
                        this.timers = setTimeout(() => {
                            this.isShowTree = true
                            this.$emit("typeChange", val);
                        }, 500)
                    }else{
                        this.source = this.wlType
                    }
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
            this.$emit("handleNodeClick", data, this.source, node);
            this.currenNode = node
            this.resolve = []
        },
        loadNode(node, resolve) {
            if(this.source=='0'){
                return
            }
            let { level } = node
            let params = {
                servCode: "24280",
                wlType: this.source,
                parentId: "",
                type: "ORGAN",
            }
            this.currenNode = node
            if (level === 0) {
                params.parentId = this.parentId
            } else {
                params.parentId = node.data.id
                if (this.showTypeFilter) {
                    this.$emit("handleNodeClick", node.data, this.source);
                }
            }
            //是否地域树
            if (this.isAreaTree) {
                delete params.wlType
                params.type = "AREA"
            }
            REQ.getUrlEntry(params, '/api/app/member/sas/V3/entry').then(res => {
                if (res.code == 0) {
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
                this.$message.error(err || "加载数据失败！")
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
            // this.wlType=val;
            this.isShowTree = false
            this.timers = setTimeout(() => {
                this.isShowTree = true
                this.$emit("typeChange", val);
            }, 500)
        },
        partialRefrech() {
            let currenNode = this.currenNode
            if (currenNode.level == 0) {

            } else {
                currenNode.parent.loaded = false
                currenNode.parent.loadData();
            }
            //新增修改时，更新当前节点
            currenNode.loaded = false
            currenNode.loadData();
        },
    },
};
</script>
<style lang="scss" scoped>
.dictionaryTree {
    height: 100%;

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
        :deep(.el-input) {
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

    :deep(.el-tree-node__content) {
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

    .tree {
        padding-top: 16px;
    }

    .tree1 {
        padding-top: 16px;
        height: calc(100vh - 220px);
        overflow-y: auto;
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
