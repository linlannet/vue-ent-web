<template>
  <!--文档上传-->
  <el-upload class="upload-demo" accept="application/msword, application/pdf" :headers="headers" :action="uploadUrl"
    :on-success="(res, file) => handleAvatarSuccess(res, file)" :on-change="handleChange"
    :before-upload="beforeAvatarUpload" :on-remove="handleRemove" :file-list="fileList">
    <el-button type="primary">文件上传</el-button>
    <div slot="tip" class="el-upload__tip">只能上传doc/pdf文件</div>
  </el-upload>
</template>

<script>
import utils from '@/modules/front-base/utils'
import { getToken } from '../../../utils/auth';
import { nextTick } from 'vue';
export default {
  name: "wioc-files-upload",
  data() {
    return {
      headers: {
        // token: getToken()//sessionStorage.getItem("token")||localStorage.getItem('Admin-Token')
        'Authorization': "Bearer " + getToken()
      },
      fileList: [],
      uploadUrl: SITE_CONFIG.fileUploadUrl
    };
  },
  props: {
    // modelValue: Array
    componentParams: {},
    modelValue: {}
  },
  created() {
    const bingArr = JSON.parse(this.modelValue || "[]")
    if (!bingArr) {
      this.fileList = [];
    } else {
      bingArr.forEach((element) => {
        this.fileList.push({
          id: element.id,
          name: element.attaName,
          // url: SITE_CONFIG.filePrePath + `/${element.attaPath}`,
          url: element.attaPath,//utils.core.preImg(`/${element.attaPath}`), 
          originUrl: `${element.attaPath}`
        });
      });
    }

  },
  methods: {
    handleAvatarSuccess(res, file) { },
    handleRemove(file, fileList) {
      this.$emit("update:modelValue", JSON.stringify(this.filterReturnData(fileList)));
    },
    handleChange(file, fileList) {
      this.$emit("update:modelValue", JSON.stringify(this.filterReturnData(fileList)));
    },
    beforeAvatarUpload(file) {
      const isDOC = file.type === "application/msword";
      const isPDF = file.type === "application/pdf";

      if (!isDOC) {
        if (!isPDF) {
          this.$message.error("上传文档只能是 DOC 格式或 PDF 格式!");
        }
      }
      return isDOC || isPDF;
    },
    filterReturnData(fileList) {
      let returnData = [];
      fileList.forEach((item) => {
        if (item.response) {
          returnData.push({
            attaName: item.response.data.originFilename,
            attaPath: item.response.data.fileHttpUrl
          });
        } else {
          returnData.push({
            id: item.id,
            attaName: item.name,
            attaPath: item.originUrl
          });
        }
      });
      return returnData;
    }
  },
  watch: {
    "modelValue"(newVal, oldVal) {
      let  bingArr2 = JSON.parse(newVal || "[]")
      this.fileList = bingArr2.map(element => {
        return {
          id: element.id,
          name: element.attaName,
          // url: SITE_CONFIG.filePrePath + `/${element.attaPath}`,
          url: element.attaPath,//utils.core.preImg(`/${element.attaPath}`), 
          originUrl: `${element.attaPath}`
        }
      })
    }
  }
};
</script>

<style></style>
