<template>
  <div class="title_box flex_box">
    <div class="flex_box back_box">
      <img src="../img/left.png" alt="" />
      <span class="back" @click="handleBack()">返回</span>
      <el-divider direction="vertical"></el-divider>
      <span class="title">{{ title }}</span>
    </div>
    <div>
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useRoute, useRouter } from "vue-router";
const route = useRoute()
const router = useRouter()
const props = defineProps({
  title: {
    type: String,
    default: '传入title'
  }
})

const handleBack = function () {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
.flex_box {
  display: flex;
  align-items: center;
}

.title_box {
  padding-right: 20px;
  justify-content: space-between;
  font-family: PingFang SC;

  img {
    margin-right: 12px;
  }

  .el-divider--vertical {
    margin: 0 16px;
  }

  .back_box {
    cursor: pointer;
  }

  .back {
    font-size: 14px;
    font-weight: 400;
    line-height: 22px;
    color: #333333;
  }

  .title {
    font-size: 18px;
    font-weight: 600;
    line-height: 26px;
  }
}
</style>
