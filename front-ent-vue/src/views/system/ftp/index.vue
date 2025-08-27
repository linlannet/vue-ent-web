<template>
    <section class="ftpIndex">
        <listTop :title="$route.query.tableTitle || '资源存储配置'" :showSearch="false" :showFilter="false" :showAdd="false">
        </listTop>
        <div class="search">
            <el-row :gutter="24">
                <el-col :span="7">
                    <div class="grid-content">
                        <span>服务器名称：</span>
                        <el-input placeholder="请输入" clearable v-model="formData.name"></el-input>
                    </div>
                </el-col>
                <el-col :span="7">
                    <div class="grid-content">
                        <span>状态：</span>
                        <el-select v-model="formData.isDisabled" placeholder="请选择">
                            <el-option v-for="(item, index) in statusOptions" :key="index" :label="item.label"
                                :value="item.value"></el-option>
                        </el-select>
                    </div>
                </el-col>
                <el-col :span="7">
                    <div class="grid-content">
                        <span>创建时间：</span>
                        <el-date-picker style="width: 100%;" value-format="YYYY-MM-DD HH:mm:ss" v-model="formData.time"
                            type="datetimerange" align="right" unlink-panels range-separator="至"
                            start-placeholder="开始日期时间" end-placeholder="结束日期时间" :shortcuts="pickerOptions.shortcuts">
                        </el-date-picker>
                    </div>
                </el-col>
                <el-col :span="3">
                    <div class="btn">
                        <el-button type="primary" @click="search" color="#046BCA">查询</el-button>
                        <el-button @click="reset">重置</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div class="button">
            <div class="leftBtn">
                <el-button type="primary" icon="Plus" @click="add" color="#046BCA">新增</el-button>
                <el-button @click="del" :disabled="this.selections.length <= 0">批量删除</el-button>
                <!--<el-button >配置访问用户名密码</el-button>-->
            </div>
            <!-- <div class="rightBtn">
                <el-button icon="el-icon-refresh-right" @click="refresh">刷新</el-button>
            </div> -->
        </div>
        <el-table v-loading="loading" :data="tableData" stripe :fit="true" cell-class-name="wioc-table-cell"
            header-row-class-name="wioc-el-table" tooltip-effect="dark" :highlight-current-row="true"
            @selection-change="selectionChange" :border="false" ref="tableRef" :max-height="540" style="width: 100%"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column label="序号" align="center" type="index" width="60"></el-table-column>
            <el-table-column prop="id" label="编号" align="left" min-width="100" header-align="left"
                :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
            <el-table-column prop="name" label="服务器名称" align="left" min-width="100" :formatter="NullFormatter"
                show-overflow-tooltip></el-table-column>
            <el-table-column prop="ip" label="服务器IP" align="left" min-width="100" :formatter="NullFormatter"
                show-overflow-tooltip></el-table-column>
            <el-table-column prop="port" label="端口号" align="left" min-width="100" :formatter="NullFormatter"
                show-overflow-tooltip></el-table-column>
            <el-table-column prop="ftpPath" label="存储路径" align="left" min-width="100" :formatter="NullFormatter"
                show-overflow-tooltip></el-table-column>
            <el-table-column prop="url" label="上传访问路径" align="left" min-width="120" :formatter="NullFormatter"
                show-overflow-tooltip></el-table-column>
            <el-table-column label="状态" align="left" min-width="80" class-name="statusDis" show-overflow-tooltip>
                <template v-slot="scope">
                    <div style="display:flex;align-items:center;justify-content:flex-start">
                        <span class="tag" :class="scope.row.isOpen == false ? 'red' : ''">{{ scope.row.isOpen == false ?
                            '停用'
                            : '正常' }}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="createTime" label="创建时间" align="left" min-width="120"
                show-overflow-tooltip></el-table-column>
            <el-table-column prop="priority" label="排序" align="left" min-width="80" :formatter="NullFormatter"
                show-overflow-tooltip></el-table-column>
            <el-table-column label="操作" align="left" width="150px" fixed="right">
                <template v-slot="scope">
                    <div class="btn-group">
                        <el-button text @click="handelClick('edit', scope.row)"
                            style="color: #FAAD14;padding: 0px;">修改</el-button>
                        <el-button text @click="handelClick('del', scope.row)"
                            style="color:#E6554F;padding: 0px;">删除</el-button>
                        <el-button text @click="handelClick('view', scope.row)"
                            style="color: #046BCA;padding: 0px;">查看</el-button>
                    </div>
                </template>
            </el-table-column>
        </el-table>
        <div class="pageBox" style="display: flex;justify-content: center">
            <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
                :current-page="pageIndex" :page-size="pageSize" :total="total" background
                layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
        </div>
        <el-dialog :title="title" class="organKpiDialog" v-model="vaVisible" width="63%" :close-on-click-modal="false"
            :append-to-body="false" @close="vaClose" top="10vh">
            <ftpIndexOpr v-if="vaVisible" :vaType="vaType" :dataInfo="dataInfo" ref="operate"
                @operateSuccess="operateSuccess">
            </ftpIndexOpr>
            <template #footer>
                <div class="dialog-footer" v-if="vaType == 'edit' || vaType == 'add'">
                    <el-button @click="vaClose">取消</el-button>
                    <el-button type="primary" @click="vaSubmit" color="#046BCA">确定</el-button>
                </div>
                <div class="dialog-footer" v-else>
                    <el-button @click="vaClose">返 回</el-button>
                </div>
            </template>
        </el-dialog>
    </section>
