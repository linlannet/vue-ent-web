<template>
  <div class="shrinkTitle">
    <!-- 列表页面，左侧树收缩title -->
    <div class="top">
      <div v-show="pageData.showTitle">
        <slot name="title">
          <div class="tabs">
            <div class="tab" :class="pageData.tabIndex == index? 'actived':''" v-for="(item,index) in props.tabsList" @click="tabChange(item,index)" :key="index">
              {{ item.name }}
            </div>
          </div>
        </slot>
      </div>
      <div class="imgBlock">
        <slot name="img">
          <img src="../../assets/images/shrink.png" v-if="props.shrinkL" @click="shrink"
            :class="pageData.showTitle ? '' : 'shrinkImg'" />
          <img src="../../assets/images/shrink.png" v-else @click="shrink" :class="pageData.showTitle ? 'shrinkImg' : ''" />
        </slot>
      </div>
    </div>
    <div v-show="pageData.showTitle">
      <slot name="tree"></slot>
    </div>
  </div>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
const props = defineProps({
  title: {
    type: String,
    default: ""
  },
  tabsList: {
    type: Array
  },
  shrinkL: {
    type: Boolean,
    default: true
  },//位置是否在左侧
})
const emits = defineEmits(['tabChange'])
let pageData = reactive<any>({
  showTitle: true,
  tabIndex: 0,
})
//收缩展开
const shrink = function () {
  pageData.showTitle = !pageData.showTitle
}

const tabChange = function (val:any,index:number) {
  pageData.tabIndex = index
  emits('tabChange',index,index)
}
</script>
<style lang="less" scoped>
.shrinkTitle {
  padding: 10px 10px 10px 0px;

  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0px 0px 10px 0px;

    .title {
      color: #333;
      text-align: center;
      font-family: "PingFang SC";
      font-size: 18px;
      font-style: normal;
      font-weight: 600;
      line-height: 150%;
    }

    .tabs{
      margin-left: 10px;
      display: flex;
      align-items: center;
      gap: 10px;
      .tab{
        color: #666;
        text-align: center;
        font-family: "PingFang SC";
        font-size: 16px;
        cursor: pointer;
      }
      .actived{
        color: #333;
        font-size: 18px;
        font-weight: 600;
      }
    }

    img {
      width: 18px;
      height: 18px;
      transition: all .2s ease-in-out;
      cursor: pointer;
    }

    .imgBlock {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
    }

    .shrinkImg {
      transition: all .2s linear;
      transform: rotateY(180deg)
    }
  }
}
</style>