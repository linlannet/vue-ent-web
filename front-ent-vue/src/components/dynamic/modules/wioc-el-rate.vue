<template>
    <div>
        <!-- 评分组件 -->
        <el-rate v-model="rateValue" />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
const emits=defineEmits(['update:modelValue'])
const props=defineProps(["modelValue"])
const rateValue=computed({
    get: () => props.modelValue||0,
    set: val => {
        emits("update:modelValue", val)
    }
})
</script>

<style scoped>

</style>