<template>
    <div class="icon-title">
        <div class="div-flex">
            <div class="div-icon"></div>
            <h3>{{ title }}</h3>
        </div>
        <div class="div-right" v-if="showRight">
            <slot></slot>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps({
    title: {
        type: String
    },
    showRight:{
        type:Boolean,
        default:false,
    }
})
</script>

<style lang="less" scoped>
.icon-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 10px 0;
    .div-flex{
        display: flex;
        align-items: center;
    }
    .div-icon {
        width: 4px;
        height: 14px;
        background: #046BCA;
        border-radius: 1px;
        margin-right: 4px;
    }
    h3 {
        font-family: 'PingFang SC';
        font-style: normal;
        font-weight: 600;
        font-size: 16px;
        line-height: 24px;
        color: #333333;
    }
}
</style>