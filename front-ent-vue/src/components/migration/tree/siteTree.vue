<template>
    <section class="siteTree">
        <div v-show="isIpt">
            <el-input suffix-icon="Search" placeholder="搜索名称" v-model="filterText" clearable>
            </el-input>
        </div>
        <div class="grid-content" v-show="isTag">
            <el-select v-model="source" filterable @change="getSource" placeholder="请选择">
                <el-option v-for="(item, index) in treeOption" :key="index" :label="item[treeOptionLv.label]"
                    :value="item[treeOptionLv.value]"></el-option>
            </el-select>
        </div>
        <el-tree class="tree1" highlight-current node-key="id"
            :data="treeData" ref="gridTree" :props="defaultProps" :check-strictly="true"
            :filter-node-method="filterNode" :expand-on-click-node="false" :default-expand-all="false"
            @node-click="handleNodeClick" :default-expanded-keys="expandDefault">
            <template v-slot="{ node, data }">
                <div class="custom-tree-node">
                    <div class="sp">
                        <img v-if="data[defaultProps.children] && data[defaultProps.children].length > 0"
                             style="width: 14px; height: 14px; margin-right: 5px" src="./img/folder.png" />
                        <img v-else style="width: 14px; height: 14px; margin-right: 5px" src="./img/file.png" />
                        <span class="sp">{{ node.label }}</span>
                    </div>
                </div>
            </template>
        </el-tree>
    </section>
</template>
<script>
export default {
    name: "siteTree",
    // components:{},
    props: {
        isIpt: {
            type: Boolean,
            default: false,
        },
        isTag: {
            type: Boolean,
            default: false,
        },
        selectValue:{
            type:String,
            default:"",
        },//下拉绑定值
        treeOption: {
            type: Array,
            default: () => {
                return []
            }
        },//下拉数据
        treeOptionLv: {
            type: Object,
            default: () => {
                return {
                    label: "label",
                    value: "value",
                }
            }
        },//下拉对应字段
        treeData: {
            type: Array,
            default: () => {
                return [];
            },
        },//树数据
        treeDefault: {
            type: Array,
            default: () => {
                return [];
            },
        },//默认展开数据
        defaultProps: {
            type: Object,
            default: () => {
                return {
                    children: "children",
                    label: "name",
                }
            }
        },
    },
    data() {
        return {
            filterText: "",
            source: "",//类型数据
            expandDefault: []
        };
    },
    watch: {
        filterText(val) {
            this.$refs.gridTree.filter(val);
            this.$emit("handleFilterText", val);
        },
        //设置默认展开
        treeDefault: {
            handler(val) {
                this.expandDefault = this.treeDefault
                this.$nextTick(() => {
                    document.querySelector('.el-tree-node__content').click()
                })
            },
        },
        selectValue:{
            handler(val){
                this.source = val
            }
        }
    },
    created() {
        // this.source = this.selectValue
    },
    methods: {
        //搜索
        filterNode(value, data) {
            if (!value) return true;
            return data.name.indexOf(value) !== -1;
        },
        //点击
        handleNodeClick(data) {
            this.$emit("handleNodeClick", data);
        },
        getSource(val) {
            this.$emit("getSourceTree", val);
        },
    },
    mounted() {
        // this.initData();
    }
};
</script>
<style lang="scss" scoped>
.siteTree {
    height: 100%;

    //搜索框样式
    .grid-content {
        display: flex;
        align-items: center;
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
    .tree1 {
        padding-top: 16px;
        height: calc(100vh - 220px);
        overflow-y: auto;
        display: inline-block;
        min-width: 100%;
    }
}
</style>