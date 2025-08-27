<template>
    <section class="configIndexOpr" v-loading="loading">
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>配置项名称
                    </div>
                    <el-input maxlength="50" placeholder="请输入"  :disabled="vaType=='view'" clearable v-model="formData.configKey"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        状态
                    </div>
                    <el-radio-group v-model="formData.isDisabled" :disabled="vaType=='view'">
                        <el-radio :label="false">正常</el-radio>
                        <el-radio :label="true">停用</el-radio>
                    </el-radio-group>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="24">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>配置项值
                    </div>
                    <el-input
                        type="textarea"
                        placeholder="请输入"
                        v-model="formData.configValue"
                        maxlength="2000"
                        show-word-limit
                        :rows="5"
                        :disabled="vaType=='view'"
                    >
                    </el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="24">
                <div class="col-input">
                    <div class="title">
                        描述
                    </div>
                    <el-input type="textarea" show-word-limit :rows="3" placeholder="请输入" :maxlength="300" :disabled="vaType=='view'" v-model="formData.remark"></el-input>
                </div>
            </el-col>
        </el-row>
    </section>
</template>
<script>
import REQ from '@/api/req'
export default {
    name:"configIndexOpr",
    // components:{},
    props:{
        vaType:{
            type:String,
            default:"add"
        },//操作类型
        dataInfo:{
            type:Object,
            default:()=>{
                return {}
            }
        },//列表传入数据
    },
    data(){
        return{
            formData:{
                "configKey": "",
                "configValue": "",
                "remark": "",
                isDisabled:false,
            },
            nameOptions:[],//配置项名称下拉
            loading:false,
        }
    },
    created(){
        if(this.vaType != 'add'){
            this.getDetailData();
        }
    },
    methods:{
        getDetailData(){
            this.loading = true
            REQ.getUrlEntry(null,`/api/system/config/${this.dataInfo.configId}`).then(res=>{
                if(res.code == 0){
                    this.formData = res.data
                }else{
                    this.$message.error(res.msg)
                }
                this.loading = false
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //非空校验
        validateFrom(){
            if (!this.formData.configKey) {
                this.$message({message: '请输入配置项名称。', type: 'warning'});
                return true
            }
            // if (!this.formData.isDisabled) {
            //     this.$message({message: '请选择禁用状态。', type: 'warning'});
            //     return true
            // }
            if (!this.formData.configValue) {
                this.$message({message: '请输入配置项值。', type: 'warning'});
                return true
            }
            // if (!this.formData.description) {
            //     this.$message({message: '请输入描述（分类标记）。', type: 'warning'});
            //     return true
            // }
            return false
        },
        submit(){
            if(this.validateFrom()){
                return false
            }
            REQ.postUrlOp(this.formData,`/api/system/config/${this.vaType == 'edit'?'update':'save'}`).then(res=>{
                if(res.code == 0){
                    this.$message.success(this.vaType == 'edit' ? '修改成功' : '新增成功')
                    this.success();
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        success(){
            this.$emit("operateSuccess")
        },
    }
}
</script>
<style lang="less" scoped>
.configIndexOpr{
    background: #ffffff;
    padding: 24px;
    //输入框公共样式
    .col-input{
        margin-bottom: 24px;
        width: 100%;
        .title{
            color: #333333;
            font-weight: 600;
            font-size: 14px;
            line-height: 14px;
            margin-bottom: 16px;
            .must{
                color:#F43849;
            }
        }
        //输入框样式
        :deep(.el-input){
            // line-height: 30px;
            .el-input__inner{
                height: 30px;
            }
            //清空图标样式
            .el-input__icon{
                line-height: 30px;
            }
        }
        //输入框禁用后颜色
        :deep(.is-disabled .el-input__inner){
            background-color: #FFFFFF;
        }
        //文本域禁用后颜色
        :deep(.is-disabled .el-textarea__inner){
            background-color: #FFFFFF;
        }
        //选择框样式
        :deep(.el-select){
            width: 100%;
            .el-input__inner{
                height: 30px;
                line-height: 30px;
                // width: 266.67px;
            }
            .el-input__suffix{
                .el-input__suffix-inner{
                    .el-select__caret{
                        line-height: 30px;
                    }
                }
            }
        }
        //日期选择样式
        :deep(.el-date-editor){
            width: 100%;
        }
        //单选框样式
        :deep(.el-radio-group){
            display: flex;
            align-items: center;
            height: 30px;
        }
        //数字输入框样式
        :deep(.el-input-number){
            line-height: 30px;
            width: 100%;
            .el-input-number__decrease{
                line-height: 15px;
            }
            .el-input-number__increase{
                line-height: 15px;
            }
        }
    }
}
:deep(.el-radio__input.is-checked+.el-radio__label) {
color: #046BCA;
}:deep(.el-radio__input.is-checked .el-radio__inner) {
border-color: #046BCA;
background: #046BCA;
}
</style>
