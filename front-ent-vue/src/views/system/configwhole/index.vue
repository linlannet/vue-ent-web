<template>
    <section class="configIndex">
        <listTop :title="$route.query.tableTitle || '全局配置'" :showSearch="false" :showFilter="false"
      :showAdd="false"></listTop>
        <div class="search">
            <!-- 参数配置-全局配置 -->
            <el-row :gutter="24">
                <el-col :span="10">
                    <div class="grid-content">
                        <span>配置项名称：</span>
                        <el-input maxlength="50" placeholder="请输入" clearable v-model="formData.cfgKey"></el-input>
                    </div>
                </el-col>
                <el-col :span="10">
                    <div class="grid-content">
                        <span>状态：</span>
                        <el-select v-model="formData.isDisabled" filterable placeholder="请选择">
                            <el-option v-for="(item,index) in isDisOption" :key="index" :label="item.label"
                                :value="item.value"></el-option>
                        </el-select>
                    </div>
                </el-col>
                <!-- <el-col :span="7">
                    <div class="grid-content">
                        <span>创建时间：</span>
                        <el-date-picker
                            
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
                </el-col> -->
                <el-col :span="4">
                    <div class="btn">
                        <el-button type="primary" color="#046BCA" @click="search">查询</el-button>
                        <el-button @click="reset">重置</el-button>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div class="button">
            <div class="leftBtn">
                <el-button type="primary" color="#046BCA" @click="add">新增</el-button>
                <el-button type="danger" color="#D80A0D" @click="del">删除</el-button>
                <!-- <el-upload style="margin:0px 8px;" :action="uploadUrl" :before-upload="handleImport"
                    :show-file-list="false" accept=".xls, .xlsx">
                    <el-button>导入</el-button>
                </el-upload>
                <el-button @click="handelClick('export')">导出 </el-button> -->
            </div>
            <div class="rightBtn">
                <el-button icon="refresh" @click="refresh">刷新</el-button>
            </div>
        </div>
        <el-table v-loading="loading" stripe :fit="true" :data="tableData" tooltip-effect="dark" style="width: 100%"
            cell-class-name="wioc-table-cell" header-row-class-name="wioc-el-table"
            @selection-change="selectionChange" :cell-style="cellStyle">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column label="序号" align="left" header-align="left" type="index" width="70"></el-table-column>
            <el-table-column prop="configId" label="配置项编码" align="left" min-width="150" header-align="left"
                :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
            <el-table-column prop="configKey" label="配置项名称" align="left" header-align="left" min-width="150"
                :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
            <el-table-column prop="configValue" label="配置项值" align="left" header-align="left" min-width="150"
                :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
            <el-table-column prop="remark" label="描述" align="left" header-align="left" min-width="150"
                :formatter="NullFormatter" show-overflow-tooltip></el-table-column>
            <el-table-column label="状态" align="center" min-width="80" class-name="statusDis" show-overflow-tooltip>
                <template v-slot="scope">
                    <div style="display:flex;align-items:center;justify-content:center">
                        <span class="tag"
                            :class="statusClassFilter(scope.row.isDisabled)">{{statusFilter(scope.row.isDisabled)}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="操作" align="left" width="150px" fixed="right">
                <template v-slot="scope">
                    <div class="btn-group">
                        <el-button  style="color:#046BCA;" type="info" link @click="handelClick('view',scope.row)">查看</el-button>
                        <el-button  type="info" link @click="handelClick('edit',scope.row)"
                            style="color:#FF9910;">修改</el-button>
                        <el-button type="info" link @click="handelClick('del',scope.row)"
                            style="color:#D80A0D;">删除</el-button>
                    </div>
                </template>
            </el-table-column>
        </el-table>
        <div class="pageBox" style="margin-top: 20px;display: flex;justify-content: center">
            <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle"
                :current-page="pageIndex" :page-size="pageSize" :total="total" background
                layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
        </div>
        <el-dialog :title="title" custom-class="organKpiDialog" v-model="vaVisible" width="63%"
            :close-on-click-modal="false" :append-to-body="false" @close="vaClose" top="10vh">
            <configIndexOpr v-if="vaVisible" :vaType="vaType" :dataInfo="dataInfo" ref="operate"
                @operateSuccess="operateSuccess"></configIndexOpr>
            <template #footer>
                <div class="dialog-footer" v-if="vaType == 'edit' || vaType == 'add'" style="text-align: center;">
                    <el-button @click="vaClose">取消</el-button>
                    <el-button type="primary" @click="vaSubmit" color="#046BCA">确定</el-button>
                </div>
                <div class="dialog-footer" v-else style="text-align: center;">
                    <el-button @click="vaClose">返 回</el-button>
                </div>
            </template>
        </el-dialog>
    </section>
</template>
<script>
import REQ from '@/api/req'
import configIndexOpr from '../operate/configIndexOpr.vue'
import API from '@/modules/front-base/api/index'
import listTop from '../../../components/block/listTop.vue'
export default {
    name:"configIndex",
    components:{
        configIndexOpr,listTop
    },
    data(){
        return{
            formData:{
                cfgKey:"",//配置项名称
                isDisabled:false,//是否禁用
                time:"",//创建时间
            },
            isDisOption:[
                {label:"全部",value:""},
                {label:"正常",value:false},
                {label:"停用",value:true},
            ],//是否禁用下拉
            tableData:[],//列表数据
            loading:false,//列表加载
            pageIndex: 1,//第几页
            pageSize: 10,//页条数
            total: 0,//总条数
            selections:[],//批量数据

            dataInfo:{},
            vaVisible:false,//弹框

            vaType:"add",//弹框类型,add,view,edit
            title:"新增",
            uploadUrl:SITE_CONFIG.baseUrl + '/api/app/member/sas/V3/clazzImport'+'?servCode=31078',//导入路径,
            // pickerOptions: {
            //     shortcuts: [{
            //         text: '最近一周',
            //         onClick(picker) {
            //             const end = new Date();
            //             const start = new Date();
            //             start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            //             picker.$emit('pick', [start, end]);
            //         }
            //     }, {
            //         text: '最近一个月',
            //         onClick(picker) {
            //             const end = new Date();
            //             const start = new Date();
            //             start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            //             picker.$emit('pick', [start, end]);
            //         }
            //     }, {
            //         text: '最近三个月',
            //         onClick(picker) {
            //             const end = new Date();
            //             const start = new Date();
            //             start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            //             picker.$emit('pick', [start, end]);
            //         }
            //     }]
            // },
        }
    },
    created(){
        this.getTableData();
    },
    methods:{
        //重置
        reset(){
            this.formData={
                cfgKey:"",//配置项名称
                isDisabled:false,//是否禁用
                time:"",//创建时间
            }
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
        //搜索
        search(){
            this.pageSize = 10;
            this.pageIndex = 1;
            this.getTableData();
        },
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
                this.delData([data.configId])
            }else if(type == 'export'){
                let token = sessionStorage.getItem("token");
                let ids=[]
                ids = this.selections.map(item=>item.configId)
                let params = {
                    url:"/api/app/member/sas/V3/clazzExport",
                    servCode:"31073",
                    token:token,
                    cfgKey:this.formData.cfgKey,
                    isDisabled:this.formData.isDisabled,
                }
                if(ids&&ids.length >0){
        params = Object.assign({}, params, {idArr:ids&&ids.length > 0 ? ids.join(',') : ' '});
      }
                let url="";
                url=SITE_CONFIG.baseUrl+params.url+'?';
                for (let i in params){
                    if(params[i]&&i!=="url"){
                        url+=`${i}=${params[i]}&`
                    }
                }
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
            }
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
                if(res.code === 0){
                    this.$message.success('导入成功!');
                    this.loading = true;
                    this.getTableData();
                }else{
                    this.$message.error(res.msg||"导入失败");
                }
            },err =>{
                this.$message.error('导入失败!');
            });
            return false;  //取消默认上传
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
                ids = this.selections.map(item=>item.configId)
                this.delData(ids)
            }
        },
        delData(ids){
            this.$confirm("确认删除选中记录吗？", "提示", {
                type: "warning",
            }).then(() => {
                REQ.postUrlOp(null,`/api/system/config/delete/${ids}`).then(res=>{
                    if (res.code == 0) {
                        this.$message({ message: "删除成功", type: "success" });
                        this.search()
                    }else{
                        this.$message.error(res.msg||"删除失败");
                }
                }).catch((err) => {
                    this.$message.error(err);
                });
            })
        },
        //确定
        vaSubmit(){
            this.$refs.operate.submit();
        },
        //弹框关闭
        vaClose(){
            this.vaVisible = false
        },
        operateSuccess(){
            this.vaVisible = false
            this.search();
        },
        //批量
        selectionChange(selections){
            this.selections = selections;
        },
        //单元格样式设置
        cellStyle(row, column, cellValue, index){
            // if(row.column.label == '打分项'){
            //     return"color: #1AA1FF;";
            // }
            // else if(row.column.label == '分数'){
            //     return"color: #E6554F;";
            // }
            // else {
            //     return""
            // }
        },
        //获取表格数据
        getTableData(){
            let params = {
                page : this.pageIndex,
                limit : this.pageSize,

                q:this.formData.cfgKey,
                isDisabled:this.formData.isDisabled,
            }
            // if(this.formData.time&&this.formData.time.length>0){
            //     params.createStartTime=this.formData.time[0]//开始时间
            //     params.createEndTime=this.formData.time[1]//结束时间
            // }
            this.loading = true
            REQ.getUrlEntry(params,'/api/system/config/list').then(res=>{
                if(res.code == 0){
                    this.total = res.data.totalCount
                    this.tableData = res.data.list || []
                }
                else {
                    this.total = 0
                    this.tableData =[]
                    this.$message.error(res.msg)
                }
                this.loading=false;
            }).catch(err=>{
                this.$message.error(err)
                this.loading=false;
            })
        },
        //列表数据为空时，显示--
        NullFormatter(row, column, cellValue, index){
            if(cellValue === '' || cellValue === null || cellValue === undefined){
                return '--'
            }else{
                return cellValue
            }
        },
        //时间格式化
        formatter(row, column, cellValue, index){
            //type YYYY-mm-dd HH:MM:SS
            if(cellValue && cellValue != '--'){
                return cellValue
            }else{
                return '--'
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
        },
        statusFilter(val) {
            switch (val) {
                case false :
                    return "正常";
                    break;
                case true :
                    return "停用";
                    break;
                case null :
                return "正常";
                break;
            }
        },
        statusClassFilter(str) {
            if (str == true) {
                return "red";
            } else if (str == false) {
                return "green";
            }else{
                return "green";
            }
        },
    },
}
</script>
<style lang="less" scoped>
.configIndex{
    height: calc(100vh - 70px);
    overflow-y: auto;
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
        :deep(.el-date-editor) {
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
    //列表状态样式
    :deep(.statusDis){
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
    //报到管理弹出框样式
    :deep(.el-dialog.organKpiDialog){
        border-radius: 16px;
        box-shadow: 0px 6px 16px rgba(0, 0, 0, 0.08), 0px 9px 28px rgba(0, 0, 0, 0.05), 0px 12px 48px rgba(0, 0, 0, 0.03);
        //头部标题样式
        .el-dialog__header{
            // padding: 0px;
            // padding: 24px 24px 0px 24px;
            border-bottom: 1px solid #E6E6E6;
        }
        //中部内容样式
        .el-dialog__body{
            // border-radius: 16px;
            padding:0px 0px 0px 0px;
            // padding: 16px;
            background: #F9F9F9;
            overflow: auto;
            max-height: 80vh;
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
        //底部按钮样式
        .el-dialog__footer{
            padding: 24px 24px 16px 24px;
            border-top:1px solid #E6E6E6;
        }
    }
}
:deep(.el-pagination.is-background .el-pager li.is-active) {
    background-color: #046BCA;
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
</style>
<style lang="css">
.el-tooltip__popper{ 
    max-width:30%;
}
</style>