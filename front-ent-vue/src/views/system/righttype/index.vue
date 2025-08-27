<template>
  <section class="righttype">
    <div class="right" v-show="showContent">
      <listTop :title="$route.query.tableTitle || '权限分类'" :showSearch="false" :showFilter="false"
                :showAdd="false"></listTop>
      <el-row  :gutter="24">
          <el-col :span="6">
          <fieldSearchTitle fieldName="类型名称：">
            <el-input
                placeholder="请输入"
                clearable
                v-model="searchParams.name"
              ></el-input>
          </fieldSearchTitle>
        </el-col>
        
        <el-col :span="6">
          <fieldSearchTitle fieldName="类型简称：">
            <el-input
                placeholder="请输入"
                clearable
                v-model="searchParams.sname"
              ></el-input>
          </fieldSearchTitle>
        </el-col>
        <el-col :span="8">
          <fieldSearchTitle fieldName="创建时间：">
            <el-date-picker
                v-model="timeSlot"
                type="daterange"
                value-format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"></el-date-picker>
          </fieldSearchTitle>
        </el-col>
        <el-col :span="4" style="margin-bottom:16px">
          <div class="btn">
            <el-button type="primary" @click="search" icon="Search" color="#046BCA">搜索</el-button>
            <el-button @click="reset">重置</el-button>
          </div>
        </el-col>
      </el-row>
      <div style="border: 1px dashed #E6E6E6;margin-bottom:16px"></div>
      <div class="button">
        <el-button type="primary" icon="Plus" @click="edit('add')">新增</el-button>
          <el-button type="danger" :disabled="isDelBtn" @click="handleDel('delBtn')">
            删除</el-button
          >
          <el-upload
                        style="margin:0px 8px;"
                        :action="uploadUrl"
                        :before-upload="handleImport"
                        :show-file-list="false"
                        accept=".xls, .xlsx"
                >
                    <el-button >导入</el-button>
                </el-upload>
                <el-button   @click="handelExport()">导出 </el-button>
      </div>
      <el-table v-loading="loading" :data="tableData" stripe :fit="true" cell-class-name="wioc-table-cell"
        header-row-class-name="wioc-el-table" tooltip-effect="dark" :highlight-current-row="true"
        @selection-change="selectionChange" :border="false" ref="tableRef" :max-height="540" style="width: 100%"
        @cell-dblclick="handleDoubleClick" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
        <el-table-column type="selection" width="50" header-align="left" align="left"></el-table-column>
        <el-table-column label="序号" type="index" header-align="left" align="left" show-overflow-tooltip
          min-width="60"></el-table-column>
        <el-table-column label="类型编码" min-width="100" prop="id" header-align="left" :formatter="NullFormatter"
          align="left" show-overflow-tooltip></el-table-column>
        <el-table-column label="类型名称" min-width="100" prop="name" :formatter="NullFormatter" header-align="left" align="left"
          show-overflow-tooltip> </el-table-column>
        <el-table-column label="类型简称" sortable min-width="160" prop="sname" :formatter="NullFormatter"
          header-align="left" align="left" show-overflow-tooltip></el-table-column>
        <el-table-column label="排序" sortable min-width="100" prop="priority" :formatter="NullFormatter" 
          header-align="left" align="left" show-overflow-tooltip></el-table-column>
        <el-table-column label="创建时间" sortable min-width="180" prop="createTime" :formatter="NullFormatter" 
          header-align="left" align="left" show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" width="100" fixed="right" header-align="left" align="left">
          <template v-slot="scope">
            <div class="btn-group">
              <el-button text @click="handleSee(scope.row)" style="color:#046BCA;padding: 0px;">查看</el-button>
              <el-button text @click="handleEdit(scope.row)" style="color: #FAAD14;padding: 0px;">修改</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div class="pageBox" style="display: flex; justify-content: center; margin-top: 20px">
        <el-pagination
          @size-change="sizeChangeHandle"
          @current-change="currentChangeHandle"
          :current-page="pageIndex"
          :page-size="pageSize"
          :total="total"
          background
          layout="total, sizes, prev, pager, next, jumper"
        >
        </el-pagination>
      </div>
    </div>
    <righttypeAdd
      v-if="showDialogAdd"
      :editType="editType"
      :dataId="dataId"
      dialogVisible="showDialogAdd"
      @editSuccess="editSuccess"
      @cancel="showDialogAdd=false,showContent=true">
    </righttypeAdd>
    <righttypeInfo
      v-if="showDialoginfo"
      :dataId="dataId"
      dialogVisible="showDialoginfo"
      @cancel="showDialoginfo=false,showContent=true">
    </righttypeInfo>
  </section>
