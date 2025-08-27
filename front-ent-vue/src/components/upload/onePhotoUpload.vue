<template>
  <el-upload ref="uploadRef"
    class="avatar-uploader"
    accept="image/jpeg,image/gif,image/png"
    :action="uploadUrl"
    :show-file-list="false"
    :headers="headers"
    :on-success="(res, file) => handleAvatarSuccess(res, file, imageUrl, value)"
    :before-upload="beforeAvatarUpload"
    >
    <img v-if="imageUrl" :src="imageUrl" class="avatar" />
    <div v-else class="avatar-uploader-icon" style="display: flex;align-items: center;justify-content: center;">
      <Plus style="width: 28px;height: 28px;" />
    </div>
    <i v-if="imageUrl" @click.stop="deleteFile" class="delete">
      <Delete style="width: 14px;height: 14px;" />
    </i>
  </el-upload>
</template>

<script>
import utils from '@/modules/front-base/utils'
import { getToken } from '../../utils/auth';
export default {
  name: "onePhotoUpload",
  data() {
    return {
      headers: {
        // 'token': sessionStorage.getItem("token"),
        'Authorization':"Bearer " + getToken()
      },
      imageUrl: "",
      uploadUrl: SITE_CONFIG.fileUploadUrl,
      filePrePath: SITE_CONFIG.filePrePath,//图片访问前缀
    }
  },
  props: {
    modelValue: String,
    accept: {
      type: Array,
      default: () => ['image/jpg', 'image/jpeg', 'image/png'], // 图片类型限制,
    },//上传类型
    disabled:{
      type:Boolean,
      default:false,
    },//是否禁用
  },
  watch: {
    "modelValue": {
      handler (val) {
        if (val && val !== "") {
          //   this.imageUrl =  this.$options.filters.getImagePath(this.modelValue)
          // this.imageUrl = this.filePrePath + val
          this.imageUrl = utils.core.preImg(`/${val}`)
        } else {
          this.imageUrl = ""
        }
      },
      immediate: true,
    }
  },
  methods: {
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.$emit("update:modelValue", res.data.filename)
    },
    //图片上传前事件
    beforeAvatarUpload (file) {
      const isLt2M = file.size / 1024 / 1024 < 3;
      // let accept = ['image/jpg', 'image/jpeg', 'image/png']
      if (!this.accept.includes(file.type)) {
        this.$message.error('只能上传图片格式');
        return false;
      }
      if (!isLt2M) {
        this.$message.error("上传图片大小不能超过 3MB!");
      }
      return isLt2M;
    },
    deleteFile() {
      this.imageUrl = "";
      this.$emit("update:modelValue", this.imageUrl);
      // 强制清除上传组件内部状态
      if (this.$refs.uploadRef) {
        this.$refs.uploadRef.clearFiles();
      }
    },
  },
};
</script>
<style>
.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  flex-direction: column;
}

.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}

.avatar-uploader-icon {
  /* font-size: 28px; */
  color: #8c939d;
  width: 128px;
  height: 128px;
  /* line-height: 128px !important;
  text-align: center; */
}

.delete {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 0px
}

.avatar {
  width: 128px;
  height: 128px;
  display: block;
}
</style>