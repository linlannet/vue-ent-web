<template>
    <section class="indexPage">
        <div v-if="showContent">
            <listTop :title="$route.query.tableTitle || '消息中心'" :showBack="false" :showSearch="false" :showFilter="false" :showAdd="false"></listTop>
            <div class="div-search-box" style="border-bottom: 1px dashed #E6E6E6;">
                <div class="search-item">
                    <span>标题：</span>
                    <el-input maxlength="50"  style="width: 100%" v-model="searchForm.title" placeholder="请输入" clearable></el-input>
                </div>
                <div class="search-item">
                    <span>类型：</span>
                    <el-select style="width: 100%" v-model="searchForm.type" placeholder="请选择"  clearable>
                        <el-option v-for="(item, index) in selectOptions" :key="index" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </div>
                <div class="search-item" style="margin: 0;justify-content: flex-end;">
                    <el-button  @click="handleSearch" color="#046BCA" type="primary">查询</el-button>
                    <el-button  @click="handleReset">重置</el-button>
                </div>
            </div>
            <div class="div-btn">
                <div>
                    <el-button @click="handleAdd" color="#046BCA" type="primary">新增</el-button>
                    <el-button color="#D80A0D" :disabled="multipleSelection.length === 0"  type="danger"
                        @click="moreDel">删除</el-button>
                </div>
                <el-button @click="handleSearch"  icon="refresh">刷新</el-button>
            </div>
            <div class="div-table">
                <el-table v-loading="loading" stripe fit ref="wiocMultipleTable" :data="tableData" tooltip-effect="dark"
                    style="width: 100%" cell-class-name="wioc-table-cell"
                    header-row-class-name="wioc-el-table" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" align="center" width="30"></el-table-column>
                    <el-table-column label="序号" align="center" type="index" width="60"></el-table-column>
                    <el-table-column prop="status" label="状态" align="center" show-overflow-tooltip min-width="100">
                        <template v-slot="scope">
                            <span class="div-tag" v-if="scope.row.status == '0'">未启用</span>
                            <span class="div-tag tag-blue" v-else-if="scope.row.status == '1'">正常</span>
                            <span class="div-tag tag-red" v-else-if="scope.row.status == '2'">关闭</span>
                            <span class="div-tag" v-else>--</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="title" label="标题" align="left" show-overflow-tooltip min-width="200"
                    :formatter="NullFormatter"></el-table-column>
                    <el-table-column prop="type" label="类型" align="left" :formatter="NullFormatter"
                        min-width="100">
                        <template v-slot="scope">
                            <span class="tag2" v-if="scope.row.type == '1'">通知</span>
                            <span class="tag2 green" v-if="scope.row.type == '2'">公告</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="createTime" label="创建时间" align="center" show-overflow-tooltip min-width="120"
                        :formatter="NullFormatter"></el-table-column>
                    <el-table-column fixed="right" label="操作" align="center" width="150">
                        <template v-slot="scope">
                            <el-button @click="handleView(scope.row.id)" type="info" link>
                                <span style="color:#046BCA;">查看</span>
                            </el-button>
                            <el-button @click="handleEdit(scope)" type="info" link>
                                <span style="color:#FF9910;">修改</span>
                            </el-button>
                            <el-button @click="handleDel(scope)" type="info" link>
                                <span style="color:#D80A0D;">删除</span>
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div style="margin-top: 20px;display: flex;justify-content: center;">
                <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
                    :current-page="pageIndex" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
                    :total="total" background class="pagination">
                </el-pagination>
            </div>
        </div>
        <memberMessageView v-if="showDialog" v-model:dialogVisible="showDialog" :dataInfo="dataInfo"
            @InfoCancel="InfoCancel">
        </memberMessageView>
    </section>
</template>

