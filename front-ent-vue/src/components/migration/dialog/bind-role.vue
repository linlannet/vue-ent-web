<template>
    <el-dialog :title="title" :close-on-click-modal='false' :append-to-body="true" v-model="isVisible" destroy-on-close
        width="355px" top="10vh" @close="handleCancel">
        <!--绑定角色-->
        <div class="div-dialog-body">
            <publicTree @handleNodeClick="handleNodeClick" :isIpt="true" :showTypeFilter="false" :treenode="treenode"
                :firstAll="false" :apiUrl="'/api/system/comm/tree'" :treeParams="treeParams" :defaultProps="defaultProps"
                :useList="false" :isBindPosition="isBindPosition" :showCheckbox="showCheckbox" :isDialog="true" @checkChange="checkChange" :positionId="positionId">
            </publicTree>
        </div>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="handleCancel">取 消</el-button>
                <el-button type="primary" @click="handleSubmit" color="#046BCA">提 交</el-button>
            </div>
        </template>
    </el-dialog>
</template>

<script>
import publicTree from "../../tree/publicTree.vue";
export default {
    name: "bind-role",
    components: {
        publicTree
    },
    props: {
        title: {
            type: String,
            default: "绑定角色"
        },
        dialogVisible: {
            type: Boolean,
            default: false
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
        isBindGroup: {//分组管理
            type: Boolean,
            default: false,
        },
        isBindJob: {//岗位管理
            type: Boolean,
            default: false,
        },
        positionId: {
            type: String,
            default: "",
        },
        type: {
            type: String,
            default: "",
        },
        isPosition: {//是否是岗位过来的树
            type: Boolean,
            default: false,
        },
        singleCheck: {
            type: Boolean,
            default: false,
        },//是否单选
    },
    computed: {
        isVisible: {
            set(val) {
                this.$emit("update:dialogVisible", val)
            },
            get() {
                return this.dialogVisible
            },
        }
    },
    data() {
        return {
            treeParams: {
                status: '0',
                type: 'ROLE',
                roletypeId: this.$route.params.type,
            },
            defaultProps: {
                children: "children",
                label: "label",
                isLeaf: 'leaf',
                parentIdName: 'id',//id对应字段
            },
            keyWords: "",
            expandDefault: [],
            selectedArr: [],
            showCheckbox: true,
            isBindPosition: true,
            isChange: false//用来记录是否进行修改
        }
    },
    watch: {
        treeDefault: {
            handler(val) {
                this.expandDefault = this.treeDefault
                this.$nextTick(() => {
                    document.querySelector('.el-tree-node__content').click()
                })
            },
        },
    },
    methods: {
        handleNodeClick(data) {
            // this.$emit("handleNodeClick", data);
        },

        checkChange(val) {
            this.selectedArr = val
        },
        handleCancel() {
            this.$emit("cancel")
        },
        handleSubmit() {
            if (this.selectedArr && this.selectedArr.length>0) {
                this.$emit("submit", this.selectedArr);
            } else {
                this.$message.warning("请选择需要绑定的角色");
            }
        },

    }
}
</script>

<style lang="scss" scoped>
.div-dialog-body {
    height: calc(80vh - 140px);

    .dw-search {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 12px 0;
        box-sizing: border-box;
        padding: 0 16px;
    }
}

:deep(.dictionaryTree) {
    .el-tree {
        padding-top: 16px;
        height: calc(100% - 52px);
        overflow-y: auto;
        display: inline-block;
        min-width: 100%;
    }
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
</style>