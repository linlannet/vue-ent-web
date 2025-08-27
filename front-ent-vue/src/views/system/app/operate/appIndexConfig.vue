<template>
    <!-- 参数配置-键值配置 -->
    <section class="configPartsIndex">
        <div v-if="!vaVisible" >
            <listTop :title="$route.query.tableTitle || '配置'" :showBack="true" :showSearch="false" :showFilter="false"
                    :showAdd="false"></listTop>
            <!-- <div class="search">
                <el-row :gutter="24">
                    <el-col :span="7">
                        <div class="grid-content">
                            <span>应用名称：</span>
                            <el-input placeholder="请输入" clearable v-model="formData.name" :maxlength="50"></el-input>
                        </div>
                    </el-col>
                    <el-col :span="4">
                        <div class="grid-content">
                            <span>状态：</span>
                            <el-select v-model="formData.status" placeholder="请选择">
                                <el-option v-for="(item,index) in statusOptions" :key="index" :label="item.name" :value="item.cddValue"></el-option>
                            </el-select>
                        </div>
                    </el-col>
                    <el-col :span="8">
                        <div class="grid-content">
                            <span>应用名称：</span>
                            <el-date-picker
                                size="small"
                                value-format="yyyy-MM-dd HH:mm:ss"
                                v-model="formData.time"
                                type="datetimerange"
                                align="right"
                                unlink-panels
                                range-separator="至"
                                start-placeholder="开始日期时间"
                                end-placeholder="结束日期时间"
                                :picker-options="pickerOptions">
                            </el-date-picker>
                        </div>
                    </el-col>
                    <el-col :span="5">
                        <div class="btn">
                            <el-button type="primary" icon="Search" color="#046BCA" @click="search">搜索</el-button>
                            <el-button @click="reset">重置</el-button>
                        </div>
                    </el-col>
                </el-row>
            </div> -->
            <div class="button">
                <div class="leftBtn">
                    <el-button type="primary" @click="add">新增</el-button>
                    <el-button type="danger" @click="del" :disabled="this.selections.length<=0">删除</el-button>
<!--                    <el-upload-->
<!--                        style="margin:0px 8px;"-->
<!--                       :action="uploadUrl"-->
<!--                       :before-upload="handleImport"-->
<!--                       :show-file-list="false"-->
<!--                       accept=".xls, .xlsx"-->
<!--                    >-->
<!--                        <el-button type="primary">导入</el-button>-->
<!--                    </el-upload>-->
<!--                    <el-button type="primary" @click="exportData">导出</el-button>-->
                </div>
                <div class="rightBtn">
                    <el-button @click="refresh" icon="Refresh"></el-button>
                </div>
            </div>
            <el-table v-loading="loading" :data="tableData" stripe :fit="true" cell-class-name="wioc-table-cell"
                    header-row-class-name="wioc-el-table" tooltip-effect="dark" :highlight-current-row="true"
                    @selection-change="selectionChange" :border="false" ref="tableRef" :max-height="600" style="width: 100%"
                    >
                    <el-table-column type="selection" width="55"></el-table-column>
                    <el-table-column label="序号" align="center" type="index" width="80"></el-table-column>
                <el-table-column prop="id" label="编号" align="left" min-width="150" header-align="left" :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="appId" label="应用名称" align="left" min-width="100" :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="confKey" label="配置项键名称" align="left" min-width="150" :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="confName" label="配置项中文说明" align="left" min-width="140" :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="confCode" label="配置项代码" align="left" min-width="100" :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                <el-table-column prop="confValue" label="配置项值" align="left" min-width="200" :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
                
                <el-table-column label="状态" align="left" min-width="100" class-name="statusDis" show-overflow-tooltip>
                    <template v-slot="scope">
                        <div style="display:flex;align-items:center;justify-content:center">
                            {{scope.row.status==0?'未生效':scope.row.status==1?'后台使用':scope.row.status==2?'前台WORK使用':scope.row.status==3?'前台H5使用':scope.row.status==9?'禁用':'--'}}
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="createTime" label="创建时间" align="center" min-width="120" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" align="center" width="100px" fixed="right">
                    <template v-slot="scope">
                    <el-button text style="color: #FAAD14;padding: 0px;" @click="handelClick('edit', scope.row)">修改</el-button>
                    <el-button text style="color: #046BCA;padding: 0px;" @click="handelClick('view', scope.row)">查看</el-button>
                </template>
                </el-table-column>
            </el-table>
            <div class="pageBox">
                <el-pagination
                        @size-change="sizeChangeHandle"
                        @current-change="currentChangeHandle"
                        :current-page="pageIndex"
                        :page-size="pageSize"
                        :total="total"
                        background
                        layout="total, sizes, prev, pager, next, jumper">
                </el-pagination>
            </div>
        </div>
        <appIndexConfigOpr v-if="vaVisible" :vaType="vaType" @vaClose="vaClose" :dataInfo="dataInfo" ref="operate" @operateSuccess="operateSuccess"></appIndexConfigOpr>
    </section>
