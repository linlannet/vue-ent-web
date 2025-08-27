<template>
    <div class="edit-top">
        <div class="title" style="display: flex;align-items: center;cursor: pointer">
            <slot name="title">
                <div v-if="props.showBack" class="back" @click="router.go(-1)">
                    <el-icon size="16" color="#333333">
                        <ArrowLeft />
                    </el-icon>
                    返回&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #DCDFE6;">|</span>&nbsp;&nbsp;&nbsp;&nbsp;
                </div>
                {{ props.title }}
            </slot>
        </div>
        <div class="search" style="justify-content: flex-end">
            <slot name="preSearch"></slot>
            <el-input v-if="showSearch" v-model="q" :placeholder="props.placeholder" style="margin-right: 12px;"
                :style="{ width: props.width + 'px' }" clearable @clear="emits('search', trimQ)">
                <template #append>
                    <el-button @click="emits('search', trimQ)" icon="Search" style="color: #ffffff;" color="#046BCA"
                        type="primary"></el-button>
                </template>
            </el-input>
            <el-button v-if="showFilter" icon="Filter" color="#046BCA" @click="emits('filterSearch', trimQ)">筛选</el-button>
            <el-button v-if="showImport" icon="Upload" @click="emits('import')">导入</el-button>
            <el-button v-if="showExport" icon="Download" @click="emits('export')">导出</el-button>
            <el-button v-if="showDel" icon="DeleteFilled" color="#D80A0D" @click="emits('del')">{{ props.delBtnName
            }}</el-button>
            <slot name="btnGroup">
                <el-button icon="Plus" v-if="props.showAdd" color="#046BCA" @click="emits('add')">{{ props.addBtnName
                }}</el-button>
            </slot>
            <!-- <el-button v-if="showMore" icon="ArrowDown" @click="emits('more')">更多</el-button> -->
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
const props = defineProps({
    title: {
        type: String,
        default: ""
    },
    addBtnName: {
        type: String,
        default: "新增"
    },
    delBtnName: {
        type: String,
        default: "删除"
    },
    showMore: {
        type: Boolean,
        default: true
    },
    showImport: {
        type: Boolean,
        default: false
    },
    showExport: {
        type: Boolean,
        default: false
    },
    showDel: {
        type: Boolean,
        default: false
    },
    showAdd: {
        type: Boolean,
        default: true
    },
    showSearch: {
        type: Boolean,
        default: true
    },
    showFilter: {
        type: Boolean,
        default: true
    },
    showBack: {
        type: Boolean,
        default: false
    },
    width: {
        type: Number,
        default: 200
    },
    placeholder: {
        type: String,
        default: "请输入"
    }
})
let q = ref("")
const trimQ=computed(()=>{
    return (q.value||"").trim()
})
const emits = defineEmits(['search', 'add', 'more', 'import', 'export', 'del','filterSearch'])
const router = useRouter()
</script>

<style lang="less" scoped>
.edit-top {
    font-family: 'PingFang SC';
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 52px;
    box-sizing: border-box;
    background-color: #ffffff;

    .title {
        font-weight: 600;
        font-size: 18px;
        line-height: 26px;
        color: #33373F;
        width: calc(100% - 302px);
        min-width: max-content;
    }

    .back {
        display: flex;
        align-items: center;
        font-size: 14px;
        text-align: center;
        font-weight: normal;
        padding-top: 3px;
        letter-spacing: -0.01px;
        color: #333333;
    }

    .search {
        display: flex;
        align-items: flex-start;

        .search-filter {
            cursor: pointer;
            margin-left: 10px;

            img {
                width: 46px;
                height: 32px;
            }
        }
    }

    :deep(.el-input-group__append, .el-input-group__prepend) {
        background-color: #046BCA;
    }
}
</style>