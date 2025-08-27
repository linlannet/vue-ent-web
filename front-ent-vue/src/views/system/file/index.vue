<template>
    <section class="file">
        <listTop :title="$route.query.tableTitle || '资源存储清单'" :showBack="false" :showSearch="false" :showFilter="false" :showAdd="false"></listTop>
        <div class="right">
            <!-- 资源管理-资源存储清单 -->
            <div class="search">
                <el-row :gutter="24" style="margin-bottom: 16px">
                    <el-col :span="6" style="margin-bottom: 16px">
                        <div class="grid-content">
                            <div class="title1" style="width: max-content;flex-shrink: 0">文件路径/名称：</div>
                            <div class="operate">
                                <el-input maxlength="50"  v-model="searchParams.q" placeholder="请输入" clearable></el-input>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="6" style="margin-bottom: 16px">
                        <div class="grid-content">
                            <div class="title">状态：</div>
                            <div class="operate">
                                <el-select v-model="searchParams.isDisabled"  placeholder="请选择">
                                    <el-option v-for="item in work1Option" :key="item.value" :label="item.label"
                                        :value="item.value">
                                    </el-option>
                                </el-select>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="8" style="margin-bottom: 16px">
                        <div class="grid-content">
                            <div class="title">创建时间：</div>
                            <div class="operate">
                                <el-date-picker v-model="createTime" type="daterange" range-separator="至"
                                    :picker-options="pickerOptions" start-placeholder="开始日期" end-placeholder="结束日期"
                                    value-format="YYYY-MM-DD">
                                </el-date-picker>
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="4">
                        <div class="btn">
                            <el-button  type="primary" color="#046BCA" @click="searchChange">查询</el-button>
                            <el-button s @click="reset">重置</el-button>
                        </div>
                    </el-col>
                </el-row>
            </div>
            <div style="border-bottom: 1px dashed #E6E6E6;margin-bottom:16px"></div>
            <div class="button">
                <!-- <el-button type="primary"   @click="handelClick()">新增</el-button> -->
                <el-button type="danger" :disabled="isDelBtn" color="#D80A0D" @click="handelClick('del')">删除</el-button>
                <!-- <el-button  @click="handelClick('add')" style="margin-right:8px">云存储配置</el-button>
                <el-upload ref='upload' :action="uploadUrl" :show-file-list="false" :limit="1" :headers="headers"
                    :on-success="(res, file) => handleAvatarSuccess(res, file)">
                    <el-button >上传文件</el-button>
                </el-upload> -->
                <!-- <div class="btn">
                    <el-button  :disabled="true" icon="refresh">刷新</el-button>
                </div> -->
            </div>
            <el-table v-loading="loading" stripe :fit="true" :data="tableData" tooltip-effect="dark" style="width: 100%"
                cell-class-name="wioc-table-cell" header-row-class-name="wioc-el-table"
                @selection-change="selectionChange">
                <el-table-column type="selection" width="55" />
                <el-table-column label="序号" align="center" type="index" width="60" />
                <el-table-column label="文件路径" prop="id" align="left" width="250" show-overflow-tooltip />
                <el-table-column label="资源种类编码" prop="resclassId" align="left" min-width="100"
                    :formatter="NullFormatter" show-overflow-tooltip />
                <el-table-column label="文件名称" prop="fileName" align="left" min-width="80" :formatter="NullFormatter"
                    show-overflow-tooltip />
                <el-table-column prop="createTime" label="创建时间" align="center" min-width="140" header-align="center"
                    :formatter="NullFormatter" show-overflow-tooltip />
                <el-table-column label="状态" prop="fileIsvalid" align="center" min-width="80" header-align="center"
                    :formatter="NullFormatter">
                    <template v-slot="scope">
                        <div style="display:flex;align-items:center;justify-content:center">
                            <span class="tag"
                                :class="scope.row.fileIsvalid ? 'green' : 'red'">{{ scope.row.fileIsvalid ? "正常" : "停用" }}</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="center" width="150px" fixed="right">
                    <template v-slot="scope">
                        <div class="btn-group">
                            <!--<el-button type="info" link @click="handelClick('edit', scope.row)">修改</el-button>-->
                            <el-button type="info" link style="color:#046BCA"  @click="handelClick('view', scope.row)">查看</el-button>
                        </div>
                    </template>
                </el-table-column>
            </el-table>
            <div class="pageBox" style="display: flex;justify-content: center; margin-top: 20px">
                <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
                    :current-page="pageIndex" :page-size="pageSize" :total="total" background
                    layout="total, sizes, prev, pager, next, jumper">
                </el-pagination>
            </div>
        </div>
        <fileEdit v-if="showDialogAdd" :editType="editType" :dataId="dataId" v-model:dialogVisible="showDialogAdd"
            @cancel="InfoCancel">
        </fileEdit>
        <fileInfo v-if="showDialoginfo" :dataId="dataId" v-model:dialogVisible="showDialoginfo" @InfoCancel="InfoCancel">
        </fileInfo>
    </section>