</template>
<script>
import righttypeAdd from './righttypeAdd.vue'
import righttypeInfo from './righttypeInfo.vue'
import REQ from '@/api/req'
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'//yyyy-MM-dd HH:mm:ss
import listTop from '../../../components/block/listTop.vue'
import fieldSearchTitle from '../../../components/migration/form/field-search-title.vue'
export default {
  name: "righttype",
  components: {
    righttypeAdd,
    righttypeInfo,
    listTop,
    fieldSearchTitle
  },
  data() {
    return {
      searchParams: {
        name:"",
        sname:"",
        startTime:"",
        endTime:""
      },
      timeSlot:[],
      searchType:"righttype",
      showContent:true,
      showDialog: false,
      showInfo:false,
      pageIndex: 1, //第几页
      pageSize: 10, //页条数
      total: 0, //总条数
      selections: [], //多选数据
      isDelBtn: true,
      clickTree:0,//首次点击不传treeid
      tableData: [], //表格数据
      loading: false,
      showDialogAdd:false,
      dataId:'',//列表传的id
      showDialoginfo:false,
      uploadUrl:'/api/app/member/sas/V3/clazzImport'+'?servCode=31086',//导入路径,
    };
  },
  created() {
    this.loading = true;
    this.getTableData();
  },
  methods: {
    //重置
    reset(val) {
      this.loading = true;
      this.timeSlot = []
      this.searchParams = {
        name:"",
        sname:"",
        startTime:"",
        endTime:""
      };
      this.pageSize = 10;
      this.pageIndex = 1;
      this.getTableData();
    },
    //搜索
    search(val) {
      this.loading = true;
      this.pageIndex = 1;
      this.pageSize = 10;
      this.getTableData();
    },
     
    getTableData() {
      let params = {
        name:this.searchParams.name,
        sname:this.searchParams.sname,
        startTime:this.timeSlot[0],
        endTime:this.timeSlot[1],
        page: this.pageIndex,
        limit: this.pageSize,
      };
        REQ.getUrlEntry(params,"/api/system/righttype/list").then(res=>{
        this.loading = false;
        if (res.code == 0) {
          this.tableData = res.data.list || [];
          this.total = res.data.totalCount;
        } else {
          this.$message.error(res.msg);
        }
      
      });
    },
    //批量
    selectionChange(val) {
      this.selections = val;
      var newVal = [];
      newVal = val.map((item) => {
        return item.id;
      });
      this.delIds = newVal;
      if (this.delIds == "") {
        this.isDelBtn = true;
      } else {
        this.isDelBtn = false;
      }
    },
    //导出
    handelExport(){
      let token = sessionStorage.getItem("token");
      let ids=[]
      ids = this.selections.map(item=>item.id)
      let params = {
        url:"/api/app/member/sas/V3/clazzExport",
        servCode:"31082",
        token:token,
      }
      if(ids&&ids.length >0){
        params = Object.assign({}, params, {idArr:ids&&ids.length > 0 ? ids.join(',') : ' '});
      }
      if (this.searchParams)
        params = Object.assign({}, params, this.searchParams);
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
    edit(val){//新增
      this.editType='add'
      this.showContent = false
      this.showDialogAdd=true
    },
    handleEdit(val){//操作修改
        this.editType='modify'
        this.dataId = val.id.toString();
        this.showContent = false
      this.showDialogAdd=true
    },
    editSuccess(){
      this.showContent = true
      this.showDialogAdd = false;
      this.getTableData()
    },
    handleSee(val){
      this.dataId = val.id.toString();
      this.showDialoginfo = true
      this.showContent = false
    },
    
    handleDel(val){//操作删除
      if(val == 'delBtn'){
        this.$confirm("确认删除选中记录吗？", "提示", {
              type: "warning",
            })
        .then(() => {
                REQ.postUrlOp({},"/api/system/righttype/delete/" + this.delIds).then(res=>{
                  if (res.code == 0 || res.code == "HA_OK") {
                    this.$message({ message: "删除成功", type: "success" });
                    this.getTableData();
                  } else {
                    this.$message.error("删除失败，请检查");
                  }
                });
              })
              .catch(() => {});
      }else{
        REQ.postUrlOp({},"/api/system/righttype/delete/" + val.ids).then(res=>{
          if (res.code == 0 || res.code == "HA_OK") {
            this.$message({ message: "删除成功", type: "success" });
            this.getTableData();
          } else {
            this.$message.error("删除失败，请检查");
          }
        });
      }
    },

    //一页多少条
    sizeChangeHandle(val) {
      this.loading = true;
      this.pageSize = val;
      this.pageIndex = 1;
      this.getTableData();
    },
    //分页跳转
    currentChangeHandle(val) {
      this.loading = true;
      this.pageIndex = val;
      this.getTableData();
    },
   
   
  },
  watch:{
      $route(to, from) {
        this.treenode = true
        if (to.path != from.path) {
          this.getTableData();
        }
      }
    }
};
</script>
<style lang="scss" scoped>
.righttype {
  display: flex;
  .right {
    width: 100%;
    background: #ffffff;
    padding: 24px;
    box-shadow: 0 8px 30px rgba(9, 10, 26, 0.1);
    border-radius: 30px;
    // min-height: calc(100vh - 70px);
    height: calc(100vh - 70px);
    overflow-y: auto;
    overflow-x: hidden;
    .search {
      padding-bottom: 16px;
      border-bottom: 1px dashed #e6e6e6;
      .grid-content {
        display: flex;
        // align-items: center;
        //输入框样式
        span {
          font-size: 14px;
          line-height: 34px;
          white-space: nowrap;
        }
        :deep(.el-form-item__content) {
          width: 150px;
        }
        :deep(.el-input ){
          // width:100px;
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
      }
      //按钮样式
      .btn {
        // wid
        margin-top: 20px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
      }
    }
    //按钮样式
    .button {
      display: flex;
      align-items: center;
      margin: 16px 0px;
      .btn {
        width: 100%;
        display: flex;
        justify-content: flex-end;
      }
    }
  }
}
</style>
