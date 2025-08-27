<template>
    <section class="appTransfer" v-loading="loading">
        <div class="left">
            <div class="title">
                <span v-if="title.index && title.index != ''">({{ title.index || '' }})</span>
                <span>{{ title.label || '' }}</span>
            </div>
            <div class="transfer">
                <el-input size="small" suffix-icon="Search" placeholder="搜索关键字" v-model="leftFilterText"
                    @change="leftSearch" clearable></el-input>
                <el-checkbox class="checkAll" v-model="leftChecked" @change="leftCheckedChange">全选</el-checkbox>
                <el-tree class="tree" ref='leftTree' highlight-current :load="loadNode" :lazy="false" node-key="id"
                    :data="left.transferDataAll" :props="defaultProps"
                    :check-strictly="!selectMore ? (!checkStrictly) : checkStrictly" :filter-node-method="filterNodeL"
                    :expand-on-click-node="false" :default-expand-all="false" @node-click="handleNodeClick"
                    :default-expanded-keys="expandDefault" :show-checkbox="showCheckbox" @check-change="checkChange"
                    current-node-key="selected" @check="handleChecked">
                </el-tree>
            </div>
        </div>
        <div class="transferButton">
            <el-button color="#046BCA" type="primary" :disabled="pushDisabledBtn" @click="push">&gt;</el-button>
            <el-button color="#046BCA" type="primary" :disabled="delDisabledBtn" @click="del">
                &lt;
            </el-button>
        </div>
        <div class="right">
            <div class="title">
                已选({{ right.transferDataAll.length || '0' }}项)
            </div>
            <div class="transfer">
                <el-input size="small" suffix-icon="Search" placeholder="搜索关键字" v-model="rightFilterText"
                    @change="rightSearch" clearable></el-input>
                <el-checkbox class="checkAll" v-model="rightChecked" @change="rightCheckedChange">全选</el-checkbox>
                <el-tree class="tree" ref='rightTree' highlight-current :lazy="false" node-key="id"
                    :data="right.transferDataAll" :check-strictly="!selectMore ? (!checkStrictly) : checkStrictly"
                    :filter-node-method="filterNodeR" :expand-on-click-node="false" :default-expand-all="false"
                    @node-click="handleNodeClick" :default-expanded-keys="expandDefault" :show-checkbox="showCheckbox"
                    @check-change="checkChangeRight" current-node-key="selected">
                </el-tree>
            </div>
        </div>
    </section>
