<template>
  <section class="dictCategory">
    <div v-if="showContent">
      <listTop :title="$route.query.tableTitle || '数据字典分类'" :showSearch="false" :showFilter="false" :showAdd="false">
      </listTop>
      <classificationSearch @searchChange="searchChange" @reset="reset"></classificationSearch>
      <div style="border: 1px dashed #E6E6E6;margin-bottom:16px"></div>
      <div class="button">
        <el-button type="primary" @click="showAdd" color="#046BCA">新增</el-button>
        <!-- <el-button
          :disabled="isDelBtn"
          type="warning"
          @click="showEdit"
          >修改</el-button
        > -->
        <el-button :disabled="isDelBtn" type="danger" @click="showDel" color="#D80A0D">删除</el-button>
        <!-- <el-upload style="margin:0px 8px;" :action="uploadUrl" :before-upload="handleImport" :show-file-list="false"
          accept=".xls, .xlsx">
          <el-button >导入</el-button>
        </el-upload>
        <el-button  @click="handelExport()">导出 </el-button> -->
      </div>
      <m-table :loading="loading" :columns="columns" :data="tableData" :align="align" :showBatchDelete="true"
        :showOperation="true" :showEdit="true" @handleEdit="showEdit" :operationWith="100"
        @selectionChange="selectionChange"></m-table>
      <div class="pageBox" style="margin-top: 20px;display: flex;justify-content: center;">
        <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageIndex"
          :page-size="pageSize" :total="total" background layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
      </div>
    </div>
    <!-- 新增数据字典分类 -->
    <!-- <el-dialog
      :title="dialDelTitle"
      v-model="dialDelVisible"
      v-if="dialDelVisible"
      append-to-body
      :close-on-click-modal="false"
      class="my-dialog"
      width="65%" top="10vh"
      @close="cancleClick"
    > -->
    <div v-if="showDictCategory" class="labelAdd">
      <editTop :title="dialDelTitle" :showBtn="false" useCancel="true" @cancel="cancleClick"></editTop>
      <div>
        <el-row :gutter="24">
          <el-col :span="12">
            <field-item-title fieldName="类型名称" IsRequired="true">
              <el-input v-model="formData.name1" placeholder="请输入" maxLength="50"></el-input>
            </field-item-title>
          </el-col>
          <el-col :span="12">
            <field-item-title fieldName="类型分类" IsRequired="false">
              <el-select v-model="formData.typeClass" placeholder="请选择">
                <el-option v-for="(item, index) in typeClassificationOption" :key="index" :label="item.name"
                  :value="item.cddValue"></el-option>
              </el-select>
            </field-item-title>
          </el-col>

          <el-col :span="12">
            <field-item-title fieldName="类型模式" IsRequired="true">
              <el-select v-model="formData.typeMode" placeholder="请选择">
                <el-option v-for="(item, index) in tpyePatternOption" :key="index" :label="item.name"
                  :value="item.value"></el-option>
              </el-select>
            </field-item-title>
          </el-col>
          <el-col :span="12">
            <field-item-title fieldName="快速码" IsRequired="true">
              <el-input placeholder="请输入" clearable v-model="formData.searchCode" maxLength="50"></el-input>
            </field-item-title>
          </el-col>
          <el-col :span="12">
            <field-item-title fieldName="字典编码" IsRequired="true">
              <el-input placeholder="请输入" :disabled="isAdd == '20'" clearable v-model="formData.id"
                maxLength="50"></el-input>
            </field-item-title>
          </el-col>
          <el-col :span="12">
            <field-item-title fieldName="排序码" IsRequired="true">
              <!-- <el-input placeholder="只能输入数字" clearable v-model="formData.priority"
                oninput="value=value.replace(/[^\d]/g,'')" maxLength="50"></el-input> -->
              <el-input-number placeholder="请输入" clearable v-model="formData.priority" controls-position="right"
                :min="0" :max="9999"></el-input-number>
            </field-item-title>
          </el-col>
          <el-col :span="12">
            <field-item-title fieldName="字典引用名称">
              <el-input placeholder="请输入" clearable v-model="formData.typeRef" maxLength="50"></el-input>
            </field-item-title>
          </el-col>
          <el-col :span="24">
            <field-item-title fieldName="标签描述">
              <el-input placeholder="请输入" clearable :rows="2" show-word-limit maxlength="200" type="textarea"
                v-model="formData.description"></el-input>
            </field-item-title>
          </el-col>
        </el-row>
      </div>
      <div class="footer-btn">
        <el-button @click="cancleClick">取消</el-button>
        <el-button type="primary" @click="confirmDialDel" color="#046BCA">确定</el-button>
      </div>
    </div>
    <!-- </el-dialog> -->
  </section>
