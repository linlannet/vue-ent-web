<template>
    <el-dialog title="绑定部门" :close-on-click-modal="false" :append-to-body="true" v-model="isVisible" destroy-on-close
        width="355px" top="10vh" @close="handleCancel">
        <div class="div-dialog-body">
            <div v-show="isIpt" style="padding: 0px 0px; margin-top: 16px">
                <el-input size="small" suffix-icon="Search" placeholder="请输入" v-model="filterText"
                    clearable></el-input>
            </div>
            <el-tree ref="refName" :data="data" node-key="id" :check-strictly="false" :singleCheck="false"
                :default-expand-all="false" :show-checkbox="showCheckbox" @check-change="checkChange"
                :default-expanded-keys="expandDefault" :default-checked-keys="chechDefault"
                :filter-node-method="filterNode" :props="defaultProps" v-loading="loading">
                <template #default="{ node, data }">
                    <div class="custom-tree-node">
                        <div class="sp">
                            <div v-if="!isAreaTree">
                                <img v-if="data.children && data.children.length > 0"
                                    style="width: 14px; height: 14px; margin-right: 5px"
                                    :src="node.expanded ? folder2 : folder" />
                                <img v-else style="width: 14px; height: 14px; margin-right: 5px"
                                    src="../../img/file.png" />
                            </div>
                            <span class="sp">{{ node.label }}</span>
                        </div>
                    </div>
                </template>
            </el-tree>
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
import REQ from '@/api/req'
import folder from '../../img/folder.png'
import folder2 from '../../img/folder2.png'
export default {
    name: "bind-menu",
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
        },
        roleId: {
            type: String,
            default: "",
        },
        treeDefault: {
            type: Array,
            default: () => {
                return [];
            },
        },
    },
    computed: {
        isVisible: {
            set(val) {
                this.$emit("update:dialogVisible", val);
            },
            get() {
                return this.dialogVisible;
            },
        },
    },
    data() {
        return {
            filterText: "",
            defaultProps: {
                children: "children",
                label: "label",
            },
            data: [],
            chechDefault: [],
            expandDefault: [],
            isAreaTree: false,
            isIpt: true,
            showCheckbox: true,
            singleCheck: false,
            selectedArr: [],
            loading: false,
            noFrist: 0,
            isChange: false,//用来记录是否进行修改
            folder: folder,
            folder2: folder2,
        };
    },
    watch: {
        filterText(val) {
            this.$refs.refName.filter(val);
            this.$emit("handleFilterText", val);
        },
        treeDefault: {
            handler(val) {
                this.expandDefault = this.treeDefault;
                this.$nextTick(() => {
                    document.querySelector(".el-tree-node__content").click();
                });
            },
        },
    },
    created() {
        this.init();
    },

    methods: {
        init() {
            let params = {
                type: 'ALL_DEPT',
                roleId: this.roleId,
            };
            let url = '/api/system/comm/tree'
            this.loading = true;
            REQ.getUrlEntry(params, url).then((res) => {
                this.loading = false;
                if (res.code == 0) {
                    this.data = res.data || []
                    this.arrayhandle(res.data); //递归已绑定的数据项
                }
            });
        },
        filterNode(value, data) {
            if (!value) return true;
            return data.label.indexOf(value) !== -1;
        },
        arrayhandle(resArr) {
            resArr.map((item) => {
                if (item.children && item.children.length) {
                    this.arrayhandle(item.children);
                }
                // 对数据进行处理(有子节点则不处理)
                else if (item.checked) {
                    this.chechDefault.push(item.id);
                }
            });
            return;
        },
        handleCancel() {
            this.$emit("cancel");
        },
        handleSubmit() {
            if (this.isChange) {
                this.$emit("submit", this.$refs.refName.getCheckedNodes(false, true));
            } else {
                this.$emit("cancel");
            }
        },
        checkChange() {
            this.isChange = true
        }
    }
}
</script>

<style lang="scss" scoped>
:deep(.el-dialog) {
    max-height: calc(100% - 90px);
    box-shadow: 0px 8px 30px rgba(9, 10, 26, 0.1);
    border-radius: 16px;

}

:deep(.el-dialog__body) {
    padding: 0;
    height: calc(80vh - 140px);
    min-height: 350px;
    overflow: hidden;
    border-top: 1px solid #e6e6e6;
    border-bottom: 1px solid #e6e6e6;
}

.div-dialog-body {
    max-height: calc(80vh - 140px);

    .dw-search {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 12px 0;
        box-sizing: border-box;
        padding: 0 16px;
    }
}

:deep(.el-dialog__title) {
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 100%;
    color: #333333;
}

:deep(.el-dialog__footer) {
    height: 62px;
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

:deep(.el-tree) {
    padding: 10px 0px 16px 0px;
    height: calc(80vh - 200px);
    overflow-y: auto;
    overflow-x: hidden;

    &::-webkit-scrollbar {
        /*滚动条整体样式*/
        width: 10px;
        /*高宽分别对应横竖滚动条的尺寸*/
        height: 1px;
        margin-right: 5px;
    }

    &::-webkit-scrollbar-thumb {
        /*滚动条里面小方块*/
        background: #eef5ff;
        border-radius: 5px;
    }

    &::-webkit-scrollbar-track {
        /*滚动条里面轨道*/
        background: #f9f9f9;
        border-radius: 5px;
    }
}
</style>