<template>
    <div class="form-flex" :style="style">
        <slot></slot>
    </div>
</template>

<script setup lang="ts">
defineProps(["style"])
</script>

<style lang="less" scoped>
.form-flex{
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
    justify-content: space-between;
}
</style>