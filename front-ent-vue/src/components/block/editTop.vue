<template>
    <div class="edit-top">
        <div class="title" style="display: flex;align-items: center;cursor: pointer">
            <div class="back" @click="cancel" v-if="props.showReturn">
                <el-icon size="16" color="#333333">
                    <ArrowLeft />
                </el-icon>
                返回&nbsp;&nbsp;&nbsp;&nbsp;<span style="color: #DCDFE6;">|</span>&nbsp;&nbsp;&nbsp;&nbsp;
            </div>
            {{ props.title }}
        </div>
        <div v-if="props.showBtn" class="search" style="justify-content: flex-end">
            <el-button :color="btnColor[0]" @click="emits('reset')">{{ btnName[0] }}</el-button>
            <el-button :color="btnColor[1]" @click="emits('submit')" style="--el-button-text-color:#FFFFFF;">{{ btnName[1]
            }}</el-button>
        </div>
        <slot name="selectGroup"></slot>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
const props = defineProps({
    showBtn: {
        type: Boolean,
        default: true
    },
    title: {
        type: String,
        default: ""
    },
    btnName: {
        type: Array,
        default: () => ["重置", '提交']
    },
    btnColor: {
        type: Array,
        default: () => ["", '#046BCA']
    },
    showReturn: {
        type: Boolean,
        default: true
    },//是否显示返回按钮
    useCancel:{
        type: Boolean,
        default: false
    },//是否使用-1
})
const emits = defineEmits(['reset', 'submit','cancel'])
const router = useRouter()
const cancel=function(){
    if(props.useCancel){
        emits('cancel')
    }else{
        router.go(-1)
    }
}
</script>

<style lang="less" scoped>
.edit-top {
    font-family: 'PingFang SC';
    font-style: normal;
    display: flex;
    align-items: center;
    justify-content: space-between;
    // height: 52px;
    padding: 10px 0px;
    box-sizing: border-box;
    background-color: #ffffff;

    .title {
        font-weight: 600;
        font-size: 18px;
        line-height: 26px;
        color: #33373F;
        width: calc(100% - 302px);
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
        width: 302px;

        .search-filter {
            cursor: pointer;
            margin-left: 10px;

            img {
                width: 46px;
                height: 32px;
            }
        }
    }

    .select {
        margin-right: 20px;
        // justify-content: flex-end
    }
}
</style>