</template>
<script>
// import API from 'wioc-vue-base/src/api'
import listTop from '../../../components/block/listTop.vue'
import REQ from '@/api/req'
import ftpIndexOpr from './ftpIndexOpr.vue'
export default {
    name: "ftpIndex",
    components: {
        listTop,
        ftpIndexOpr,
    },
    data() {
        return {
            formData: {
                name: "",//服务器名
                isDisabled: "",//禁用状态
                time: "",//创建时间
            },
            statusOptions: [
                // { label: "全部", value: "" },
                { label: "停用", value: "1" },
                { label: "正常", value: "0" },
            ],//状态下拉
            tableData: [],//列表数据
            loading: false,//列表加载
            pageIndex: 1,//第几页
            pageSize: 10,//页条数
            total: 0,//总条数
            selections: [],//批量数据

            dataInfo: {},
            vaVisible: false,//弹框

            vaType: "add",//弹框类型,add,view,edit
            title: "新增",

            pickerOptions: {
                shortcuts: [{
                    text: '最近一周',
                    value: () => {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                        return [start, end]
                    },
                }, {
                    text: '最近一个月',
                    value: () => {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                        return [start, end]
                    },
                }, {
                    text: '最近三个月',
                    value: () => {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                        return [start, end]
                    },
                }]
            },
        }
    },
    created() {
        this.getTableData();
    },
    methods: {
        //重置
        reset() {
            this.formData = {
                name: "",//服务器名
                isDisabled: "",//禁用状态
                time: "",//创建时间
            }
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
        //搜索
        search() {
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
        //列表操作事件
        handelClick(type, data) {
            if (type == 'view') {
                //查看
                this.vaVisible = true
                this.vaType = 'view'
                this.dataInfo = data
                this.title = '查看'
            } else if (type == 'edit') {
                this.vaVisible = true
                this.vaType = 'edit'
                this.dataInfo = data
                this.title = '修改'
            } else if (type == 'del') {
                //删除
                this.delData([data.id])
            }
        },
        //新增
        add() {
            this.vaVisible = true
            this.vaType = 'add'
            this.title = '新增'
        },
        //删除
        del() {
            if (this.selections.length <= 0) {
                this.$message({ message: "请选择要删除的记录。", type: "warning" });
                return false
            } else {
                let ids = []
                ids = this.selections.map(item => item.id)
                this.delData(ids)
            }
        },
        delData(ids) {
            this.$confirm("确认删除选中记录吗？", "提示", {
                type: "warning",
            }).then(() => {
                let params = {}
                REQ.postUrlOp(params, "api/system/ftp/delete/" + ids).then(res => {
                    if (res.code == 0) {
                        this.$message({ message: "删除成功", type: "success" });
                        this.search()
                    } else {
                        this.$message.error(res.msg || "删除失败");
                    }
                }).catch((err) => {
                    this.$message.error(err);
                });
            })
        },
        //确定
        vaSubmit() {
            this.$refs.operate.submit();
        },
        //弹框关闭
        vaClose() {
            this.vaVisible = false
        },
        operateSuccess() {
            this.vaVisible = false
            this.search();
        },
        //批量
        selectionChange(selections) {
            this.selections = selections;
        },
        //获取表格数据
        getTableData() {
            let params = {
                page: this.pageIndex,
                limit: this.pageSize,

                name: this.formData.name,
                isDisabled: this.formData.isDisabled,
            }
            if (this.formData.time && this.formData.time.length > 0) {
                params.startTime = this.formData.time[0]//开始时间
                params.endTime = this.formData.time[1]//结束时间
            }
            this.loading = true
            REQ.getUrlEntry(params, "/api/system/ftp/list").then(res => {
                if (res.code == 0) {
                    this.total = res.data.totalCount
                    this.tableData = res.data.list || []
                } else {
                    this.tableData = []
                    this.total = 0
                }
                this.loading = false
            }).catch(err => {
                this.$message.error((err && err.response && err.response.data.message ? err.response.data.message : err) || '查询失败，请检查网络');
                this.loading = false
            })
        },

        //列表数据为空时，显示--
        NullFormatter(row, column, cellValue, index) {
            if (cellValue === '' || cellValue === null || cellValue === undefined) {
                return '--'
            } else {
                return cellValue
            }
        },
        //一页多少条
        sizeChangeHandle(val) {
            this.loading = true;
            this.pageSize = val;
            this.pageIndex = 1;
            this.getTableData()
        },
        //分页跳转
        currentChangeHandle(val) {
            this.loading = true;
            this.pageIndex = val;
            this.getTableData()
        },
    }
}
</script>
<style lang="scss" scoped>
.ftpIndex {
    padding: 0px 10px;

    //搜索框样式
    .search {
        padding-bottom: 16px;
        border-bottom: 1px dashed #E6E6E6;
        margin-bottom: 16px;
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
        }
    }

    //搜索按钮样式
    .btn {
        display: flex;
        align-items: center;
        justify-content: flex-end;

        :deep(.el-button--small) {
            padding: 8px 16px;
        }
    }

    //新增按钮样式
    .button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 24px;

        .leftBtn {
            display: flex;
            align-items: center;
        }

        :deep(.el-button--small) {
            padding: 8px 16px;
        }
    }

    .tag {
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
}
</style>
<style lang="css">
.el-tooltip__popper {
    max-width: 30%;
}
</style>
