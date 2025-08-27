<template>
  <section>
    <el-upload class="upload" :accept="props.accept" :headers="headers" :action="uploadUrl" list-type="picture-card"
      :on-success="(res, file) => handleAvatarSuccess(res, file)" :on-change="handleChange" :on-exceed="exceedLimit"
      :before-upload="beforeAvatarUpload" :on-remove="handleRemove" :file-list="fileList" :limit="props.limit">
      <img src="../../../assets/img/plus.png" />
    </el-upload>
  </section>
</template>
<script lang="ts" setup>
import { reactive, toRefs } from 'vue';
import utils from '@/modules/front-base/utils'
import { ElMessage } from 'element-plus'
const props = defineProps({
  accept: {
    type: String,
    default: "image/png,image/jpeg,image/jpg",//application/msword, application/pdf,image/png,image/jpeg
  },
  modelValue: {
    type: Array
  },
  limit: {
    type: Number,
    default: 10,
  },//附件上传限制
})
const pageData: any = reactive({
  headers: {
    'token': sessionStorage.getItem("token")
  },
  fileList: [],
  uploadUrl: SITE_CONFIG.fileUploadUrl
})
let { headers, fileList, uploadUrl } = toRefs(pageData)
const emits = defineEmits(['update:modelValue'])
const handleAvatarSuccess = function (res: any, file: any) { }
const handleRemove = function (file: any, fileList: any) {
  emits("update:modelValue", filterReturnData(fileList));
}
const handleChange = function (file: any, fileList: any) {
  emits("update:modelValue", filterReturnData(fileList));
}
//文件超出限制事件
const exceedLimit = function (files: any, fileList: any) {
  ElMessage.warning(`最多可上传${props.limit}个文件`)
}
const beforeAvatarUpload = function (file: any) {
  const isJpg = file.type === "image/jpg";
  const isPng = file.type === "image/png";
  const isJpeg = file.type === "image/jpeg";
  if (!isJpg) {
    if (!isPng) {
      if (!isJpeg) {
        ElMessage.error("只能上传PNG、JPG、JPEG格式图片");//上传文档只能是 DOC 格式或 PDF 格式或PNG、JPG格式图片!
        return false
      }
    }
  }
  const isLt2M = file.size / 1024 / 1024 < 10;
  if (!isLt2M) {
    ElMessage({
      type: 'warning',
      message: '上传文件大小不能超过 10MB!',
    })
    return false
  }
  return true;
}
const filterReturnData = function (fileList: any) {
  let returnData: any = [];
  fileList.forEach((item: any,index:number) => {
    if (item.response) {
      returnData.push({ 
        // attachName: item.response.data.originFilename, 
        // attachPath: item.response.data.fileUrl, 
        // attachType: item.response.data.fileType,

        imgPath:item.response.data.fileUrl,
        restypeId:'0',//固定
        description:item.response.data.fileHttpUrl,//全路径
        priority:index + 1,//排序
        id:'',
      })
    } else {
      returnData.push({ 
        // id: item.id,
        // attachName: item.name, 
        // attachPath: item.originUrl, 
        // attachType: item.attachType,

        imgPath:item.originUrl,
        restypeId:'0',//固定
        description:utils.core.preImg(item.originUrl),//全路径
        priority:item.primary ? item.primary : index + 1,//排序
        id: item.id || '',
      })
    }
  });
  return returnData;
}
const getType = function(path:any){
  const index = path.indexOf('.')
  const type = path.substring(index + 1)
  return type || 'jpg'
}
const init = function () {
  if (!props.modelValue) {
    fileList.value = []
  } else {
    props.modelValue.forEach((element: any,index:number) => {
      //23501接口，默认倒序，前端转换，避免重新计算影响排序
      fileList.value.unshift({ 
        id: element.id || '', 
        name: element.imgPath, 
        url: utils.core.preImg(element.imgPath), 
        originUrl: `${element.imgPath}`, 
        attachType: getType(element.imgPath),

        imgPath:element.originUrl,
        restypeId:'0',//固定
        description:utils.core.preImg(element.originUrl),//全路径
        priority:element.primary ? element.primary : index + 1,//排序
      })
    });
  }
}
init()
defineOptions({
  name: "files-upload",
})
</script>
<style lang="less" scoped>
.upload {
  :deep(.el-upload-list){
    --el-upload-list-picture-card-size:128px;
  }
  :deep(.el-upload) {
    border: 1px dashed #DCDFE6;
    border-radius: 6px;
    background: #FFF;

    width: 128px;
    height: 128px;
    // padding: 8px;

    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;

    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  img {
    width: 28px;
    height: 28px;
  }
}
</style>