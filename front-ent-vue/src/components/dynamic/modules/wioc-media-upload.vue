<template>
  <!--多媒体上传-->
  <el-upload
    class="avatar-uploader"
    accept="audio/mp3, video/mp4"
    :headers="headers"
    :action="uploadUrl"
    :on-success="(res, file) => handleAvatarSuccess(res, file)"
    :before-upload="beforeAvatarUpload"
    :show-file-list="false"
  >
    <video v-if="videoUrl" :src="videoUrl" class="avatar" />
    <div v-else class="avatar-uploader-icon" style="display: flex;align-items: center;justify-content: center;">
      <Upload style="width: 28px;height: 28px;"/>
    </div>
    <i v-if="videoUrl" @click.stop="deleteFile" class="delete">
      <Delete style="width: 14px;height: 14px;"/>
    </i>
  </el-upload>
</template>

<script>
import utils from '@/modules/front-base/utils'
export default {
  name: "wioc-media-upload",
  data() {
    return {
      headers: {
        token: sessionStorage.getItem("token")
      },
      videoUrl: "",
      uploadUrl: SITE_CONFIG.fileUploadUrl
    };
  },
  props: {
    componentParams: {},
    modelValue: {}
  },
  created() {
    if (this.modelValue && this.modelValue != "") {
      this.videoUrl = utils.core.preImg(`/${this.modelValue}`)
      // this.videoUrl = SITE_CONFIG.filePrePath + `/${this.modelValue}`;
    }
  },
  methods: {
    handleAvatarSuccess(res, file) {
      this.videoUrl = URL.createObjectURL(file.raw);
      this.$emit("update:modelValue", res.data.filename);
    },
    beforeAvatarUpload(file) {
      const isMP3 = file.type === "audio/mp3";
      const isMP4 = file.type === "video/mp4";

      if (!isMP3) {
        if (!isMP4) {
          this.$message.error("上传文档只能是 MP3 格式或 MP4 格式!");
        }
      }
      return isMP3 || isMP4;
    },
    deleteFile() {
      this.videoUrl = "";
      this.$emit("update:modelValue", this.videoUrl);
    }
  }
};
</script>

<style>
.delete{
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 0px 
}
</style>
