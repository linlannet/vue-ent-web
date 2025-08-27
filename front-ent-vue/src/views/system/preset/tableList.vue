<template>
    <section class="tableList">
        <div class="right" v-show="!aeVisible">
            <listTop :title="$route.query.tableTitle || 'APP预置权限管理'" :showSearch="false" :showFilter="false"
                :showAdd="false"></listTop>
            <el-row :gutter="24">
                <el-col :span="10">
                    <div class="grid-content">
                        <span>关键字</span>
                        <el-input placeholder="请输入" clearable v-model="formData.q"></el-input>
                    </div>
                </el-col>
                <el-col :span="10">
                    <div class="grid-content">
                        <span>角色分类</span>
                        <el-select v-model="formData.wlType" placeholder="请选择">
                            <el-option v-for="(item, index) in typeOptions" :key="index" :label="item.roleName"
                                :value="item.roleId"></el-option>
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="4">
                    <div class="btn">
                        <el-button type="primary" @click="search" icon="Search" color="#046BCA">搜索</el-button>
                        <el-button @click="reset" icon="Refresh">重置</el-button>
                    </div>
                </el-col>
            </el-row>
            <div class="line"></div>
            <div class="div-btn">
                <div style="display: flex;">
                    <el-button type="primary" @click="handleAdd" color="#046BCA">新增</el-button>
                    <el-button @click="handleDel">批量删除</el-button>
                    <el-button >下载模板</el-button>
                    <el-button >导入</el-button>
                    <el-button >批量执行</el-button>
                </div>
            </div>
            <el-table v-loading="loading" :data="tableData" stripe :fit="true" cell-class-name="wioc-table-cell"
                header-row-class-name="wioc-el-table" tooltip-effect="dark" :highlight-current-row="true"
                @selection-change="selectionChange" :border="false" ref="tableRef" :max-height="540" style="width: 100%"
                :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
                <el-table-column type="selection" width="50" align="left"></el-table-column>
                <el-table-column label="状态" prop="delFlag" align="left">
                    <template v-slot="scope">
                        <div style="display: flex;align-items: center;justify-content: flex-start">
                            <div class="div-tag" v-if="scope.row.delFlag == '0'">激活</div>
                            <div class="div-tag red" v-else-if="scope.row.delFlag == '1'">未激活</div>
                            <div v-else>--</div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="序号" type="index" align="left" show-overflow-tooltip
                    min-width="80"></el-table-column>
                <el-table-column label="姓名" min-width="120" prop="organName" :formatter="NullFormatter" align="left"
                    show-overflow-tooltip></el-table-column>
                <el-table-column label="手机号" prop="wlTypeName" align="left" :formatter="NullFormatter"
                    show-overflow-tooltip></el-table-column>
                <el-table-column label="角色分类" min-width="120" prop="createTime" :formatter="formatter" align="left"
                    show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="150" fixed="right" header-align="left" align="left">
                    <template v-slot="scope">
                        <div class="btn-group">
                            <el-button text @click="handleView(scope.row)"
                                style="color: #046BCA;padding: 0px;">查看</el-button>
                            <el-button text @click="handleEdit(scope.row)"
                                style="color: #FAAD14;padding: 0px;">修改</el-button>

                            <!-- <el-button text @click="handleDelChange('1',scope.row)" v-if="scope.row.delFlag == '0'"
                                style="color: #D80A0D;padding: 0px;">停用</el-button>
                            <el-button text @click="handleDelChange('0',scope.row)" v-else
                                style="color: #07C09F;padding: 0px;">启用</el-button> -->
                        </div>
                    </template>
                </el-table-column>
            </el-table>
            <div style="width: 100%; margin-top: 20px;display: flex;justify-content: center;">
                <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
                    :current-page="pageIndex" :page-size="pageSize" :total="total" background
                    layout="total, sizes, prev, pager, next, jumper">
                </el-pagination>
            </div>
        </div>
        <add-and-edit v-if="aeVisible" :aeVisible="aeVisible" :aeType="aeType" :organId="organId" @aeClose="aeClose"
            @aeSuccess="aeSuccess" ref="addAndEdit"></add-and-edit>
    </section>