</template>
<script>
import REQ from '@/api/req'
import fileEdit from './fileEdit.vue'
import fileInfo from './fileInfo.vue'
import listTop from '../../../components/block/listTop.vue'
export default {
    name: "file",
    components: {
        fileEdit,
        fileInfo,
        listTop
    },
    data() {
        return {
            uploadUrl: SITE_CONFIG.fileUploadUrl,//上传地址
            filePrePath: SITE_CONFIG.filePrePath,//图片访问地址
            headers: {
                'token': sessionStorage.getItem('token')
            },//头像上传头部
            editType: '',
            showInfo: false,
            dataId: "",
            showDialogAdd: false,
            showDialoginfo: false,
            submitForm: {},
            work1Option: [
                {
                    label: '正常',
                    value: 1
                },
                {
                    label: '停用',
                    value: 0
                },
            ],
            createTime: [],
            searchParams: {
                q: "",
                isDisabled: "",
            },
            searchType: 'file',
            loading: false, //表格加载
            tableData: [], //表格数据
            pageIndex: 1, //第几页
            pageSize: 10, //页条数
            total: 0, //总条数
            delIds: [],
            isDelBtn: true,
            pickerOptions: {
                shortcuts: [{
                    text: '最近一周',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                        picker.$emit('pick', [start, end]);
                    }
                }, {
                    text: '最近一个月',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                        picker.$emit('pick', [start, end]);
                    }
                }, {
                    text: '最近三个月',
                    onClick(picker) {
                        const end = new Date();
                        const start = new Date();
                        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                        picker.$emit('pick', [start, end]);
                    }
                }]
            },
        };
    },
    created() {
        this.getTableData();
    },
    methods: {
        getTableData() {
            let params = {
                page: this.pageIndex, //当前页
                limit: this.pageSize, //显示条数
                q: this.searchParams.q,
                fileIsvalid: this.searchParams.isDisabled
            };
            if (this.createTime && this.createTime.length > 0) {
                params.startTime = this.createTime[0]
                params.endTime = this.createTime[1]
            }
            this.loading = true;
            REQ.getUrlEntry(params,'/api/system/file/list').then(res => {
                this.loading = false
                if (res.code == 0) {
                    this.tableData = res.data.list || []
                    this.total = res.data.totalCount
                } else {
                    this.tableData = []
                    this.total = 0
                    this.$message.error(res.msg)
                }
            }).catch((err)=>{
                this.loading = false
                this.$message.error(err.toString())
            })
        },
        //列表操作事件
        handelClick(type, data) {
            if (type == 'view') {
                //查看
                this.dataId = data.id
                this.showDialoginfo = true
                this.editType = 'view'
            } else if (type == 'edit') {
                this.dataId = data.id
                this.showDialogAdd = true
                this.editType = 'edit'
            } else if (type == 'add') {
                this.showDialogAdd = true
                this.editType = 'add'
            } else if (type == 'del') {
                //删除
                this.showDel()
            }
        },
        showDel() {
            this.$confirm("确认删除选中记录吗？", "提示", {
                type: "warning",
            })
                .then(() => {
                    let params = {
                        ids: this.delIds
                    };
                    REQ.postUrlOp(params,'/api/system/file/delete').then(res => {
                        if (res.code == 0 || res.code == "HA_OK") {
                            this.$message({ message: "删除成功", type: "success" });
                            this.searchChange();
                        } else {
                            this.$message.error("删除失败，请检查");
                        }
                    });

                })
                .catch(() => { });
        },
        //图片上传成功事件
        handleAvatarSuccess(res, file) {
            this.searchChange()
            this.$refs.upload.clearFiles(); //上传成功之后清除历史记录
        },
        //图片上传前事件
        beforeAvatarUpload(file) {
            const isLt2M = file.size / 1024 / 1024 < 3;
            let accept = ['image/jpg', 'image/jpeg', 'image/png']
            if (!accept.includes(file.type)) {
                this.$message.error('只能上传图片格式');
                return false;
            }
            if (!isLt2M) {
                this.$message.error("上传图片大小不能超过 3MB!");
            }
            return isLt2M;
        },
        //搜索
        searchChange() {
            this.loading = true;
            this.pageIndex = 1;
            this.pageSize = 10;
            this.getTableData();
        },
        //重置
        reset(val) {
            this.searchParams = {
                q: "",
                isDisabled: "",
            };
            this.createTime = []
            //   this.loading = true;
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
        //一页多少条
        sizeChangeHandle(val) {
            //   this.loading = true;
            this.pageSize = val;
            this.pageIndex = 1;
            this.getTableData();
        },
        //分页跳转
        currentChangeHandle(val) {
            //   this.loading = true;
            this.pageIndex = val;
            this.getTableData();
        },
        selectionChange(val) {
            var newVal = [];
            newVal = val.map((item) => {
                return item.id;
            });
            this.delIds = newVal;
            if (this.delIds.length > 0) {
                this.isDelBtn = false
            } else {
                this.isDelBtn = true
            }
            this.dataInfo = newVal.toString()

        },
        InfoCancel(val) {
            this.showDialogAdd = false
            this.showDialoginfo = false
            this.searchChange();
        },

        //列表数据为空时，显示--
        NullFormatter(row, column, cellValue, index) {
            if (cellValue === '' || cellValue === null || cellValue === undefined) {
                return '--'
            } else {
                return cellValue
            }
        },
        //时间格式化
        formatter(row, column, cellValue, index) {
            //type YYYY-mm-dd HH:MM:ss
            if (cellValue && cellValue != '--') {
                return timeFilter(new Date(cellValue.replace(/-/g, '/')), 'YYYY-mm-dd HH:MM');
            } else {
                return '--'
            }
        },
    }
};
</script>