</template>
<script>
import REQ from '@/api/req'
import listTop from '../../../../components/block/listTop.vue'
import appIndexConfigOpr from "./appIndexConfigOpr.vue"

import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'
import { useSiteStore } from '@/modules/front-base/store'

export default {
    name:"configPartsIndex",
    components:{
        listTop,
        appIndexConfigOpr
    },
    data(){
        return{
            tableData:[],//列表数据
            loading:false,//列表加载
            pageIndex: 1,//第几页
            pageSize: 10,//页条数
            total: 0,//总条数
            selections:[],//批量数据

            dataInfo:"",
            vaVisible:false,//弹框
            vaType:"add",//弹框类型,add,view,edit
            title:"新增",
            uploadUrl:'/api/system/appsite/import',//导入路径
        }
    },
    created(){
        this.getTableData();
    },
    methods:{
        //刷新
        refresh(){
            this.getTableData()
        },
        //列表操作事件
        handelClick(type,data){
            if(type == 'view'){
                //查看
                this.vaVisible = true
                this.vaType = 'view'
                this.dataInfo = data
                this.title = '查看'
            }else if(type == 'edit'){
                this.vaVisible = true
                this.vaType = 'edit'
                this.dataInfo = data
                this.title = '修改'
            }else if(type == 'del'){
                //删除
                this.delData([data.id])
            }
        },
        //新增
        add(){
            this.vaVisible = true
            this.vaType = 'add'
            this.title = '新增'
        },
        //删除
        del(){
            if(this.selections.length<=0){
                this.$message({ message: "请选择要删除的记录。", type: "warning" });
                return false
            }else{
                let ids=[]
                ids = this.selections.map(item=>item.id)
                this.delData(ids)
            }
        },
        delData(ids){
            this.$confirm("确认删除选中记录吗？", "提示", {
                type: "warning",
            }).then(() => {
                let url="api/system/appsite/delete/"+ids.join(',')
                    REQ.postUrlOp({}, url).then(res => {
                    if (res.code == 0) {
                        this.$message({ message: "删除成功", type: "success" });
                        this.getTableData()
                    }else{
                        this.$message.error(res.msg||"删除失败");
                }
                }).catch((err) => {
                    this.$message.error(err);
                });
            })
        },
        //弹框关闭
        vaClose(){
            this.vaVisible = false
        },
        operateSuccess(){
            this.vaVisible = false
            this.getTableData()
        },
        //批量
        selectionChange(selections){
            this.selections = selections;
        },
        //获取表格数据
        getTableData(){
            let params = {
                appId:this.$route.query.dataInfo,
                page : this.pageIndex,
                limit : this.pageSize,
                orderBy: 0
            }
           let url="api/system/appsite/list"
            this.loading = true
            REQ.getUrlEntry(params,url).then(res=>{
                if(res.code == 0){
                    this.total = res.data.totalCount
                    this.tableData = res.data.list || []
                }
                else {
                    this.$message.error(res.msg)
                }
                this.loading=false;
            }).catch(err=>{
                this.$message.error(err)
                this.loading=false;
            })
        },
        //导入
        handleImport(file){
            let form = new FormData();
            form.append('file', file);
            API.request({
                method:"post",
                url: this.uploadUrl,
                headers:{
                    'Content-type': 'multipart/form-data'
                },
                data:form
            }).then(res=>{
                if(res.code == 0){
                    this.$message.success('导入成功!');
                    this.getTableData();
                }else{
                    this.$message.error(res.msg||"导入失败");
                }
            },err =>{
                this.$message.error('导入失败!');
            });
            return false;  //取消默认上传
        },
        setPermissionKey(str){
            str = str +','+ new Date().getTime();
            let result="";
            const publicKey = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCe8CvoI7GdrizIgtEdhf0W0UvEA4mL3YVv4zaMpIDA+yx7EhZTQO9REfgeGtNI7/mvCudxFFnnuCird51pv0JpcJ9G7OZcMFPompo+lBkPM3vOU4+O2K3xfg/nqNSr6GhLQXS/ZngsStwyAuDrQSMzqwj1kOH6pfuJFuF+83C6+wIDAQAB"
            const encryptor = new JSEncrypt()//创建
            encryptor.setPublicKey(publicKey)//配置公钥， 一般都为后端传输过来的
            result = encryptor.encrypt(str); // 加密
            return result
        },
        exportData(){
            let token = sessionStorage.getItem("token");
            let ids=[]
            ids = this.selections.map(item=>item.id)
            let params = {
                url:"/api/app/entry/conf/sasappsite/export"
            }
    //         if(ids&&ids.length >0){
    //     params = Object.assign({}, params, {idArr:ids&&ids.length > 0 ? ids.join(',') : ' '});
    //   }
            let url="";
            url=SITE_CONFIG.baseUrl+params.url+'?';
            for (let i in params){
                if(params[i]&&i!=="url"){
                    url+=`${i}=${params[i]}&`
                }
            }
            url += `permissionKey=${this.setPermissionKey(token)}`;
            let idsTip =''
                if(ids&& ids.length > 0){
                    idsTip = '已勾选的'+ids.length +'条'
                }else{
                    idsTip = '全部'
                }
                // url += `permissionKey=${this.setPermissionKey(token)}`;
                url += 'page=1&limit=30000';
                this.$confirm('此操作将导出' + idsTip + '数据, 请是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                window.open(url,'_blank');
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消导出'
                });
            });
        },
        //列表数据为空时，显示--
        NullFormatter(row, column, cellValue, index){
            if(cellValue == '' || cellValue == null || cellValue == undefined){
                return '--'
            }else{
                return cellValue
            }
        },
        //一页多少条
        sizeChangeHandle(val) {
            this.loading=true;
            this.pageSize = val;
            this.pageIndex = 1;
            this.getTableData()
        },
        //分页跳转
        currentChangeHandle(val) {
            this.loading=true;
            this.pageIndex = val;
            this.getTableData()
        }
    }
}
</script>
<style lang="scss" scoped>
.configPartsIndex{
    background: #FFFFFF;
    padding:0 24px 24px 24px;
    //搜索框样式
    .search{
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
        //输入框样式
        :deep(.el-input){
            .el-input__inner{
                height: 30px;
            }
            //清空图标样式
            .el-input__icon{
                line-height: 30px;
            }
        }
        //选择框样式
        :deep(.el-select){
            width: 100%;
            .el-input__inner{
                height: 30px;
                line-height: 30px;
            }
            .el-input__suffix{
                .el-input__suffix-inner{
                    .el-select__caret{
                        line-height: 30px;
                    }
                }
            }
        }
        //时间选择样式
        :deep(.el-date-editor ){
            width: 100%;
            height: 30px;
        }
    }
    //搜索按钮样式
    .btn{
        display: flex;
        align-items: center;
        justify-content: flex-end;
        :deep(.el-button--small){
            padding: 8px 16px;
        }
    }
    //新增按钮样式
    .button{
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 24px;
        .leftBtn{
            display: flex;
            align-items: center;
        }
        :deep(.el-button--small){
            padding: 8px 16px;
        }
    }
    :deep(.el-table){
        border-top-right-radius: 8px;
        border-top-left-radius: 8px;
        //表头背景颜色
        .wioc-el-table{
            th{
                background-color: #EEF5FF;
            }
        }
        //表格，斑马纹背景颜色
        .el-table__row--striped{
            td {
                background-color: #F7FBFF;
            }
        }
    }
    .pageBox{
        width: 100%; margin-top: 20px;display: flex;justify-content: center;
    }
    .tag {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2px;
            background: #e6f7ff;
            border: 1px solid #1AA1FF;
            line-height: 100%;
            font-size: 12px;
            // width: 40px;
            font-family: PingFang, PingFang-SC;
            color: #1AA1FF;
        }
        .orange {
            background: rgba(250, 173, 20, 0.1);
            color: #FAAD14;
            border: 1px solid #FAAD14;
        }
        .green {
            background: rgba(54, 170, 163, 0.1);
            color: #36AAA3;
            border: 1px solid #36AAA3;
        }
        .blue1{
            color: #1AA1FF;
            border: 1px solid #1AA1FF;
            background: #e6f7ff;
        }
        .red{
            border: 1px solid #E6554F;
            color: #FF4D4F;
            background: rgba(230, 85, 79, 0.1);
        }
}
.dialog-footer{
    text-align: right;
}
:deep(.organKpiDialog) {
    box-shadow: 0px 8px 30px rgba(9, 10, 26, 0.1);
    border-radius: 16px;

    .el-dialog__title {
        font-style: normal;
        font-weight: 500;
        font-size: 16px;
        line-height: 100%;
        color: #333333;
    }
    .el-dialog__header {
        padding: 24px;
        margin-right: 0px;
    }
    .el-dialog__body {
        padding: 0px 20px !important;
        background: #FFFFFF !important;
    }

    .el-dialog__footer {
        padding: 24px;
    }
}

</style>