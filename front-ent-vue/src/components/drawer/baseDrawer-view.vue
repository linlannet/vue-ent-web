<template>
    <baseDrawer :size="646" v-model:isVisiable="isShow" :showCancel="false" confirm="确认" @confirm="handleCancel">
        <template #title>
            <iconTitle title="查看"></iconTitle>
        </template>
        <template #content>
            <div style="margin:-20px 0 0 0;" v-loading="pageData.loading">
                <div class="d-table">
                    <div class="d-row "
                        :class="{ noBorder: index === (props.showColumn.length - 1), allRow: !item.halfRow }"
                        v-for="(item, index) in props.showColumn" :key="index">
                        <div class="d-l allRow">
                            {{ item.label||'--' }}
                        </div>
                        <div class="d-r" v-if="item.value === 'isDisabled' || item.value === 'isOpen'">
                            {{ item.filterFunc ? item.filterFunc(pageData.formData[item.value]):(pageData.formData[item.value] ? '是' : '否') }}
                        </div>
                        <div class="d-r" v-else-if="item.value === 'status'">
                            {{ getStatusName(pageData.formData[item.value])||'--' }}
                        </div>
                        <div class="d-r" v-else>
                            {{
                                item.filterFunc ? item.filterFunc(pageData.formData[item.value]) : (pageData.formData[item.value]
                            ?? '--') }}
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </baseDrawer>
</template>

<script setup lang="ts">
import baseDrawer from './baseDrawer.vue'
import { computed, reactive, watch } from 'vue';
import iconTitle from '../block/iconTitle.vue'
import REQ from '@/api/req'
import { getStatusName } from '../../utils/index'
const emits = defineEmits(['update:isVisiable'])
const props: any = defineProps({
    isVisiable: {
        type: Boolean,
        default: false
    },
    detailsParams: {
        type: String,
    },
    showColumn: {
        type: Array,
        default: () => {
            return []
        }
    },//详情显示列表
})
let isShow = computed({
    get: () => props.isVisiable,
    set: val => {
        emits("update:isVisiable", val)
    }
})
let pageData = reactive<any>({
    loading: false,
    formData: {},
})
//获取数据
const getDetails = () => {
    pageData.loading = true
    REQ.getUrlEntry(null, props.detailsParams).then((res: any) => {
        pageData.loading = false
        if (res.code == 0) {
            pageData.formData = res.data
        }
    }).catch((err: any) => {
        pageData.loading = false
    })
}
//取消
const handleCancel = (val: boolean) => {
    isShow.value = val
}
watch(() => isShow, () => {
    if (isShow.value) {
        getDetails()
    }
}, { deep: true, immediate: true })
</script>

<style lang="less" scoped>
.d-table {
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
    margin: 10px 0;
    border: 1px solid var(--border-color-light, #E4E7ED);
    border-left: none;

    .d-row {
        width: 50%;
        display: flex;
        align-items: flex-start;
        border-bottom: 1px solid var(--border-color-light, #E4E7ED);

        .d-l {
            display: flex;
            width: 150px;
            align-items: center;
            padding-left: 10px;
            border-right: 1px solid var(--border-color-light, #E4E7ED);
            border-left: 1px solid var(--border-color-light, #E4E7ED);
            background: #F5F7FA;
            color: var(--unnamed, #666);
            height: 40px;
            font-size: 14px;
            font-family: PingFang SC;
            font-style: normal;
            font-weight: 400;
            line-height: 22px;
            letter-spacing: -0.01px;
            box-sizing: border-box;
        }

        .d-r {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: calc(100% - 150px);
            color: var(--unnamed, #333);
            height: 40px;
            font-size: 14px;
            font-family: PingFang SC;
            font-style: normal;
            font-weight: 400;
            padding: 0 16px;
            letter-spacing: -0.01px;
            background: var(--fill-color-blank, #FFF);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            box-sizing: border-box;
        }
    }

    .allRow {
        width: 100%;
    }

    .noBorder {
        border: none;
    }

    .borderLeft {
        border-left: 1px solid var(--border-color-light, #E4E7ED);
    }
}
</style>