<style lang="less" scoped>
.file {
    height: calc(100vh - 70px);
    overflow-y: auto;
    overflow-x: hidden;
    //按钮样式
    .button {
        display: flex;
        align-items: center;
        margin-bottom: 24px;

        //按钮样式
        .btn {
            width: 100%;
            display: flex;
            justify-content: flex-end;
        }
    }

    .search {

        //按钮样式
        .grid-content {
            display: flex;
            align-items: center;

            .title1 {
                display: inline-block;
                font-style: normal;
                min-width: 85px;
                font-size: 14px;
            }

            .title {
                text-align: right;
                min-width: 70px;
                font-style: normal;
                font-weight: 400;
                font-size: 14px;
            }

            .operate {
                width: 100%;

                :deep( .el-input__inner) {
                    height: 30px;
                    line-height: 30px;
                }

                :deep( .el-date-editor .el-range__icon) {
                    line-height: 24px;
                }

                :deep( .el-date-editor .el-range-separator) {
                    line-height: 24px;
                }

                :deep( .el-date-editor .el-range__close-icon ){
                    line-height: 24px;
                }
            }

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
                width: 100%;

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

        //按钮样式
        .btn {
            display: flex;
            align-items: center;
            justify-content: flex-end;

            :deep(.el-button) {
                padding: 8px 16px;
            }
        }
    }

    .tag {
        line-height: 15px;
        font-size: 12px;
        width: 50px;
        margin: 0 auto;
    }

    .green {
        border: 1px solid #52c41a;
        color: #52c41a;
        background: rgba(82, 196, 26, 0.1);
    }

    .red {
        border: 1px solid #C3221B;
        color: #C3221B;
        background: rgba(195, 34, 27, .1);
    }
}
:deep(.el-table__header) {
tr {
th {
background-color: #F5F7FA;

.cell {
color: #333;
font-weight: 600;
}}.el-table-fixed-column--right{
background-color: #F5F7FA;
}}}
.el-pagination {
:deep(.is-active) {
background-color: #046BCA !important;
}}
</style>
