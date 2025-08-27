<template>
    <div class="oprTitle">
        <!-- 新增修改，头部title组件 -->
        <div class="title">
            {{ props.title || ''}}
            <span v-if="props.showMust" class="must">*</span>
        </div>
        <div class="div-content">
            <slot></slot>
        </div>
    </div>
</template>
<script setup lang="ts">
interface Props {
    title?: string,
    showMust?:boolean,
}
const props = withDefaults(defineProps<Props>(), {
    title: "",
    showMust:false,
})
</script>
<style lang="less" scoped>
.oprTitle{
    .title{
        font-family: 'PingFang SC';
        font-style: normal;
        font-weight: 600;
        font-size: 14px;
        line-height: 22px;
        color: #333333;
        display: flex;
        align-items: center;
        margin-bottom: 8px;
        margin-top: 10px;
        white-space: nowrap;
        .must{
            color: #D80A0D;
            margin-left: 4px;
        }
    }
    .div-content{
        width: 100%;
        display: flex;
        align-items: center;
        :deep(.el-select){
            width: 100%;
        }
    }
}
</style>