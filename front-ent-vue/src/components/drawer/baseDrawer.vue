<template>
    <el-drawer v-model="showDrawer" :direction="props.direction" @close="emits('update:isVisiable', false)" destroy-on-close :show-close="props.showClose">
        <template #header>
            <slot name="title">
                <h4>{{ props.title }}</h4>
            </slot>
        </template>
        <template #default>
            <slot name="content"></slot>
        </template>
        <template #footer v-if="isButton">
            <div style="flex: auto">
                <el-button @click="cancelClick" v-if="props.showCancel">{{ props.cancelBtn }}</el-button>
                <el-button color="#046BCA" type="primary" @click="confirmClick" v-if="props.showFirm">{{ props.confirm }}</el-button>
            </div>
        </template>
    </el-drawer>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
const props = defineProps({
    isVisiable: {
        type: Boolean,
        default: false
    },
    title: {
        type: String,
        default: "筛选"
    },
    direction: {
        type: String,
        default: "rtl"
    },
    showClose:{
        type:Boolean,
        default:true
    },//是否显示右上角关闭按钮
    cancelBtn: {
        type: String,
        default: "取消"
    },
    showCancel:{
        type:Boolean,
        default:true
    },//是否显示cancel按钮
    confirm: {
        type: String,
        default: "提交"
    },
    showFirm:{
        type:Boolean,
        default:true
    },//是否显示confirm按钮
    isButton:{
        type:Boolean,
        default:true
    }
})
let showDrawer = ref(false)
const emits = defineEmits(['update:isVisiable', 'cancel', 'confirm'])
const cancelClick = function () {
    //emits('update:isVisiable', false)
    emits('cancel',false)
}
const confirmClick = () => {
   // emits('update:isVisiable', false)
    emits('confirm',false)
}
watch(() => props.isVisiable, () => {
    showDrawer.value = props.isVisiable
})
onMounted(()=>{
    //修改抽屉组件tilte布局样式
    let ele=document.getElementsByClassName('el-drawer__header')
    Array.from(ele).forEach((element:any) => {
        element.style.marginBottom='0'
    });
})
</script>

<style lang="less" scoped>
</style>