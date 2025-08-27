<template>
  <section class="thirdPermissionManage">
    <div class="right" v-show="!showContent">
      <listTop :title="$route.query.tableTitle || '三方鉴权管理'" :showSearch="false" :showFilter="false" :showAdd="false">
      </listTop>
      <el-row :gutter="24" style="margin-bottom: 16px;">
        <el-col :span="8">
          <div class="grid-content">
            <span>平台名称</span>
            <el-input placeholder="请输入" clearable v-model="searchParams.name"></el-input>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="grid-content">
            <span>平台类型</span>
            <el-select v-model="searchParams.type" placeholder="请选择">
              <el-option v-for="(item, index) in typeOption" :key="index" :label="item.name"
                :value="item.cddValue"></el-option>
            </el-select>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="grid-content">
            <span>对接模式</span>
            <el-select v-model="searchParams.inoutMode" filterable placeholder="请选择">
              <el-option v-for="(item, index) in inoutModeOption" :key="index" :label="item.name"
                :value="item.cddValue"></el-option>
            </el-select>
          </div>
        </el-col>
      </el-row>
      <el-row :gutter="24" style="margin-bottom: 16px;">
        <el-col :span="8">
          <div class="grid-content">
            <span>创建时间</span>
            <el-date-picker v-model="searchParams.time" type="datetimerange" value-format="YYYY-MM-DD"
              style="width: 100%;" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期"
              :shortcuts="pickerOptions.shortcuts"></el-date-picker>
          </div>
        </el-col>
        <el-col :span="16">
          <div class="btn">
            <el-button type="primary" @click="search" icon="Search" color="#046BCA">搜索</el-button>
            <el-button @click="reset" icon="Refresh">重置</el-button>
          </div>
        </el-col>
      </el-row>
      <div style="border-bottom: 1px dashed #E6E6E6;margin-bottom:16px"></div>
      <div class="button">
        <el-button type="primary" @click="handlAdd" color="#046BCA">新增</el-button>
        <el-button @click="showDel">批量删除</el-button>
        <!-- <el-button @click="exportData">导出</el-button> -->
      </div>
      <el-table v-loading="loading" :data="tableData" stripe :fit="true" cell-class-name="wioc-table-cell"
        header-row-class-name="wioc-el-table" tooltip-effect="dark" :highlight-current-row="true"
        @selection-change="selectionChange" :border="false" ref="tableRef" :max-height="540" style="width: 100%">
        <el-table-column type="selection" width="50" align="left"></el-table-column>
        <el-table-column label="序号" type="index" align="left" show-overflow-tooltip min-width="80"></el-table-column>
        <el-table-column label="状态" prop="status" align="left" min-width="80">
          <template v-slot="scope">
            <div style="display: flex;align-items: center;justify-content: flex-start">
              <div class="div-tag" v-if="scope.row.status == '1'">正常</div>
              <div class="div-tag red" v-else-if="scope.row.status == '0'">停用</div>
              <div v-else>--</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="平台ID" min-width="120" prop="id" :formatter="NullFormatter" align="left"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="平台名称" min-width="120" prop="name" align="left" :formatter="NullFormatter"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="平台类型" min-width="120" prop="typeName" align="left" :formatter="NullFormatter"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="对接模式" min-width="120" prop="inoutModeName" align="left" :formatter="NullFormatter"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="加解密" min-width="80" prop="isAdmin" align="left" :formatter="NullFormatter"
          show-overflow-tooltip>
          <template v-slot="scope">
            <div style="display: flex;align-items: center;justify-content: flex-start">
              <div class="div-tag" v-if="scope.row.isAdmin">是</div>
              <div class="div-tag red" v-else-if="scope.row.isAdmin == false">否</div>
              <div v-else>--</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="服务器IP" min-width="120" prop="serverIp" align="left" :formatter="NullFormatter"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="调用次数" min-width="100" prop="currCount" align="left" :formatter="NullFormatter"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="创建时间" min-width="120" prop="createTime" :formatter="formatter" align="left"
          show-overflow-tooltip></el-table-column>
        <el-table-column label="操作" width="100" fixed="right" header-align="left" align="left">
          <template v-slot="scope">
            <div class="btn-group">
              <el-button text @click="handleView(scope.row)" style="color: #046BCA;padding: 0px;">查看</el-button>
              <el-button text @click="handleEdit(scope.row)" style="color: #FAAD14;padding: 0px;">修改</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div style="width: 100%; margin-top: 20px;display: flex;justify-content: center;">
        <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageIndex"
          :page-size="pageSize" :total="total" background layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
      </div>
    </div>
    <edit-thirdPermission v-if="showContent" v-model:dialogVisible="showContent" :aeType="aeType"
      @editCancel="editCancel" :dataInfoF="dataInfoF" :dataInfo="dataInfo"
      @editSuccess="editSuccess"></edit-thirdPermission>
  </section>
</template>
<script>

import utils from '@/modules/front-base/utils'
import { useSiteStore } from '@/modules/front-base/store'

