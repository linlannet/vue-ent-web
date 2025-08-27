<template>
    <section class="xzqhIndex">
        <shrinkTitle :title="'目录'" v-show="!vaVisible">
            <template #tree>
                <div class="left">
                    <publicTree @handleNodeClick="handleNodeClick" :isIpt="true" :showTypeFilter="false"
                        :treenode="treenode" :firstAll="false" :apiUrl="'/api/system/comm/tree'" :treeParams="treeParams"
                        :defaultProps="defaultProps" :useList="false">
                    </publicTree>
                </div>
            </template>
        </shrinkTitle>
        <div class="right" v-show="!vaVisible">
            <listTop :title="$route.query.tableTitle || '行政区划管理'" :showSearch="false" :showFilter="false"
                :showAdd="false">
            </listTop>
            <div class="search">
                <el-row :gutter="24">
                    <el-col :span="20">
                        <div class="grid-content">
                            <span>关键字：</span>
                            <el-input v-model="formData.key" clearable placeholder="请输入"></el-input>
                        </div>
                    </el-col>
                    <el-col :span="4">
                        <div class="btn">
                            <el-button type="primary" @click="search" color="#046BCA" icon="Search">查询</el-button>
                            <el-button @click="reset">重置</el-button>
                        </div>
                    </el-col>
                </el-row>
            </div>
            <div class="button">
                <div class="leftBtn">
                    <el-button type="primary" @click="add" color="#046BCA">新增</el-button>
                    <el-button type="danger" @click="del" :disabled="this.selections.length <= 0">删除</el-button>
                    <!-- <el-upload style="margin:0px 8px;" :action="uploadUrl" :before-upload="handleImport"
                        :show-file-list="false" accept=".xls, .xlsx">
                        <el-button type="primary">导入</el-button>
                    </el-upload>
                    <el-button type="primary" @click="exportData">导出</el-button> -->
                    <!-- <el-button type="success" @click="initOrgan">初始化地域</el-button> -->
                </div>
            </div>
            <el-table v-loading="loading" :data="tableData" stripe :fit="true" cell-class-name="wioc-table-cell"
                header-row-class-name="wioc-el-table" tooltip-effect="dark" :highlight-current-row="true"
                @selection-change="selectionChange" :border="false" ref="tableRef" :max-height="540" style="width: 100%"
                @cell-dblclick="handleDoubleClick" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
                <el-table-column type="selection" width="55"></el-table-column>
                <el-table-column label="序号" align="left" header-align="left" type="index" width="60"></el-table-column>
                <el-table-column prop="code" label="行政区划编码" align="left" min-width="120" header-align="left"
                    :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="areatypeId" label="地域层级编码" align="left" header-align="left" min-width="120"
                    :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="name" label="行政区划名称" align="left" header-align="left" min-width="120"
                    :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column label="状态" align="left" min-width="80" class-name="statusText" show-overflow-tooltip>
                    <template v-slot="scope">
                        <div style="display:flex;align-items:center;justify-content:flex-start;">
                            <span class="tag" :class="scope.row.isDisplay == true ? '' : 'red'">{{
                                scope.row.isDisplay == true ? '正常' : '停用' }}</span>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="priority" label="排序" align="left" min-width="80" :formatter="NullFormatter"
                    show-overflow-tooltip></el-table-column>
                <el-table-column prop="createTime" label="创建时间" align="left" min-width="120"
                    show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" align="left" width="150" fixed="right">
                    <template v-slot="scope">
                        <div class="btn-group">
                            <el-button text @click="handelClick('view', scope.row)"
                                style="color: #046BCA;padding: 0px;">查看</el-button>
                            <el-button text @click="handelClick('edit', scope.row)"
                                style="color:#FAAD14;padding: 0px;">修改</el-button>
                            <el-button text @click="handelClick('del', scope.row)"
                                style="color:#E6554F;padding: 0px;">删除</el-button>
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
        <xzqhIndexOpr v-if="vaVisible" :vaType="vaType" :dataInfo="dataInfo" ref="operate"
            @operateSuccess="operateSuccess" @vaClose="vaClose">
        </xzqhIndexOpr>
        <!-- <organInitialize :organVisible="organVisible" :initiaData="initiaData" :organType="organType"
            :organGrade="organGrade" :gradeDis="false" @organCancel="organCancel" :initType="'xzqh'"></organInitialize> -->
    </section>
