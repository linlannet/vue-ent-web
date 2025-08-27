<template>
    <section class="configPartsIndexOpr" v-loading="loading">
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must">*</span>配置键名称
                    </div>
                    <el-input maxlength="50" placeholder="请输入" :disabled="vaType=='view' || vaType=='edit'" clearable v-model="formData.cfgKey"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must">*</span>配置项值
                    </div>
                    <el-input maxlength="50" placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.cfgValue"></el-input>
                </div>
            </el-col>
        </el-row>
    </section>
</template>
<script>
import REQ from '@/api/req'
export default {
    name:"configPartsIndexOpr",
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
                id:"",//配置键名称
                cfgValue:"",//配置项值
            },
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
            REQ.getUrlEntry(null,`/api/system/parts/${this.dataInfo.cfgKey}`).then(res=>{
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
            if (!this.formData.cfgKey) {
                this.$message({message: '请输入配置键名称。', type: 'warning'});
                return true
            }
            if (!this.formData.cfgValue) {
                this.$message({message: '请输入配置项值。', type: 'warning'});
                return true
            }
            return false
        },
        submit(){
            if(this.validateFrom()){
                return false
            }
            let params = {
                "cfgKey":this.formData.cfgKey,//配置键名称
                "cfgValue":this.formData.cfgValue,//配置项值
            }
            REQ.postUrlOp(params,`api/system/parts/${this.vaType == 'edit' ?'update':'save'}`).then(res=>{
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
        }
    }
}
</script>
<style lang="less" scoped>
.configPartsIndexOpr{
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
</style>