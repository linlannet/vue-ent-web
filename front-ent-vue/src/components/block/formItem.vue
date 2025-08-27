<template>
    <div class="form-item" :style="{ width: width }">
        <div v-if="label" class="form-item-label">
            {{ label }}<span v-if="required">*</span>
            <slot name="labelRight"></slot>
        </div>
        <slot></slot>
    </div>
</template>

<script setup lang="ts">
defineProps(["label", "width","required"])
</script>

<style lang="less" scoped>
.form-item {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    flex-direction: column;
    margin: 10px 0;

    .form-item-label {
        display: flex;
        align-items: center;
        color:#333;
        font-family: PingFang SC;
        font-size: 14px;
        font-style: normal;
        line-height: 22px;
        letter-spacing: -0.01px;
        margin-bottom: 9px;
        span{
            color:#D80A0D;
            margin-left: 3px;
        }
    }
}
</style>