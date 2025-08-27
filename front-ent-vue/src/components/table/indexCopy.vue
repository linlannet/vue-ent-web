<!-- eslint-disable vue/multi-word-component-names -->
<template>
    <el-table v-loading="pageData.loading" :data="pageData.list" stripe fit :size="props.size"
        cell-class-name="wioc-table-cell" header-row-class-name="wioc-el-header" tooltip-effect="dark"
        :highlight-current-row="props.highlightCurrentRow" @selection-change="selectionChange"
        @current-change="handleCurrentChange" :border="props.border" ref="tableRef"
        :show-overflow-tooltip="props.showOverflowTooltip" :max-height="props.maxHeight" :align="props.align"
        style="width: 100%" @cell-dblclick="handleDoubleClick">
        <el-table-column type="selection" :selectable="isSelectable" width="50" :header-align="align" :align="align"
            v-if="props.showSelection"></el-table-column>
        <template v-for="column in props.columns" :key="column.prop">
            <!-- 有筛选 -->
            <el-table-column v-if="column.showFilter" :filters="column.filterArr" :filter-method="filterHandler"
                :sortable="column.sortable" :header-align="align" :align="align" :prop="column.prop"
                :label="column.label" :min-width="column.minWidth" :fixed="column.fixed" :type="column.type"
                :formatter="column.formatter === 'time' ? formatter : NullFormatter" :statusType="column.statusType"
                show-overflow-tooltip>
                <template v-if="column.useSlot" v-slot="scope">
                    <!--插槽-特殊列-->
                    <slot :name="column.prop" :scope="scope"></slot>
                </template>
            </el-table-column>
            <!-- 无筛选 -->
            <el-table-column v-else :sortable="column.sortable" :header-align="align" :align="align" :prop="column.prop"
                :label="column.label" :min-width="column.minWidth" :fixed="column.fixed" :type="column.type"
                :formatter="column.formatter === 'time' ? formatter : NullFormatter" :statusType="column.statusType"
                show-overflow-tooltip>
                <template #header v-if="column.useHeaderSlot">
                    <!-- 插槽-列的表头 -->
                    <slot :name="`header${column.prop}`"></slot>
                </template>
                <template v-if="column.useSlot" v-slot="scope">
                    <!--插槽-特殊列-->
                    <slot :name="column.prop" :scope="scope"></slot>
                </template>
            </el-table-column>
        </template>
        <el-table-column :show-overflow-tooltip="false" label="操作" :width="props.operationWith" fixed="right"
            v-if="props.showOperation" header-align="center" align="left">
            <template #header>
                <div style="display: flex;align-items: center;font-weight: 600;">
                    操作<el-icon size="14" style="margin-left: 5px;">
                        <Setting />
                    </el-icon>
                </div>
            </template>
            <template v-slot="scope">
                <div class="btn-group" style="display: flex;align-items: center;justify-content: flex-start;">
                    <!--插槽-操作按钮-->
                    <slot name="operation" :scope="scope" v-if="scope.row.canEdit">
                        <el-button v-if="props.showSubmit" type="primary" link @click="emits('submit', scope)">{{
                            props.submitBtnName }}</el-button>
                        <el-button v-if="props.showCancel" type="danger" link @click="emits('cancel', scope)">{{
                            props.cancelBtnName }}</el-button>
                    </slot>
                    <slot name="operation" :scope="scope" v-else>
                        <el-button v-if="props.showView" type="primary" link @click="emits('view', scope)">{{
                            props.viewBtnName }}</el-button>
                        <el-button v-if="props.showEdit" type="warning" link @click="emits('edit', scope)">{{
                            props.editBtnName }}</el-button>
                        <el-button v-if="props.showDel" type="danger" link @click="emits('del', scope)">{{
                            props.delBtnName
                            }}</el-button>
                    </slot>
                </div>
            </template>
        </el-table-column>
        <!--插槽-空数据-->
        <template #empty>
            <div>
                <slot name="empty"></slot>
            </div>
        </template>
    </el-table>
    <div v-if="props.dynamicData" class="pageBox"
        style="width: 100%; margin-top: 20px;display: flex;justify-content: center;">
        <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
            :current-page="pageData.page" :page-size="pageData.limit" :total="pageData.total" background
            layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
    </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { ElMessage } from 'element-plus'
