<template>
    <div class="tabB" :class="showBorder ? 'border' : ''">
        <!-- tabel切换，无border -->
        <div class="tabBlock" :class="showBorder&&activityIndex == index ? 'activityBorder' : activityIndex == index ? 'activity' : ''" v-for="(item, index) in props.tabsList" :key="index" @click="tabChange(item, index)">
            {{ item.label || '' }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { onMounted, ref, onActivated, watch } from 'vue'
const props:any = defineProps({
    tabsList: {
        type: Object,
        defalut: () => {
            return []
        }
    },
    defalutIndex: {
        type: Number,
        default: 0,
    },
    showBorder:{
        type:Boolean,
        default:false
    },
})
let activityIndex = ref<number>(0)
const emits = defineEmits(['change'])
const tabChange = (item: any, index: number) => {
    activityIndex.value = index;
    emits('change', item, index)
}
onActivated(() => {
    activityIndex.value = props.defalutIndex
})
watch(() => props.defalutIndex, (val) => {
    //设置默认时触发事件
    if (props.tabsList[val]) tabChange(props.tabsList[val], val)
}, { immediate: true })
</script>
<style lang="less" scoped>
.tabB {
    display: flex;
    align-items: center;
    background-color: #F5F7FA;
    .tabBlock {
        padding: 9px 20px;
        color: #333;
        text-align: center;
        font-family: "PingFang SC";
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 22px;
        letter-spacing: -0.01px;
        cursor: pointer;
    }

    .activity {
        background-color: #FFFFFF;
        color: #046BCA;
        
    }
    .activityBorder{
        background-color: #FFFFFF;
        color: #046BCA;
        border-top: 1.333px solid #DCDFE6;
        border-left: 1.333px solid #DCDFE6;
        border-right: 1.333px solid #DCDFE6;
        border-bottom: none;
        margin-bottom: -1px;//遮盖整体下边框
    }
}
.border{
    border-bottom: 1.333px solid #DCDFE6;
}
</style>