</template>
<script>
import xzqhIndexOpr from './xzqhIndexOpr.vue'
import REQ from '@/api/req'
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'//yyyy-MM-dd HH:mm:ss
// import organInitialize from '../../../components/dialog/organ-initialize.vue'
import shrinkTitle from '../../../components/block/shrinkTitle.vue'
import publicTree from "../../../components/tree/publicTree.vue";
import listTop from '../../../components/block/listTop.vue'
export default {
    name: "xzqhIndex",
    components: {
        shrinkTitle,
        publicTree,
        xzqhIndexOpr,
        listTop,
        // organInitialize,//地域初始化
    },
    data() {
        return {
            treeParams: {
                // status: '0',
                type: 'GLOBAL_XZQH',
            },
            defaultProps: {
                children: "children",
                label: "label",
                isLeaf: 'leaf',
                parentIdName: 'id',//id对应字段
            },
            treenode: false,//树节点是否刷新
            dialogTreeData: [],
            searchCode: "",//左侧树节点searchCode,与机构查询不一样，此处传searchCode

            formData: {
                key: "",
            },
            tableData: [],//列表数据
            loading: false,//列表加载
            pageIndex: 1,//第几页
            pageSize: 10,//页条数
            total: 0,//总条数
            selections: [],//批量数据

            dataInfo: {},//新增修改传入数据
            treeData: {},//左侧树传入数据
            vaVisible: false,//弹框

            vaType: "add",//弹框类型,add,view,edit
            title: "新增",

            // uploadUrl:SITE_CONFIG.baseUrl + '/api/app/member/sas/V3/xzqhImport',//导入路径 现改成何其诚这边接口20240206
            uploadUrl: '/api/app/member/sas/V3/clazzImport' + '?servCode=31077',//导入路径

            initiaData: {},//根节点数据
            organVisible: false,//机构初始化弹框显隐
            organGrade: "district",//机构层级
            organType: "",//机构类型
            showTree: true
        }
    },
    created() {
        this.getTableData();
    },
    methods: {
        //获取左侧树根节点数据
        // getInitiaData(data) {
        //     this.initiaData = data
        //     this.initiaData.areatypeId = data.searchCode
        // },
        //树点击事件
        handleNodeClick(data, wlType) {
            if (data && data.id != '') {
                this.dataInfo = data
                this.treeData = data
                // this.initiaData = data
                // this.initiaData.areatypeId = data.searchCode//得尽量选择根节点进行初始化
                this.pageSize = 10;
                this.pageIndex = 1;
                this.getTableData();
            }
            this.treenode = false
        },
        //重置
        reset() {
            this.formData = {
                key: "",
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
                let url = '/api/system/xzqh/delete/' + ids.join(',')
                REQ.postUrlOp(params, url).then(res => {
                    if (res.code == 0) {
                        this.$message({ message: "删除成功", type: "success" });
                        this.search()
                        this.treenode = true
                        setTimeout(() => {
                            this.treenode = false
                        }, 100)
                    } else {
                        this.$message.error(res.msg || "删除失败");
                    }
                }).catch((err) => {
                    this.$message.error(err);
                });
            })
        },
        //导入
        handleImport(file) {
            let form = new FormData();
            form.append('file', file);
            API.request({
                method: "post",
                url: this.uploadUrl,
                headers: {
                    'Content-type': 'multipart/form-data'
                },
                data: form
            }).then(res => {
                if (res.code === 0) {
                    this.$message.success('导入成功!');
                    this.search();
                    this.treenode = true
                    setTimeout(() => {
                        this.treenode = false
                    }, 100)

                } else {
                    this.$message.error(res.msg || "导入失败");
                }
            }, err => {
                this.$message.error('导入失败!');
            });
            return false;  //取消默认上传
        },
        //机构初始化
        initOrgan() {
            this.organType = 'DYJG'
            this.organVisible = true
        },
        //机构初始化弹框关闭
        organCancel() {
            this.organVisible = false
        },
        //弹框关闭
        vaClose() {
            this.vaVisible = false
        },
        operateSuccess() {
            this.vaVisible = false
            this.treenode = true
            setTimeout(() => {
                this.treenode = false
            }, 100)
            this.search();
        },
        // setPermissionKey(str){
        //     str = str +','+ new Date().getTime();
        //     let result="";
        //     const publicKey = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCe8CvoI7GdrizIgtEdhf0W0UvEA4mL3YVv4zaMpIDA+yx7EhZTQO9REfgeGtNI7/mvCudxFFnnuCird51pv0JpcJ9G7OZcMFPompo+lBkPM3vOU4+O2K3xfg/nqNSr6GhLQXS/ZngsStwyAuDrQSMzqwj1kOH6pfuJFuF+83C6+wIDAQAB"
        //     const encryptor = new JSEncrypt()//创建
        //     encryptor.setPublicKey(publicKey)//配置公钥， 一般都为后端传输过来的
        //     result = encryptor.encrypt(str); // 加密
        //     return result
        // },
        //导出
        exportData() {
            let token = sessionStorage.getItem("token");
            let ids = []
            ids = this.selections.map(item => item.id)
            let params = {
                url: "/api/app/member/sas/V3/clazzExport",
                servCode: "31072",
                token: token,
                parentId: this.treeData.id,
                q: this.formData.key
            }
            if (ids && ids.length > 0) {
                params = Object.assign({}, params, { idArr: ids && ids.length > 0 ? ids.join(',') : ' ' });
            }
            let url = "";
            url = SITE_CONFIG.baseUrl + params.url + '?';
            for (let i in params) {
                if (params[i] && i !== "url") {
                    url += `${i}=${params[i]}&`
                }
            }
            // url += `permissionKey=${this.setPermissionKey(token)}`;
            let idsTip = ''
            if (ids && ids.length > 0) {
                idsTip = '已勾选的' + ids.length + '条'
            } else {
                idsTip = '全部'
            }
            // url += `permissionKey=${this.setPermissionKey(token)}`;
            url += 'page=1&limit=30000';
            this.$confirm('此操作将导出' + idsTip + '数据, 请是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                window.open(url, '_blank');
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消导出'
                });
            });
        },
        getTableData() {
            let params = {
                servCode: "20013",
                page: this.pageIndex,
                limit: this.pageSize,
                parentId: this.treeData.id,
                q: this.formData.key
            }
            let url = '/api/system/xzqh/list'
            this.loading = true
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    this.total = res.data.totalCount
                    this.tableData = res.data.list || []
                }
                else {
                    this.$message.error(res.msg)
                }
                this.loading = false;
            }).catch(err => {
                this.$message.error((err && err.response && err.response.data.message ? err.response.data.message : err) || '查询失败，请检查网络');
                this.loading = false
            })
        },
        //批量
        selectionChange(selections) {
            this.selections = selections;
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
.xzqhIndex {
    display: flex;
    // max-height: calc(100vh - 70px);
    overflow-y: auto;
    padding: 0px 10px;

    .left {
        width: 260px;
        overflow-x: auto;
        overflow-y: hidden;
        // padding: 10px 0;
        background: #ffffff;
    }

    .right {
        border-left: 1px solid #DCDFE6;
        padding: 0px 10px;
        width: calc(100% - 260px);
        background: #ffffff;
        overflow-x: hidden;
        overflow-y: auto;

        .search {
            padding-bottom: 16px;
            margin-bottom: 16px;
            border-bottom: 1px dashed #E6E6E6;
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

            :deep(.el-button) {
                padding: 8px 16px;
            }
        }
    }

    //按钮样式
    .button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 24px;

        .leftBtn {
            display: flex;
            align-items: center;
        }

        :deep(.el-button) {
            padding: 8px 16px;
        }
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

    //管理弹出框样式
    :deep(.organKpiDialog) {
        box-shadow: 0px 8px 30px rgba(9, 10, 26, 0.1);
        border-radius: 16px;
        min-height: 400px;

        .el-dialog__title {
            font-style: normal;
            font-weight: 500;
            font-size: 16px;
            line-height: 100%;
            color: #333333;
        }

        .el-dialog__header {
            padding: 20px 20px 0 20px;
            margin-right: 0px;
        }

        .el-dialog__body {
            padding: 0px 0px !important;
            background: #FFFFFF !important;

            .dialog-main {
                min-height: 300px;
            }

            .dialog-footer {
                text-align: right;
                padding: 0 24px;
            }
        }
    }
}
</style>