import utils from '@/modules/front-base/utils'
import REQ from '@/api/req'
type columnType = {
    [k in string]?: string | number | boolean
}
const emits = defineEmits(['view', 'edit', 'del', 'selectionChange', 'currentChange', 'doubleClick', 'submit', 'cancel'])
const props = defineProps({
    tableList: {
        type: Array,
    },
    dynamicData: {
        type: Boolean,
        default: false
    },
    columns: {
        type: Array<columnType>,
    },
    size: {
        // 尺寸样式
        type: String,
        default: "default",
    },
    highlightCurrentRow: {
        // // 是否高亮当前行
        type: Boolean,
        default: true,
    },
    align: {
        // 文本对齐方式
        type: String,
        default: "left",
    },
    maxHeight: {
        // 表格最大高度
        type: Number,
        default: 600,
    },
    showOperation: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    border: {
        // 是否显示边框
        type: Boolean,
        default: false,
    },
    stripe: {
        // 是否显示斑马线
        type: Boolean,
        default: true,
    },
    showOverflowTooltip: {
        // 是否单行显示
        type: Boolean,
        default: true,
    },
    showSelection: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    operationWith: {
        type: Number,
        default: 132,
    },
    showView: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    showEdit: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    showDel: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    showSubmit: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    showCancel: {
        // 是否显示操作组件
        type: Boolean,
        default: true,
    },
    viewBtnName: {
        type: String,
        default: "查看",
    },
    editBtnName: {
        type: String,
        default: "修改",
    },
    delBtnName: {
        type: String,
        default: "删除",
    },
    submitBtnName: {
        type: String,
        default: "提交",
    },
    cancelBtnName: {
        type: String,
        default: "取消",
    },
    apiParams: {
        type: Object,
    },
    selectableFunc: {
        type: Function
    },
    privateParams: Object,
    filterParams: Object,
    transformFunction: Function
})
let pageData = reactive<any>({
    list: [],
    loading: false,
    total: 0,
    page: 1,
    limit: 10,
    selections: []
})
watch(() => props.tableList, () => {
    pageData.list = props.tableList
    if (props.transformFunction && props.tableList) {
        pageData.list = props.transformFunction(props.tableList)
    }
}, { deep: true, immediate: true })

const isSelectable = (row: any, index: any) => {
    return props.selectableFunc ? props.selectableFunc(row) : true
}
//一页多少条
const sizeChangeHandle = (val: number) => {
    pageData.limit = val;
    pageData.page = 1;
    getTableData();
}
//分页跳转
const currentChangeHandle = (val: number) => {
    pageData.page = val;
    getTableData();
}

const getTableData = function () {
    pageData.loading = true
    let params = {
        page: pageData.page,
        limit: pageData.limit,
        ...props.privateParams,
        ...props.filterParams,
    }
    if (props.apiParams.url) {
        REQ.getUrlEntry(params, props.apiParams.url).then((res: any) => {
            pageData.loading = false
            if (res.code == 0) {
                pageData.total = res.data.totalCount;
                pageData.list = res.data.list
                if (props.transformFunction) pageData.list = props.transformFunction(res.data.list)
            } else {
                ElMessage({ message: res.msg || '获取数据失败', type: 'error' })
            }
        })
    } else {
        ElMessage({ message: '组件获取数据失败', type: 'error', })
    }
}