</template>
<script>
import REQ from '@/api/req'
import classificationSearch from "../../../components/migration/search/classificationSearch.vue";
import MTable from "../../../components/migration/table/mTable.vue";
import fieldItemTitle from '../../../components/migration/form/field-item-title.vue'
import API from '@/modules/front-base/api/index'
import listTop from '../../../components/block/listTop.vue'
import editTop from '../../../components/block/editTop.vue'
export default {
  name: "dictCategory",
  components: {
    classificationSearch,
    MTable,
    fieldItemTitle,
    listTop,
    editTop
  },
  data() {
    return {
      showContent: true,
      showDictCategory: false,
      searchParams: "",
      loading: true, //表格加载
      tableData: [], //表格数据
      pageIndex: 1, //第几页
      pageSize: 10, //页条数
      total: 0, //总条数
      align: "center",
      columns: [
        { type: "index", label: "序号", minWidth: 60 },
        { prop: "id", label: "字典编码", minWidth: 150, headerAlign: 'left', align: 'left' },
        { prop: "name", label: "类型名称", minWidth: 120, headerAlign: 'left', align: 'left' },
        { prop: "typeClass", label: "类型分类", minWidth: 80, headerAlign: 'left', align: 'left' },
        { prop: "typeMode", label: "类型模式", minWidth: 100, tags: true, headerAlign: 'center', align: 'center' },
        { prop: "searchCode", label: "快速码", minWidth: 100, headerAlign: 'left', align: 'left' },
        { prop: "priority", label: "排序码", minWidth: 100, headerAlign: 'center', align: 'center' },
        { prop: "createTime", label: "创建时间", minWidth: 150, headerAlign: 'center', align: 'center' },
        { prop: "typeRef", label: "字典引用名称", minWidth: 120, headerAlign: 'left', align: 'left' },
      ],
      dialDelTitle: "",
      dialDelVisible: false,
      isAdd: "",
      isAddId: "",
      delIds: [],
      isDelBtn: true,
      formData: {
        id: "",
        name1: "",
        typeClass: "",
        typeMode: 0,
        searchCode: "ZD_",
        priority: 0,
        typeRef: "",
        description: ""
      },
      searchCode: "",
      selections: [],
      typeClassificationOption: [],
      tpyePatternOption: [
        {
          name: "平面",
          value: 0,
        },
        {
          name: "树形",
          value: 1,
        },
      ],
      uploadUrl: SITE_CONFIG.baseUrl + '/api/app/member/sas/V3/clazzImport' + '?servCode=31099'//导入路径
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      this.getTableData();
      this.getTypeClassification();
    },
    initData() {//初始化dialog数据
      this.formData = {
        name1: "",
        typeClass: "",
        typeMode: "",
        searchCode: "ZD_",
        priority: 0,
        typeRef: "",
        description: "",
      }
      this.formData.typeMode = this.tpyePatternOption[0].value
    },
    getTypeClassification() {
      let params = {
        page: 1,
        limit: 100,
        typeCode: "DIC_TYPE",
      };
      REQ.getUrlEntry(params, '/api/system/dictionary/list').then((res) => {
        if (res.code == 0) {
          this.typeClassificationOption = res.data.list;
        }
      });
    },
    //搜索
    searchChange(val) {
      this.loading = true;
      this.searchParams = val;
      this.pageIndex = 1;
      this.pageSize = 10;
      this.getTableData();
    },
    //重置
    reset(val) {
      this.loading = true;
      this.searchParams = val;
      this.pageSize = 10;
      this.pageIndex = 1;
      this.getTableData();
    },
    getTableData() {
      let params = {
        page: this.pageIndex, //当前页
        limit: this.pageSize, //显示条数
        orderBy: 3
      };
      if (this.searchParams)
        params = Object.assign({}, params, this.searchParams);
      this.loading = true
      REQ.getUrlEntry(params, '/api/system/dictype/list').then((res) => {
        if (res.code == 0) {
          this.tableData = res.data.list.map((item) => {
            return {
              id: item.id || item.typeId,
              name: item.name,
              delFlag: item.delFlag,
              deleteTime: item.deleteTime,
              description: item.description,
              lastTime: item.lastTime,
              priority: item.priority,
              searchCode: item.searchCode,
              typeMode: item.typeMode == 0 ? "平面" : "树形",
              typeRef: item.typeRef,
              typeClass: item.typeClass,
              createTime: item.createTime,
            };
          });
          this.total = res.data.totalCount;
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
    showAdd() {
      this.dialDelTitle = "新增";
      this.isAdd = "10";
      this.isAddId = "";
      this.showContent = false
      this.showDictCategory = true
      // this.dialDelVisible = true;
      this.initData()
    },
    showEdit(val) {
      if (this.delIds.length > 1) {
        this.$message.error("请选择一条进行修改！");
      } else {
        this.dialDelTitle = "修改";
        this.isAdd = "20";
        // this.isAddId = this.delIds.join("");
        this.isAddId = val.row.id.toString();
        this.showContent = false
        this.showDictCategory = true
        if (this.isAdd == "20") {
          let params = {
            servCode: "20144",
            id: this.isAddId,
          };
          REQ.getUrlEntry(null, `/api/system/dictype/${this.isAddId}`).then((res) => {
            if (res.code == 0) {
              this.formData.id = res.data.id || res.data.typeId;
              this.formData.name1 = res.data.name;
              this.formData.typeMode = res.data.typeMode;
              this.formData.typeClass = res.data.typeClass;
              this.formData.searchCode = res.data.searchCode;
              this.formData.priority = res.data.priority;
              this.formData.typeRef = res.data.typeRef;
              this.formData.description = res.data.remark;
              this.searchCode = res.data.searchCode;
            }
          });
        }
      }
    },
    showDel() {
      this.$confirm("确认删除选中记录吗？", "提示", {
        type: "warning",
      })
        .then(() => {
          let params = {
            servCode: "20145",
            actionType: "40",
            json: JSON.stringify({
              ids: this.delIds,
            }),
          };
          REQ.postUrlOp(params, `api/system/dictype/delete/${this.delIds}`).then((res) => {
            if (res.code == 0 || res.code == "HA_OK") {
              this.$message({ message: "删除成功", type: "success" });
              this.getTableData();
            } else {
              this.$message.error("删除失败，请检查");
            }
          });
        })
        .catch(() => { });
    },
    selectionChange(val) {
      this.selections = val.selections
      var newVal = [];
      newVal = val.selections.map((item) => {
        return item.id;
      });
      this.delIds = newVal;
      if (this.delIds == "") {
        this.isDelBtn = true;
      } else {
        this.isDelBtn = false;
      }
    },
    confirmDialDel() {
      if (this.validateFrom()) {
        // if( this.isAdd== "20" && this.searchCode!==this.formData.searchCode){
        //   this.isAdd="10"
        // }
        let params = {
          typeId: this.formData.id,
          name: this.formData.name1,
          typeClass: this.formData.typeClass,
          typeRef: this.formData.typeRef,
          typeMode: this.formData.typeMode,
          searchCode: this.formData.searchCode,
          priority: this.formData.priority,
          status: "0",
          remark: this.formData.description,
        }
        REQ.postUrlOp(params, this.isAdd == 10 ? `/api/system/dictype/save` : `api/system/dictype/update`).then((res) => {
          if (res.code == 0 || res.code == "HA_OK") {
            this.showContent = true
            this.showDictCategory = false
            this.$message.success("保存成功！");
            this.initData()
            this.getTableData();
          } else {
            this.$message.error(res.msg);
          }
        })
      }
    },
    validateFrom() {
      if (this.formData.name1 == '') {
        this.$message({ message: "类型名称不能为空", type: "error" });
        return false
      }
      //if (this.formData.typeClass == '') {
      // this.$message({ message: "请选择类型分类", type: "error" });
      // return false
      //}
      if (this.formData.typeMode === '') {
        this.$message({ message: "请选择类型模式", type: "error" });
        return false
      }
      if (this.formData.searchCode == '' && this.formData.searchCode == 'ZD_') {
        this.$message({ message: "请输入完整的快速码", type: "error" });
        return false
      }
      if (this.formData.id == '') {
        this.$message({ message: "字典编码不能为空", type: "error" });
        return false
      }
      if (!this.formData.priority && this.formData.priority != 0) {
        this.$message({ message: "请输入排序码", type: "error" });
        return false;
      }
      return true
    },
    cancleClick() {
      this.showContent = true
      this.showDictCategory = false
    },
    handelExport() {
      let token = sessionStorage.getItem("token");
      let ids = []
      ids = this.selections.map(item => item.id)
      let params = {
        url: "/api/app/member/sas/V3/clazzExport",
        servCode: "31088",
        token: token,
        orderBy: 3
      };
      if (ids && ids.length > 0) {
        params = Object.assign({}, params, { idArr: ids && ids.length > 0 ? ids.join(',') : ' ' });
      }
      if (this.searchParams)
        params = Object.assign({}, params, this.searchParams);
      let url = "";
      url = SITE_CONFIG.baseUrl + params.url + '?';
      for (let i in params) {
        if (params[i] && i !== "url") {
          url += `${i}=${params[i]}&`
        }
      }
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
          this.loading = true;
          this.getTableData();
        } else {
          this.$message.error(res.msg || "导入失败");
        }
      }, err => {
        this.$message.error('导入失败!');
      });
      return false;  //取消默认上传
    }
  },
};
</script>

<style lang="less" scoped>
.dictCategory {
  min-height: calc(100vh - 70px);

  //按钮样式
  .button {
    display: flex;
    align-items: center;
    margin-bottom: 24px;
  }
}

:deep(.el-textarea .el-input__count) {
  background: transparent;
  bottom: -2px;

}

:deep(.el-textarea__inner) {
  max-height: 200px;
  overflow: hidden auto;
}

.labelAdd {
  .footer-btn {
    text-align: center;
  }
}

:deep(.el-pagination.is-background .el-pager li.is-active) {
  background-color: #046BCA;
}
</style>
