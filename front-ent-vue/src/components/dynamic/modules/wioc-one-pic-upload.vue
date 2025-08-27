<template>
  <!--单张图片上传-->
  <el-upload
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
      <Plus style="width: 28px;height: 28px;"/>
    </div>
    <i v-if="imageUrl" @click.stop="deleteFile" class="delete">
      <Delete style="width: 14px;height: 14px;"/>
    </i>
  </el-upload>
</template>

<script>
import utils from '@/modules/front-base/utils'
export default {
  name: "wioc-one-pic-upload",
  data() {
    return {
      headers: {
        token: sessionStorage.getItem("token")
      },
      imageUrl: "",
      uploadUrl: SITE_CONFIG.fileUploadUrl
    };
  },
  props: {
    componentParams: {},
    modelValue: {}
  },
  // props: ["modelValue"],
  watch: {
    modelValue: {
      handler(val) {
        if (val && val !== "") {
          this.imageUrl = utils.core.preImg(`${this.modelValue}`)
        }
      },
      immediate: true
    }
  },
  methods: {
    handleAvatarSuccess(res, file) {
      this.imageUrl = URL.createObjectURL(file.raw);
      this.$emit("update:modelValue", res.data.filename);
    },
    beforeAvatarUpload(file) {
      const isJPG = file.type === "image/jpeg";
      const isLt2M = file.size / 1024 / 1024 < 2;

      if (!isJPG) {
        //this.$message.error("上传头像图片只能是 JPG 格式!");
      }
      if (!isLt2M) {
        this.$message.error("上传图片大小不能超过 2MB!");
      }
      return isLt2M;
    },
    deleteFile() {
      this.imageUrl = "";
      this.$emit("update:modelValue", this.imageUrl);
    }
  }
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
.delete{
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