// 多选
const selectionChange = function (selections: any) {
    pageData.selections = selections;
    emits("selectionChange", pageData.selections);
}
// 当前选择切换
const handleCurrentChange = function (val: any) {
    emits("currentChange", { val: val });
}
//双击列表
const handleDoubleClick = (val: any) => {
    emits("doubleClick", { row: val });
}
//列表数据为空时，显示--
const NullFormatter = function (row: any, column: any, cellValue: any, index: any) {
    if (cellValue === 0 || cellValue === '0') {
        return "0"
    } else if (cellValue === '' || cellValue === null || cellValue === undefined) {
        return '--'
    } else {
        return cellValue
    }
}
//时间格式化
const formatter = function (row: any, column: any, cellValue: any, index: any) {
    if (cellValue && cellValue !== '--') {
        return utils.date.timeFilter(new Date(cellValue.replace(/-/g, '/')), 'YYYY-mm-dd');
    } else {
        return '--'
    }
}
const getPageList = function () {
    return {
        list: pageData.list,
        total: pageData.total,
    }
}
const filterHandler = (value: any,
    row: any,
    column: any) => {
    const property = column['property']
    return row[property] === value
}
const init = () => {
    pageData.list = []
    pageData.total = 0
    pageData.page = 1
    pageData.limit = 10
    if (props.dynamicData) {
        getTableData()
    }
}
watch([() => props.filterParams, () => props.privateParams], () => {
    if (props.privateParams) init()
}, { deep: true, immediate: true })

defineExpose({
    init,
    getPageList,//获取接口返回数据
    getTableData,//刷新当前页
})
</script>

<style lang="less" scoped>
:deep(.wioc-el-header) {
    background-color: #67C23A !important;
    font-family: 'PingFang SC';
    font-style: normal;
    font-size: 14px;
    color: #333333;

    th {
        background-color: #F5F7FA !important;

        .cell {
            font-weight: 600;
        }
    }
}

:deep(.wioc-table-cell) {
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    color: #333333;
}

:deep(.el-table) {
    border-top-right-radius: 8px;
    border-top-left-radius: 8px;

    .icon-bg {
        width: auto;
        height: 26px;
    }

    .icon-is {
        width: auto;
        height: 14px;
    }

    //列表状态样式
    // .ascending {
    //             border-bottom-color: #333;
    //         }
    //         .descending {
    //             border-top-color: #333;
    //         }
}

.tag {
    line-height: 24px;
    font-style: normal;
    font-size: 12px;
    font-family: PingFang, PingFang-SC;
    display: block;
    padding: 0 2px;
    width: max-content;
    text-align: center;
    min-width: 32px;
    height: 24px;
    background: #E6F0FA;
    border: 1px solid #BFDEFF;
    border-radius: 2px;
}

.gray {
    border: 1px solid #E9E9EB;
    color: #909399;
    background: #F4F4F5;
}

.blue {
    background: #E6F0FA;
    color: #046BCA;
    border: 1px solid #BFDEFF;
}

.green {
    border: 1px solid #E1F3D8;
    color: #67C23A;
    background: #F0F9EB;
}

.orange {
    color: #faad14;
    border: 1px solid #faad14;
    background: rgba(250, 173, 20, .1);
}

.red {
    border: 1px solid #e6554f;
    color: #e6554f;
    background: rgba(230, 85, 79, .1);
}

.el-pagination {
    :deep(.is-active) {
        background-color: #046BCA !important;
    }
}

.el-table {
    :deep(.sort-caret) {
        border: solid 4px transparent;
    }

    :deep(.sort-caret.descending) {
        border-top-color: #333;
        bottom: -1px;
    }

    :deep(.descending .sort-caret.descending) {
        border-top-color: #409eff;
        bottom: -1px;
    }

    :deep(.sort-caret.ascending) {
        border-bottom-color: #333;
        top: -3px;
    }

    :deep(.ascending .sort-caret.ascending) {
        border-bottom-color: #409eff;
        top: -3px;
    }

    :deep(.el-button+.el-button) {
        margin-left: 6px;
    }
}
</style>
<style lang="css">
.el-popper {
    max-width: 30%;
}
</style>
