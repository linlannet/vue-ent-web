<template>
    <section class="wiocTags">
        <el-tag :key="tag" :closable="!disabled" v-for="tag in inputTags" :disable-transitions="false" @close="handleClose(tag)">
            {{ tag }}
        </el-tag>
        <el-input class="input-new-tag" v-if="inputVisible" v-model="inputValue" ref="saveTagInput" maxlength="20" show-word-limit
            @keyup.enter.native="handleInputConfirm" @blur="handleInputConfirm" :disabled="disabled" >
        </el-input>
        <el-button v-else :disabled="disabled" class="button-new-tag" @click="showInput">{{ butText }}</el-button>
    </section>
</template>
<script>
export default {
    name: "wiocTags",
    // components:{},
    props: {
        butText: {
            type: String,
            default: '输入标签'
        },
        modelValue:{
            type:Array
        },
        disabled:{
            type:Boolean,
            default:false
        },//是否禁用
    },
    data() {
        return {
            inputTags: [],
            inputVisible: false,//是否显示输入框
            inputValue: "",//输入值
        }
    },
    created() {
        this.inputTags = this.modelValue
    },
    watch:{
        modelValue:{
            handler(val){
                this.inputTags = val
            }
        }
    },
    methods: {
        handleClose(tag) {
            this.inputTags.splice(this.inputTags.indexOf(tag), 1);
        },
        showInput() {
            this.inputVisible = true;
            this.$nextTick(_ => {
                this.$refs.saveTagInput.$refs.input.focus();
            });
        },
        handleInputConfirm() {
            let inputValue = this.inputValue;
            if (inputValue && inputValue!='') {
                this.inputTags.push(inputValue);
            }
            this.inputVisible = false;
            this.inputValue = '';
        },
    }
}
</script>
<style lang="scss" scoped>
.wiocTags {
    // .el-tag+.el-tag {
    //     margin-left: 10px;
    //     height: 30px;
    // }
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    :deep(.el-tag){
        height: 30px;
        // margin-right: 10px;
    }
    .button-new-tag {
        // margin-left: 10px;
        height: 30px;
        line-height: 30px;
        padding-top: 0;
        padding-bottom: 0;
    }

    .input-new-tag {
        width: 90px;
        margin-left: 10px;
        vertical-align: bottom;
    }
}
</style>