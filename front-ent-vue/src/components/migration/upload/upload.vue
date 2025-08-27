<template>
  <div>
    <el-upload :style="{ width: props.width }" class="upload-demo" v-model:file-list="fileList" :limit="props.limit"
      :accept="props.accept" :action="uploadUrl" :listType="listType" :headers="headers"
      :on-preview="handlePictureCardPreview" :on-remove="handleRemove"
      :on-success="(res: any, file: any) => handleAvatarSuccess(res, file)" :on-change="handleChange"
      :on-exceed="exceedLimit" :before-upload="beforeAvatarUpload">
      <el-icon>
        <Plus />
      </el-icon>
    </el-upload>
    <el-dialog class="box" v-model="dialogVisible">
      <img class="img_box" :src="dialogImageUrl" alt="Preview Image" />
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { reactive, toRefs, ref, watch } from 'vue'
import utils from '@/modules/front-base/utils'
import { ElMessage } from 'element-plus'
import type { UploadProps, UploadUserFile } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const props = defineProps({
  accept: {
    type: String,
    default: 'image/png,image/jpeg,image/jpg' //application/msword, application/pdf,image/png,image/jpeg
  },
  modelValue: {
    type: Array
  },
  listType: {
    type: String,
    default: 'picture-card'
  },
  limit: {
    type: Number,
    default: 10
  }, //附件上传限制
  width: {
    type: String,
    default: '250px'
  }
})
const pageData: any = reactive({
  headers: {
    token: sessionStorage.getItem('token')
  },
  fileList: [],
  haveInit: false,
  uploadUrl: SITE_CONFIG.fileUploadUrl
})
let { headers, fileList, uploadUrl } = toRefs(pageData)

const dialogImageUrl = ref('')
const dialogVisible = ref(false)

const emits = defineEmits(['update:modelValue'])
const handleAvatarSuccess = function (res: any, file: any) { }
const handleRemove = function (file: any, fileList: any) {
  emits('update:modelValue', filterReturnData(fileList))
}
const handleChange = function (file: any, fileList: any) {
  emits('update:modelValue', filterReturnData(fileList))
}
//文件超出限制事件
const exceedLimit = function (files: any, fileList: any) {
  ElMessage.warning(`最多可上传${props.limit}个文件`)
}
const beforeAvatarUpload = function (file: any) {
  const isDOC =
    file.type === 'application/msword' ||
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  const isPDF = file.type === 'application/pdf'
  const isPng = file.type === 'image/png'
  const isJpg = file.type === 'image/jpeg'
  if (!isDOC) {
    if (!isPDF) {
      if (!isPng) {
        if (!isJpg) {
          ElMessage.error('只能上传PNG、JPG、JPEG格式图片') //上传文档只能是 DOC 格式或 PDF 格式或PNG、JPG格式图片!
        }
      }
    }
  }
  return isDOC || isPDF || isPng || isJpg
}
const filterReturnData = function (fileList: any) {
  let returnData: any = []
  fileList.forEach((item: any) => {
    if (item.response) {
      returnData.push({
        attachName: item.response.data.originFilename,
        attachPath: item.response.data.fileUrl,
        attachType: item.response.data.fileType
      })
    } else {
      returnData.push({
        id: item.id,
        attachName: item.name,
        attachPath: item.originUrl,
        attachType: item.attachType
      })
    }
  })
  return returnData
}

const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

const init = function () {
  if (!props.modelValue) {
    fileList.value = []
  } else {
    fileList.value = props.modelValue?.map((element: any) => {
      return {
        id: element.id,
        name: element.attachName,
        url: utils.core.preImg(element.attachPath),
        originUrl: `${element.attachPath}`,
        attachType: element.attachType
      }
    })
  }
}

watch(() => props.modelValue, () => {
  init()
}, { deep: true, immediate: true })


init()

</script>

<style lang="scss" scoped>
:deep(.el-dialog) {
  width: 500px !important;
}

.img_box {
  width: 100%;
}
</style>
