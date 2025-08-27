<template>
  <el-dialog :title="editTitle" :append-to-body="true" v-model="isVisible" destroy-on-close
    :close-on-click-modal='false' width="65%" top="10vh">
    <div class="div-dialog-body" v-loading="loading">
      <section class="basicsInformation">
        <div class="line radioYs">
          <div class="title radioZs">文件路径 </div>
          <div class="text1 radioYs " @click="toView(formData)" style="color: #0D8CE6;cursor: pointer">
            {{ formData.id || '--' }}
          </div>
        </div>
        <div class="line">
          <div class="title">文件名称</div>
          <div class="text2 ">
            {{ formData.fileName || '--' }}
          </div>
          <div class="title">文件扩展名 </div>
          <div class="text2 ">
            {{ formData.fileExtension || '--' }}
          </div>
        </div>
        <div class="line">
          <div class="title">资源种类编码 </div>
          <div class="text2 ">
            {{ formData.resclassId || '--' }}
          </div>
          <div class="title">应用编码 </div>
          <div class="text2 ">
            {{ formData.appId || '--' }}
          </div>
        </div>
        <div class="line radioZx">
          <div class="title">创建时间 </div>
          <div class="text2 ">
            {{ formData.createTime || '--' }}
          </div>
          <div class="title">状态 </div>
          <div class="text2 radioYx">
            {{ formData.fileIsvalid ?'正常' : '停用' }}
          </div>
        </div>
        <!-- <div class="line">
          <div class="title radioZx"> 空间名</div>
          <div class="text1 radioYx">
            {{ formData.description || '--' }}

          </div>
        </div> -->
      </section>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancel">返回</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script>
import REQ from '@/api/req'
export default {
  name: "signsManageInfo",
  props: {
    dialogVisible: {
      type: Boolean,
      default: false,
    },
    dataId: {
      type: String,
      default: ''
    }
  },
  components: {
  },
  data() {
    return {
      formData: "",
      editTitle: "查看",
      loading: false,
    }
  },
  computed: {
    isVisible: {
      set(val) {
        this.$emit("update:dialogVisible", val);
      },
      get() {
        return this.dialogVisible;
      },
    },
  },
  created() {
    this.getFormData()
  },
  methods: {
    getFormData() {
      this.loading = true;
      REQ.getUrlEntry({id:this.dataId},`/api/system/file/info`).then(res => {
        this.loading = false
        if (res.code == 0) {
          this.formData = res.data
        } else {
          this.$message.error(res.msg)
        }
      })
    },

    toView(val){
      window.open(SITE_CONFIG.filePrePath+val.id,"_blank")
    },
    cancel() {
      this.$emit("InfoCancel", false);
    },

  },
}
</script>
<style lang="less" scoped>
.item-label {
  display: flex;
  align-items: center;
  font-weight: 400;
  font-size: 16px;
  margin: 10px 0;
  background: #F0F9FF;
  color: #333333;
  padding: 10px;

  .item-span {
    display: inline-block;
    width: 4px;
    height: 16px;
    background: #1AA1FF;
    margin-right: 5px;
  }
}

.basicsInformation {
  border: 1px solid #F4F4F4;
  border-radius: 16px;


  .line {
    display: flex;
    align-items: center;
    background: #F0F9FF;

    .title {
      display: flex;
      align-items: center;
      justify-content: center;
      color: #333333;
      font-size: 14px;
      width: 150px;
    }
    .text1 {
      padding: 10px 5px 5px 40px;
      background: #F7FCFF;
      width: calc(100% - 150px);
      display: flex;
      align-items: center;
      justify-content: flex-start;
      font-size: 14px;
      line-height: 14px;
      color: #333333;
      border-bottom: 1px solid #F4F4F4;
      min-height: 50px;
    }

    .text2 {
      padding: 10px 5px 5px 40px;
      background: #F7FCFF;
      width: calc(50% - 150px);
      display: flex;
      align-items: center;
      justify-content: flex-start;
      border-bottom: 1px solid #F4F4F4;
      min-height: 50px;
    }

    .tags {
      color: #1AA1FF;
    }

    .radioZs {
      border-radius: 16px 0px 0px 0px;
    }

    .radioZx {
      border-radius: 0px 0px 0px 16px;
    }

    .radioYs {
      border-radius: 0px 16px 0px 0px;
    }

    .radioYx {
      border-radius: 0px 0px 16px 0px;
    }

  }
}

.div-item {
  img {
    width: 24px;
    max-height: 24px;
    margin-right: 5px;
  }
}

:deep( .el-dialog) {
  max-height: calc(100% - 90px);
  box-shadow: 0px 8px 30px rgba(9, 10, 26, 0.1);
  border-radius: 16px;

}

:deep( .el-dialog__body) {
  padding: 0;
  max-height: calc(80vh - 140px);
  min-height: 150px;
  overflow-y: auto;
  overflow-x: hidden;
  border-top: 1px solid #e6e6e6;
  border-bottom: 1px solid #e6e6e6;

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

.div-dialog-body {
  padding: 10px 16px 16px 16px;
}

:deep( .el-dialog__title) {
  font-style: normal;
  font-weight: 500;
  font-size: 16px;
  line-height: 100%;
  color: #333333;
}

:deep(.el-dialog__footer) {
  height: 62px;
}

:deep(.el-table) {
  border-top-right-radius: 8px;
  border-top-left-radius: 8px;

  //表头背景颜色
  .wioc-el-table {
    th {
      background-color: #eef5ff;
    }
  }

  //表格，斑马纹背景颜色
  .el-table__row--striped {
    td {
      background-color: #f7fbff;
    }
  }

  .icon-bg {
    width: auto;
    height: 26px;
  }

  .icon-is {
    width: auto;
    height: 14px;
  }

  //列表状态样式

  .tag {
    line-height: 15px;
    font-style: normal;
    font-size: 12px;
    font-family: PingFang, PingFang-SC;
    width: 40px;
    display: block;
    margin: 0 auto;
    // padding: 0 5px;
    // margin-left: 5px;
    // padding:0 5px;
  }

  .gray {
    color: #999999;
  }

  .blue {
    border: 1px solid #36AAA3;
    color: #36AAA3;
  }

  .green {
    border: 1px solid #52c41a;
    color: #52c41a;
    background: rgba(82, 196, 26, 0.1);
  }

  .orange {
    color: #faad14;
    border: 1px solid #faad14;
    background: rgba(250, 173, 20, .1);
  }

  .red {
    border: 1px solid #e6554f;
    color: #e6554f;
    background: rgba(230, 85, 79, .1);
  }

  .tag1 {
    display: block;
    font-size: 12px;
    font-family: PingFang, PingFang-SC;
    width: 85px;
    line-height: 20px;
    margin-left: 10px;
    border-radius: 20px;
  }

  .cfStyle1 {
    background: rgba(250, 173, 20, .1);
    color: #FAAD14;
    border: 1px solid #FAAD14;
  }

  .cfStyle2 {
    background: rgba(229, 134, 21, .1);
    color: #E58615;
    border: 1px solid #E58615;
  }

  .cfStyle3 {
    background: rgba(200, 132, 52, .1);
    color: #C88434;
    border: 1px solid #C88434;
  }

  .cfStyle4 {
    background: rgba(154, 112, 62, .1);
    color: #9A703E;
    border: 1px solid #9A703E;
  }

  .cfStyle5 {
    background: rgba(151, 6, 0, .1);
    color: #970600;
    border: 1px solid #970600;
  }
}
</style>
