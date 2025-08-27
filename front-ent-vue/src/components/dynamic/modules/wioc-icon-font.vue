<template>
    <div class="wioc-icon-font">
        <!-- <el-input v-model="pageData.iconText" @change="inputChange" @click="inputClick" :placeholder="props.placeholder"></el-input> -->
        <icon-svg class="wioc-icon-svgA" v-if="pageData.iconText" :name="pageData.iconText" @click="inputClick" />
        <div class="iconSelect" @click="inputClick" v-else>
            <Plus style="width: 28px;height: 28px;" />
        </div>
        <i v-if="pageData.iconText" @click="iconDel" class="delete">
            <Delete style="width: 14px;height: 14px;" />
        </i>
        <el-dialog class="wioc-dialog" v-model="pageData.dialogVisible" :title="props.title" width="579px" lock-scroll
            align-center>
            <div class="dialog-body">
                <div class="db-box">
                    <el-input prefix-icon="Search" v-model="pageData.searchText" placeholder="请输入" clearable />
                    <el-scrollbar style="width: 100%;margin-top: 16px;" tag="div" height="480px">
                        <div class="iconList">
                            <div class="iconBlock" v-for="(item, index) in filteredIconList" :key="index"
                                @click="iconSelect(item, index)">
                                <icon-svg class="wioc-icon-svg" :name="item.id"
                                    :class="pageData.selectedIcon == item.id ? 'activate' : ''" />
                            </div>
                        </div>
                    </el-scrollbar>
                </div>
            </div>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="pageData.dialogVisible = false">取消</el-button>
                    <el-button color="#046BCA" type="primary" @click="submit">
                        确定
                    </el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { reactive, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute()
const props = defineProps({
    modelValue: {
        type: String,
        default: ''
    },//双向绑定值
    placeholder: {
        type: String,
        default: '请点击选择'
    },
    title: {
        type: String,
        default: '选择图标'
    },
    disabled: {
        type: Boolean,
        default: false,
    },//是否禁用
})
const emits = defineEmits(['update:modelValue'])
let pageData = reactive<any>({
    searchText: '',
    iconText: '',
    dialogVisible: false,
    iconList: [],
    selectedIcon: '',
})
const inputChange = function () {

}
//输入框点击
const inputClick = function () {
    if (props.disabled) return
    pageData.dialogVisible = true
}

//图标选择
const iconSelect = function (item: any, index: number) {
    pageData.selectedIcon = item.id
}
const iconDel = function () {
    if (props.disabled) return
    pageData.selectedIcon = ''
    pageData.iconText = ''
    emits('update:modelValue', pageData.iconText)
}
const submit = function () {
    pageData.iconText = pageData.selectedIcon
    emits('update:modelValue', pageData.iconText)
    pageData.dialogVisible = false
}
const init = function () {
    if (props.modelValue) {
        pageData.iconText = props.modelValue
        pageData.selectedIcon = props.modelValue
    }
    pageData.iconList = document.getElementsByTagName("svg")[0].childNodes
}
init()
// 计算属性，根据searchId的值来过滤iconList
const filteredIconList = computed(() => {
    if (pageData.searchText == '') {
        // 如果searchId为空，则返回全部数据
        return pageData.iconList;
    } else {
        // 否则，返回匹配的数据
        // 对象过滤，实现模糊匹配
        return Object.values(pageData.iconList).filter((item: any) => {
            // 假设要匹配的字段是 item.id
            return item.id.includes(pageData.searchText);
        });
    }
});
watch(() => props.modelValue, () => {
    if (props.modelValue) {
        pageData.iconText = props.modelValue
        pageData.selectedIcon = props.modelValue
    }
})
</script>

<style lang="less" scoped>
.wioc-icon-font {
    .wioc-icon-svgA {
        border: 1px dashed #d9d9d9;
        border-radius: 6px 6px 0px 0px;
        cursor: pointer;
        width: 128px !important;
        height: 128px !important;
    }

    .iconSelect {
        border: 1px dashed #d9d9d9;
        border-radius: 6px;
        width: 128px;
        height: 128px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .delete {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 8px 0px;
        border-radius: 0px 0px 6px 6px;
        border-right:1px dashed #d9d9d9;
        border-bottom:1px dashed #d9d9d9;
        border-left:1px dashed #d9d9d9;
    }

    .wioc-dialog {
        .dialog-body {}
    }

    .iconList {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;

        .iconBlock {

            // width: 100%;
            .wioc-icon-svg {
                cursor: pointer;
                width: 24px !important;
                height: 24px !important;
            }

            .activate {
                color: #046BCA;
            }
        }
    }
}
</style>