</template>
<script lang="ts">
import { ref } from 'vue';
import REQ from '@/api/req'
import formatTree from './js/formateTree.js'
export default {
    name: "appTransfer",
    // components:{},
    props: {
        title: {
            type: Object,
            default: () => {
                return {
                    index: '1',
                    label: '选择分组',
                }
            }
        },
        showCheckbox: {
            type: Boolean,
            default: true,
        },//设置可选
        queryParams: {
            type: Object,
            required: true,
        },
        apiParams: {//接口模块参数
            type: Object,
            default: () => {
                return {
                    name: "REQ",
                    modules: "manage",
                    methods: "getSasV3MemberEntry",
                    filter: 'id',//解绑时，通过这个字段匹配
                    url: "/api/app/member/sas/V3/entry"
                }
            }
        },
        receiverPath: {
            type: String,
            default: ""
        },//默认res.data 为list时则指向res.list
        defaultProps: {
            type: Object,
            default: () => {
                return {
                    children: "children",
                    label: "label",
                    isLeaf: 'leaf',//是否为叶子节点
                    id: 'id',
                }
            }
        },//绑定参数
        property: {
            type: Object,
            default: () => {
                return {
                    baseId: null,//规定根节点parentId
                    pidName: "parentId",//配置，取parentId字段
                    childName: 'children',//取children的字段
                    format: undefined,//格式化字段对应关系
                }
            }
        },//用于左侧树选中平级数据。格式化成树级数据
        selectMore: {//是否多选
            type: Boolean,
            default: true
        }
    },
    watch: {
        right: {
            handler(val) {
                this.$emit('checkData', val.transferDataAll)
            },
            deep: true,
            immediate: false,//初始化时是否触发
        },
    },
    data() {
        return {
            pushDisabledBtn: true,//绑定按钮禁用
            delDisabledBtn: true,//解绑按钮禁用
            leftFilterText: '',//左侧筛选
            leftChecked: false,//左侧全选
            left: {
                transferDataAll: [],//左侧全部数据
            },//左侧数据
            rightFilterText: '',//右侧筛选
            rightChecked: false,//右侧全选
            right: {
                transferDataAll: [],//右侧全部数据
            },//右侧数据
            transferDataRight: [],//右侧全部数据,处理后右侧数据，用于赋值给树
            // defaultProps: {
            //     children: "children",
            //     label: "label",
            //     isLeaf: 'leaf',//是否为叶子节点
            // },//绑定参数
            checkStrictly: false,//复选情况，父子节点不关联
            expandDefault: [],//默认展开节点

            leftCheckedNodes: [],//左侧选中数据

            rightCheckedNodes: [],//右侧选中数据

            loading: false,
        }
    },
    created() {
        this.loadNode()
    },
    methods: {
        handleChecked(curr, allData) {
            if (!this.selectMore) this.$refs.leftTree.setCheckedNodes([curr]);
        },
        //左侧筛选
        leftSearch() {
            this.$refs.leftTree.filter(this.leftFilterText);
        },
        //左侧全选
        leftCheckedChange() {
            if (this.leftChecked) {
                this.$refs.leftTree.setCheckedNodes(this.left.transferDataAll);
            } else {
                this.$refs.leftTree.setCheckedNodes([])
            }
        },
        //右侧筛选
        rightSearch() {
            this.$refs.rightTree.filter(this.rightFilterText);
        },
        //右侧全选
        rightCheckedChange() {
            if (this.rightChecked) {
                this.$refs.rightTree.setCheckedNodes(this.right.transferDataAll);
            } else {
                this.$refs.rightTree.setCheckedNodes([])
            }
        },
        //树节点进行筛选，true显示，false隐藏
        filterNodeL(value: any, data: any) {
            if (!value) return true;
            return data[this.defaultProps.label].indexOf(value) !== -1;
        },
        filterNodeR(value: any, data: any) {
            if (!value) return true;
            return data[this.defaultProps.label].indexOf(value) !== -1;
        },
        //树节点点击
        handleNodeClick(data: any, node: any) {

        },
        // 左侧节点选中状态发生变化时的回调
        checkChange() {
            let CheckedNodes = this.$refs.leftTree.getCheckedNodes(false, true)
            let selectData = CheckedNodes.map((item: any) => {
                //只取此节点数据，不包含子节点
                return {
                    // id:item[this.defaultProps.id],
                    id: item.id,
                    parentId: item.parentId || null,
                    label: item[this.defaultProps.label],
                }
            })
            //获取右侧树数据
            let rightCheckData: any = []
            this.getArrToData(rightCheckData, this.right.transferDataAll, 'children')
            let defaultData = rightCheckData.map((item: any) => {
                return {
                    id: item.id || '',
                    parentId: item.parentId || null,
                    label: item.label || ''
                }
            })
            let resultData = defaultData.concat(selectData)//链接两个数组
            //数组去重
            const map = new Map()
            resultData = resultData.filter((key: any) => !map.has(key.id) && map.set(key.id, 1))
            this.leftCheckedNodes = formatTree(resultData, this.property)
            if(!this.selectMore)this.leftCheckedNodes=selectData
            if (CheckedNodes && CheckedNodes.length > 0) {
                this.pushDisabledBtn = false
            } else {
                this.pushDisabledBtn = true
            }
        },
        // 右侧节点选中状态发生变化时的回调
        checkChangeRight() {
            let CheckedNodes = this.$refs.rightTree.getCheckedNodes()

            //右侧选中数据
            let selectData = CheckedNodes.map((item: any) => {
                return {
                    id: item.id || '',
                    parentId: item.parentId || null,
                    label: item.label || '',
                }
            })
            let arrToNewTree: any = []
            this.getArrToData(arrToNewTree, this.right.transferDataAll, 'children')
            //右侧全部数据
            let defaultData = arrToNewTree.map((item: any) => {
                return {
                    id: item.id || '',
                    parentId: item.parentId || null,
                    label: item.label || '',
                }
            })

            // 从右侧列表删除已选中的数据
            selectData.forEach((selectItem: any) => {
                defaultData.forEach((item: any, index: number) => {
                    if (item.id == selectItem.id) {
                        defaultData.splice(index, 1)
                    }
                })
            })
            this.transferDataRight = formatTree(defaultData, this.property)
            if (CheckedNodes && CheckedNodes.length > 0) {
                this.delDisabledBtn = false
            } else {
                this.delDisabledBtn = true
            }
        },
        //获取树数据
        getArrToData(newSource: any, source: any, children: any, name: any = null, lvl: any = null) {
            for (let i in source) {
                if (name && lvl) {
                    source[i][name] = (Array(lvl + 1).join(" ") + source[i][name]).slice(-(source[i][name].length + lvl));
                }
                let cloneData = JSON.parse(JSON.stringify(source[i]));
                delete cloneData[children];
                newSource.push(cloneData);
                if (source[i][children] && source[i][children].length > 0) {
                    this.getArrToData(newSource, source[i][children], children, name, lvl + 1)
                }
            }
        },
        //绑定
        push() {
            this.right.transferDataAll = this.leftCheckedNodes
            // this.leftCheckedNodes = this.$refs.leftTree.setCheckedKeys([])
            this.leftCheckedNodes = []
            this.$refs.leftTree.setCheckedNodes([]);
            this.leftChecked = false
        },
        //解绑
        del() {
            this.right.transferDataAll = this.transferDataRight
            // this.rightCheckedNodes = this.$refs.rightTree.setCheckedKeys([])
            this.rightCheckedNodes = []
            this.$refs.rightTree.setCheckedNodes([]);
            this.rightChecked = false
            this.delDisabledBtn = true
        },
        //获取树数据
        loadNode() {
            let params = {}
            params = Object.assign(params, this.queryParams);
            this.loading = true
            REQ.getUrlEntry(params, this.apiParams.url).then((res: any) => {
                this.loading = false;
                if (res && res.code == 0) {
                    if (this.receiverPath) {
                        this.left.transferDataAll = res[this.receiverPath]
                    } else {
                        this.left.transferDataAll = res.data
                    }
                    //取不同值，会导致无法进行树节点选中不选中切换，故提前处理
                    if (this.defaultProps.id != 'id') {
                        for (let i = 0; i < this.left.transferDataAll.length; i++) {
                            (this.left.transferDataAll[i] as any).id = this.left.transferDataAll[i][this.defaultProps.id]
                        }
                    }
                } else {
                    this.$message.error(res.msg);
                }
            }).catch((err: any) => {
                this.loading = false;
                this.$message.error(err);
            });
        },
    }
}
</script>
<script setup lang="ts">
let leftTree = ref(null)
</script>
<style lang="less" scoped>
.appTransfer {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 0 auto;
    padding-top: 20px;

    .left,
    .right {
        width: calc(50% - 40px);

        .title {
            color: #323233;
            font-weight: 400;
            font-size: 14px;
            line-height: 20px;
            margin-bottom: 8px;
        }

        .transfer {
            height: 462px;
            border: 1px solid #DCDEE0;
            border-radius: 8px;
            padding: 16px;

            //树样式
            .checkAll {
                margin-top: 16px;
            }

            .tree {
                margin-top: 16px;
                height: calc(100% - 90px);
                overflow-y: auto;
                display: inline-block;
                min-width: 100%;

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
            }
        }

    }

    .transferButton {
        .el-button {
            display: block;
            margin: 16px 0;
            width: 32px;
            height: 32px;
            padding: 0;
        }
    }
}
</style>