<script>
import REQ from '@/api/req'
import getTableData from "../../../utils/getTableData"
import memberMessageView from "./memberMessageView.vue"
import listTop from '../../../components/block/listTop.vue'
export default {
    name: "indexPage",
    components: {
        memberMessageView,listTop
    },
    mixins: [getTableData],
    data() {
        return {
            searchForm: {
                title: "",
                type:'',
            },
            selectOptions: [
                { label: "通知", value: "1" },
                { label: "公告", value: "2" },
            ],
            selectZOptions:[],//子类型
            selectOptions2: [
                { label: "未启用", value: "0" },
                { label: "正常", value: "1" },
                { label: "关闭", value: "2" },
            ],
            tableData: [],
            apiParams: {
            },
            showContent: true,
            showDialog: false,
            dataInfo: null,
            urlPath:"/api/notice/notice/list"
        }
    },
    watch: {
        searchForm: {
            handler(val) {
                this.searchParams = {
                    title: val.title,
                    type:val.type,
                }
            },
            deep: true,
        }
    },
    methods: {
        //查询
        handleSearch() {
            this.loading = true;
            this.pageIndex = 1;
            this.pageSize = 10;
            this.getTableData();
        },
        //重置
        handleReset() {
            this.searchForm = {
                title: "",
                type:'',
            }
            this.selectZOptions = []
            this.searchParams = null
            this.loading = true;
            this.pageIndex = 1;
            this.pageSize = 10;
            this.getTableData();
        },
        //新增
        handleAdd() {
            this.$router.push({
                name: "sas-global-messageCenter-edit",
                query: {
                    editType: "add"
                }
            })
        },
        // //修改
        handleEdit(scope) {
            this.$router.push({
                name: "sas-global-messageCenter-edit",
                query: {
                    id: scope.row.id,
                    editType: "edit"
                }
            })
        },
        // //多选删除
        moreDel() {
            this.$confirm('确定是否删除?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                REQ.postUrlOp(null,`/api/notice/notice/delete/${this.multipleSelection.map(i => i.id)}`).then(res => {
                    if (res.code == 0) {
                        this.$message({
                            type: 'success',
                            message: '删除成功!'
                        });
                        this.handleSearch()
                    } else {
                        this.$message.error("删除失败！")
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });
            });
        },
        // //删除
        handleDel(scope) {
            this.$confirm('确定是否删除?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                REQ.postUrlOp(null,`/api/notice/notice/delete/${scope.row.id}`).then(res => {
                    if (res.code == 0) {
                        this.$message({
                            type: 'success',
                            message: '删除成功!'
                        });
                        this.handleSearch()
                    } else {
                        this.$message.error("删除失败！")
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消删除'
                });
            });
        },
        //查看
        handleView(id) {
            this.dataInfo = id
            this.showDialog = true
            this.showContent = false
        },
        //查看取消
        InfoCancel() {
            this.showDialog = false
            this.showContent = true
        },
        //列表数据为空时，显示--
        NullFormatter(row, column, cellValue, index) {
            if (cellValue === '' || cellValue === null || cellValue === undefined) {
                return '--'
            } else {
                return cellValue
            }
        },
    }
}
</script>

<style lang="less" scoped>
.indexPage {
    min-height: calc(100vh - 70px);
    box-sizing: border-box;
    overflow: hidden;
    .div-search-box {
        padding-bottom: 16px;
        display: flex;
        align-items: center;
        gap: 24px;
        justify-content: space-between;

        .search-item {
            width: 33.3%;
            display: flex;
            align-items: center;

            span {
                flex-shrink: 0;
            }
        }
    }

    .div-btn {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 16px 0;
    }
    :deep( .el-table--scrollable-x .el-table__body-wrapper) {
        overflow-x: auto;

        /* 设置滚动条的样式 */
        ::-webkit-scrollbar {
            width: 12px;
        }

        /* 滚动槽 */
        ::-webkit-scrollbar-track {
            -webkit-box-shadow: inset006pxrgba(0, 0, 0, 0.3);
            border-radius: 10px;
        }

        /* 滚动条滑块 */
        ::-webkit-scrollbar-thumb {
            border-radius: 10px;
            background: rgba(0, 0, 0, 0.1);
            -webkit-box-shadow: inset006pxrgba(0, 0, 0, 0.5);
        }

        ::-webkit-scrollbar-thumb:window-inactive {
            background: rgba(255, 0, 0, 0.4);
        }
    }
}

.div-tag {
    padding: 2px 5px;
    min-width: 28px;
    width: max-content;
    background: rgba(54, 170, 163, 0.1);
    border: 1px solid #36AAA3;
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 100%;
    text-align: center;
    height: 16px;
    color: #36AAA3;
    margin: 0 auto;
}
.tag-blue {
    padding: 2px 5px;
    min-width: 28px;
    width: max-content;
    background: #E6F0FA;
    border: 1px solid #BFDEFF;
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 100%;
    text-align: center;
    height: 16px;
    color: #046BCA;
    margin: 0 auto;
}

.tag-red {
    padding: 2px 5px;
    min-width: 28px;
    width: max-content;
    background: #FEF0F0;
    border: 1px solid #FDDEDE;
    font-family: 'PingFang SC';
    font-style: normal;
    font-weight: 400;
    font-size: 12px;
    line-height: 100%;
    text-align: center;
    height: 16px;
    color: #D80A0D;
    margin: 0 auto;
}
.red {
    border: 1px solid #E6554F;
    color: #E6554F;
    background: rgba(230, 85, 79, 0.1);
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
.tag2 {
    color: #046BCA;
    text-align: center;
    font-family: "PingFang SC";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: -0.01px;
    padding: 2px 5px;
    border-radius: 2px;
    border: 1px solid #0B98E7;
}
.green{
    color: #67C23A;
    border: 1px solid #B3E09C;
}
</style>
<style lang="css">
.el-tooltip__popper{
    max-width:30%;
}
</style>