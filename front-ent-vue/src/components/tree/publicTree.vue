<template>
    <section class="dictionaryTree">
        <div v-show="isIpt" style="margin-top: 10px">
            <el-input suffix-icon="Search" placeholder="请输入" v-model="filterText" clearable></el-input>
        </div>
        <el-tree class="tree" :class="isDialog ? singleCheck ? 'singleCheckT' : '' : 'tree1'" highlight-current
            :load="loadNode" :lazy="isLazy" node-key="id" :data="treeData" :ref="refName" :props="defaultProps"
            :check-strictly="true" :filter-node-method="filterNode" :expand-on-click-node="false"
            :default-expand-all="false" @node-click="handleNodeClick" :default-expanded-keys="expandDefault" :default-checked-keys="chechDefault"
            :show-checkbox="showCheckbox" @check-change="checkChange" @check="handleCheck" current-node-key="selected">
            <template #default="{ node, data }">
                <div class="custom-tree-node">
                    <div class="sp">
                        <img style="width: 14px; height: 14px; margin-right: 5px"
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
import REQ from '@/api/req'
import folder2 from '../img/folder2.png'
import folder from '../img/folder.png'
import file from '../img/file.png'
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'
import { useSiteStore } from '@/modules/front-base/store'
//yyyy-MM-dd HH:mm:ss
export default {
    name: "departmentTree",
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
        firstAll: {
            type: Boolean,
            default: true,
        },//是否树加载完成后，根据根节点，进行列表查询。
        treenode: {
            type: Boolean,
            default: false,
        },//新增成功后，树节点刷新
        isDialog: {
            type: Boolean,
            default: false,
        },//区分弹框还是左侧树样式，false为左侧树
        defaultProps: {
            type: Object,
            default: () => {
                return {
                    children: "children",
                    label: "menuName",
                    isLeaf: 'leaf',
                    parentIdName: 'menuId',//id对应字段
                }
            }
        },//树对应字段
        treeParams: {
            type: Object,
            default: () => {
                return {
                    page: 1,
                    limit: 999,
                    delFlag: 0,//状态：0正常，1删除
                    orderBy: 0,//创建时间倒序
                    // type:this.$route.params.type,
                }
            }
        },//树筛选传参
        apiUrl: {
            type: String,
            default: '/api/admin/menu/page'
        },//接口路径
        useList: {
            type: Boolean,
            default: true,
        },//接口返回数据是否使用list层级
        isBindPosition: {
            type: Boolean,
            default: false,
        },//岗位绑角色，根节点禁用处理
        positionId: {
            type: String,
            default: ''
        },
    },
    data() {
        return {
            filterText: "",
            expandDefault: [],
            currenNode: null,//当前选中节点
            folder: folder,
            file: file,
            folder2: folder2,
            chechDefault:[],//默认选中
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
    },
    methods: {
        filterNode(value, data) {
            if (!value) return true;
            return data[this.defaultProps.label].indexOf(value) !== -1;
        },
        handleNodeClick(data, node) {
            this.$emit("handleNodeClick", data, node);
            this.currenNode = node
            this.resolve = []
        },
        loadNode(node, resolve) {
            let { level } = node
            let params = {}
            let url = this.apiUrl
            this.currenNode = node
            params = { ...params, ...this.treeParams }
            if (level == 0) {
                params.parentId = this.parentId//默认查下级根节点
            } else {
                params.parentId = node.data[this.defaultProps.parentIdName]
            }
            if (this.isBindPosition) {
                params.positionId = this.positionId
            }
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    let resArr = []
                    if (this.useList) {
                        resArr = (res.data.list || []).map(item => {
                            return {
                                ...item,
                                leaf: item.childNum <= 0
                            }
                        });
                        if (level == 0 && this.firstAll) {
                            this.$emit("handleNodeClick", res.data.list[0]);
                        }
                    } else {
                        resArr = (res.data || []).map(item => {
                            return {
                                ...item,
                                leaf: item.childNum <= 0
                            }
                        });
                        if (this.isBindPosition) {
                            //角色绑定岗位
                            resArr = (res.data || []).map(item => {
                                return {
                                    ...item,
                                    disabled: ["JSLX"].includes(item.id.split(";")[0]),
                                    leaf: item.childNum <= 0
                                }
                            });
                            //默认选中
                            this.chechDefault = resArr.map((item) => {
                                if (item.checked == true) {
                                    return item.id;
                                }
                            });
                        }
                        if (level == 0 && this.firstAll) {
                            this.$emit("handleNodeClick", res.data[0]);
                        }
                    }
                    return resolve(resArr);
                } else if (res.code == 201) {
                    if (level == 0 && this.firstAll) {
                        this.$emit("handleNodeClick", []);
                    }
                    return resolve([]);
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
<style lang="less" scoped>
.dictionaryTree {
    height: 100%;

    //搜索框样式
    .grid-content {
        display: flex;
        align-items: center;
        // padding-bottom: 15px;
        // padding: 0 24px 0 10px;

        // border-bottom: 1px dashed #E6E6E6;
        span {
            flex-shrink: 0;
            font-size: 14px;
            font-family: PingFang, PingFang-SC;
            color: #333333;
            line-height: 14px;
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