</template>
<script>
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'//yyyy-MM-dd HH:mm:ss
import REQ from '@/api/req'
import listTop from '../../../components/block/listTop.vue'
import AddAndEdit from './addAndEdit.vue';
export default {
    name: "tableList",
    components: {
        AddAndEdit,//新增修改
        listTop,
    },
    data() {
        return {
            loading: false, //表格加载
            tableData: [], //表格数据
            pageIndex: 1, //第几页
            pageSize: 10, //页条数
            total: 0, //总条数
            treeData: [],
            formData: {
                q: "",//关键字
                wlType: "",//组织类型
                delFlag: "",//状态
            },
            typeOptions: [],
            statusOptions: [
                { label: "正常", value: "0" },
                { label: "停用", value: "1" },
                { label: "已删除", value: "2" },
            ],
            selections: [],
            aeVisible: false,//新增修改弹框
            aeType: 'add',//新增修改类型
            organId: '',//修改需要传入，组织id
        };
    },
    created() {
        this.init();
    },
    methods: {
        init() {
            this.getTypeOptions()
            // this.search()
        },
        //搜索
        search() {
            this.pageIndex = 1;
            this.pageSize = 10;
            this.getTableData();
        },
        //重置
        reset() {
            this.formData = {
                name: "",
                type: this.wlType,
                status: "",
                time: "",
                onlyCurrent: false,//是否显示所有下级
            }
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
        getTableData() {
            // let params = {
            //     page: this.pageIndex,
            //     limit: this.pageSize,
            //     q: this.formData.q,
            //     delFlag: this.formData.delFlag,//状态：0正常，1删除
            //     wlType: this.formData.wlType,
            // }
            // let url = '/api/system/organ/list'
            // this.loading = true
            // REQ.getUrlEntry(params, url).then(res => {
            //     this.loading = false
            //     if (res.code == 0) {
            //         this.tableData = (res.data.list || [])
            //             .map(item => {
            //                 return {
            //                     ...item,
            //                     priority: item.priority ? item.priority : 0
            //                 }
            //             })
            //         this.total = res.data.totalCount || 0
            //     }else{
            //         this.tableData = []
            //         this.total = 0
            //     }
            // }).catch(err => {
            //     this.$message.error((err && err.response && err.response.data.message ? err.response.data.message : err) || '查询失败，请检查网络');
            //     this.loading = false
            // })
        },
        //一页多少条
        sizeChangeHandle(val) {
            this.pageSize = val;
            this.pageIndex = 1;
            this.getTableData();
        },
        //分页跳转
        currentChangeHandle(val) {
            this.pageIndex = val;
            this.getTableData();
        },
        handleAdd() {
            this.aeVisible = true
            this.aeType = 'add'
        },
        //修改
        handleEdit(val) {
            this.aeVisible = true
            this.aeType = 'edit'
            this.organId = val.organId
        },
        handleView(val) {
            this.aeVisible = true
            this.aeType = 'view'
            this.organId = val.organId
        },
        handleDel() {
            if (this.selections.length <= 0) {
                this.$message({ message: "请选择要删除的记录。", type: "warning" });
                return false
            }
            this.$confirm("确认删除选中记录吗？", "提示", {
                type: "warning",
            }).then(() => {
                let params = {};
                let ids = this.selections.map(item => item.organId)
                let url = '/api/system/organ/delete/' + ids.join(",")
                REQ.postUrlOp(params, url).then((res) => {
                    if (res.code == 0) {
                        this.$message({ message: "删除成功", type: "success" });
                        this.search()
                    } else {
                        this.$message.error(res.msg || res.message || "删除失败");
                    }
                }).catch(() => { this.$message.error("删除失败，请检查网络"); });
            })
        },
        handleDelChange(type, item) {
            this.$confirm("确认" + (type=='0' ? '启用' : '停用') + "选中记录吗？", "提示", {
                type: "warning",
            }).then(() => {
                let params = {
                    organId: item.organId,
                    delFlag: type, //状态0正常1停用2已删除
                }
                let url = '/api/system/organ/disable/' + item.organId
                REQ.postUrlOp(params, url).then((res) => {
                    if (res.code == 0) {
                        this.$message({ message: (type=='0'?'启用' : '停用') +"成功", type: "success" });
                        this.search()
                    } else {
                        this.$message.error(res.msg || res.message || (type=='0'?'启用' : '停用') + "失败");
                    }
                }).catch(() => { this.$message.error( (type=='0'?'启用' : '停用') +"失败，请检查网络"); });
            })
        },
        // 选择切换
        selectionChange: function (selections) {
            this.selections = selections;
        },
        getTypeOptions() {
            let params = {
                page: 1,
                limit: 999,
                status:0,//正常
            }
            let url = '/api/admin/role/list'
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    this.typeOptions = res.data.list|| []
                }
            }).catch(err => {
                this.$message.error(err);
            })
        },
        //新增修改弹框关闭
        aeClose() {
            this.aeVisible = false
        },
        //新增修改成功
        aeSuccess() {
            this.aeVisible = false
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
        //弹框提交
        aeSubmit() {
            this.$refs.addAndEdit.submit();
        },
        //列表数据为空时，显示--
        NullFormatter(row, column, cellValue, index) {
            if (cellValue === 0 || cellValue === '0') {
                return 0
            } else if (cellValue == '' || cellValue == null || cellValue == undefined) {
                return '--'
            } else {
                return cellValue
            }
        },

        //时间格式化
        formatter(row, column, cellValue, index) {
            if (cellValue && cellValue != '--') {
                return utils.date.formatDate(new Date(cellValue.replace(/-/g, '/')), 'yyyy-MM-dd HH:mm:ss');
            } else {
                return '--'
            }
        },
    },
};
</script>

<style lang="less" scoped>
.div-tag {
    display: block;
    border-radius: 2px;
    padding: 2px 10px;
    background: #E6F0FA;
    border: 1px solid #BFDEFF;
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 20px;
    text-align: center;
    color: #046BCA;
}

.red {
    border: 1px solid #FDDEDE;
    color: #D80A0D;
    background: #FEF0F0;
}

:deep(.el-table__header) {
    tr {
        th {
            background-color: #F5F7FA;

            .cell {
                color: #333;
                font-weight: 600;
            }
        }

        .el-table-fixed-column--right {
            background-color: #F5F7FA;
        }
    }
}

.el-pagination {
    :deep(.is-active) {
        background-color: #046BCA !important;
    }
}

.tableList {
    padding: 0px 10px;

    .right {

        background: #ffffff;
        overflow-x: hidden;
        overflow-y: auto;
        // height: calc(100vh - 70px);

        .div-btn {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 0px 0px 16px 0px;
        }
    }

    .line {
        border-bottom: 1px dashed #DCDFE6;
        margin: 16px 0px;
    }

    //按钮样式
    .button {
        display: flex;
        align-items: center;
        margin-bottom: 24px;
    }
}

.grid-content {
    display: flex;
    align-items: center;

    span {
        flex-shrink: 0;
        font-size: 14px;
        font-family: PingFang, PingFang-SC;
        color: #333333;
        line-height: 14px;
        margin-right: 10px;
    }
}

//按钮样式
.btn {
    display: flex;
    align-items: center;
    justify-content: flex-end;
}
</style>