import REQ from '@/api/req'
import listTop from '../../../components/block/listTop.vue'
import editThirdPermission from './edit.vue'
export default {
  name: "thirdPermissionManage",
  components: {
    editThirdPermission,
    listTop,
  },
  data() {
    return {
      searchParams: {
        name: '',
        type: '',
        inoutMode: '',
        time: [],
      },
      typeOption: [],
      inoutModeOption: [],
      dataInfoF: {},//父节点类型与id，用于新增修改上级信息回显。
      dataInfo: "",
      loading: false, //表格加载
      tableData: [], //表格数据
      pageIndex: 1, //第几页
      pageSize: 10, //页条数
      total: 0, //总条数
      showContent: false,
      selections: [],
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
    };
  },
  created() {
    this.init();
  },
  methods: {
    init() {
      this.pageIndex = 1;
      this.pageSize = 10;
      this.getTableData();
      this.getTypeOption()
      this.getInoutModeOption()
    },
    //搜索
    search() {
      this.pageIndex = 1;
      this.pageSize = 10;
      this.getTableData();
    },
    //重置
    reset() {
      this.searchParams = {
        name: '',
        type: '',
        inoutMode: '',
        time: [],
      }
      this.pageSize = 10;
      this.pageIndex = 1;
      this.getTableData();
    },
    getTypeOption() {
      let params = {}
      let url = '/api/system/dictionary/type/PLATACCOUNT_TYPE'
      REQ.getUrlEntry(params, url).then(res => {
        if (res.code == 0) {
          this.typeOption = res.data;
        }
      });
    },
    getInoutModeOption() {
      let params = {}
      let url = '/api/system/dictionary/type/PLATACCOUNT_INPUT_MODE'
      REQ.getUrlEntry(params, url).then(res => {
        if (res.code == 0) {
          this.inoutModeOption = res.data;
        }
      });
    },
    getTableData() {
      let params = {
        page: this.pageIndex, //当前页
        limit: this.pageSize, //显示条数
        name: this.searchParams.name,
        type: this.searchParams.type,
        inoutMode: this.searchParams.inoutMode,
        orderBy: '2'
      };
      if (this.searchParams.time && this.searchParams.time.length > 0) {
        params.startTime = this.searchParams.time[0]
        params.endTime = this.searchParams.time[1]
      }
      let url = '/api/system/plat/account/list'
      this.loading = true;
      REQ.getUrlEntry(params, url).then((res) => {
        if (res.code == 0) {
          this.tableData = res.data.list || []
          this.total = res.data.totalCount
        } else {
          this.$message.error(res.msg)
        }
        this.loading = false
      }).catch(err => {
        this.$message.error((err && err.response && err.response.data.message ? err.response.data.message : err) || '查询失败，请检查网络');
        this.loading = false
      })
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
    // 选择切换
    selectionChange: function (selections) {
      this.selections = selections;
    },

    showDel() {
      if (this.selections.length <= 0) {
        this.$message({ message: "请选择要删除的记录。", type: "warning" });
        return false
      }
      this.$confirm("确认删除选中记录吗？", "提示", {
        type: "warning",
      })
        .then(() => {
          let params = {};
          let ids = this.selections.map(item => item.id)
          let url = '/api/system/plat/account/delete/' + ids.join(",")
          REQ.postUrlOp(params, url).then((res) => {
            if (res.code == 0 || res.code == "HA_OK") {
              this.$message({ message: "删除成功", type: "success" });
              this.pageIndex = 1;
              this.getTableData();
            } else {
              this.$message.error("删除失败，请检查");
            }
          });
        })
        .catch(() => { this.$message.error("删除失败，请检查网络"); });
    },
    setPermissionKey(str) {
      str = str + ',' + new Date().getTime();
      let result = "";
      let publicKey = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCe8CvoI7GdrizIgtEdhf0W0UvEA4mL3YVv4zaMpIDA+yx7EhZTQO9REfgeGtNI7/mvCudxFFnnuCird51pv0JpcJ9G7OZcMFPompo+lBkPM3vOU4+O2K3xfg/nqNSr6GhLQXS/ZngsStwyAuDrQSMzqwj1kOH6pfuJFuF+83C6+wIDAQAB"
      if (useSiteStore().siteInfo && useSiteStore().siteInfo.publicKey) {
        publicKey = useSiteStore().siteInfo.publicKey
      }
      const encryptor = new JSEncrypt()//创建
      encryptor.setPublicKey(publicKey)//配置公钥， 一般都为后端传输过来的
      result = encryptor.encrypt(str); // 加密
      return result
    },
    //导出
    exportData() {
      if (this.selections.length > 1 || this.selections.length == 0) {
        this.$message.warning("请选择一条数据进行导出！");
      } else {
        let token = sessionStorage.getItem("token");
        let params = {
          url: "/api/app/member/sas/V3/entry",
          servCode: "24316",
          id: this.selections[0].id,
        }
        let url = "";
        url = SITE_CONFIG.baseUrl + params.url + '?';
        for (let i in params) {
          if (params[i] && i !== "url") {
            url += `${i}=${params[i]}&`
          }
        }
        url += `permissionKey=${this.setPermissionKey(token)}`;
        // url += 'page=1&limit=30000';
        this.$confirm('此操作将导出数据, 是否继续?', '提示', {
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
      }
    },
    handlAdd() {
      this.aeType = 'add';
      this.showContent = true;
    },
    handleView(val) {
      this.aeType = 'view'
      this.dataInfo = val.id
      this.showContent = true
    },
    handleEdit(val) {
      this.dataInfo = val.id.toString();
      this.aeType = "edit";
      this.showContent = true;
    },
    editCancel() {
      this.showContent = false
    },
    //编辑页提交成功
    editSuccess() {
      this.showContent = false
      this.getTableData();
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
.thirdPermissionManage {
  width: 100%;
  background: #FFFFFF;
  overflow-x: hidden;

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
  .button {
    display: flex;
    align-items: center;
    margin-bottom: 24px;
  }

  //按钮样式
  .btn {
    width: 100%;
    display: flex;
    justify-content: flex-end;
  }
}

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
</style>