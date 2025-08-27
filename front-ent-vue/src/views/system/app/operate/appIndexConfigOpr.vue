<template>
    <section class="appIndexOpr" v-loading="loading">
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>应用名称
                    </div>
                    <el-input placeholder="请输入" :disabled="true" clearable v-model="formData.appId" maxlength="20"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>配置项键名称
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.confKey" maxlength="20"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>配置项中文说明
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.confName" maxlength="20"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>配置项代码
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.confCode" maxlength="20"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>状态
                    </div>
                    <el-select v-model="formData.status" placeholder="请选择" :disabled="vaType=='view'" >
                        <el-option v-for="(item,index) in statusOptions" :key="index" :label="item.value" :value="item.name"></el-option>
                    </el-select>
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
                        v-model="formData.confValue"
                        maxlength="100"
                        show-word-limit
                        :rows="3"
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
                    <el-input
                        type="textarea"
                        placeholder="请输入"
                        v-model="formData.description"
                        maxlength="100"
                        show-word-limit
                        :rows="3"
                        :disabled="vaType=='view'"
                    >
                    </el-input>
                </div>
            </el-col>
        </el-row>
        <div class="buttons" v-if="vaType == 'edit' || vaType == 'add'">
            <el-button @click="vaClose" size="small">取消</el-button>
            <el-button type="primary" :disabled="disabled" size="small" @click="submit">确定</el-button>
        </div>
        <div class="buttons" v-else>
            <el-button @click="vaClose" size="small">返 回</el-button>
        </div>
    </section>
</template>
<script>
import REQ from '@/api/req'
export default {
    name:"appIndexConfigOpr",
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
                appId:this.$route.query.dataInfo,//应用名称
                confKey:"",//配置项键名称
                confName:"",//配置项中文说明
                confCode:"",//配置项代码
                confValue:"",//配置项值
                status:"",//状态
                description:"",//描述
            },
            loading:false,
            statusOptions:[//0未生效1后台使用2前台WORK使用3前台H5使用9禁用
                {name:"0",value:"未生效"},
                {name:"1",value:"后台使用"},
                {name:"2",value:"前台WORK使用"},
                {name:"3",value:"前台H5使用"},
                {name:"9",value:"禁用"}
            ],
            disabled:false,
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
            let url = 'api/system/appsite/' + this.dataInfo.id
            REQ.getUrlEntry({}, url).then(res => {
                if(res.code == 0){
                    this.formData = res.data
                    this.formData.status = this.formData.status.toString()
                }else{
                    this.$message.error(res.msg)
                }
                this.loading = false
            }).catch(err=>{
                this.$message.error(err)
                this.loading = false
            })
        },
        //非空校验
        validateFrom(){
            if (!this.formData.appId) {
                this.$message({message: '请输入应用名称。', type: 'warning'});
                return true
            }
            if (!this.formData.confKey) {
                this.$message({message: '请输入配置项键名称。', type: 'warning'});
                return true
            }
            if (!this.formData.confName) {
                this.$message({message: '请输入配置项中文说明。', type: 'warning'});
                return true
            }
            if (!this.formData.confCode) {
                this.$message({message: '请输入配置项代码。', type: 'warning'});
                return true
            }
            if (!this.formData.status) {
                this.$message({message: '请选择状态。', type: 'warning'});
                return true
            }
            if (!this.formData.confValue) {
                this.$message({message: '请输入配置项值。', type: 'warning'});
                return true
            }
            return false
        },
        submit(){
            if(this.validateFrom()){
                return false
            }
            if(this.disabled){
                return false
            }
            this.disabled=true
            let params = {
                appId:this.formData.appId,//应用名称
                confKey:this.formData.confKey,//配置项键名称
                confName:this.formData.confName,//配置项中文说明
                confCode:this.formData.confCode,//配置项代码
                confValue:this.formData.confValue,//配置项值
                status:this.formData.status,//状态
                description:this.formData.description,//描述
                siteId: 1,
                creatorId:""
            }
            let url =""
            if(this.vaType == 'add'){
                url="/api/system/appsite/save"
            }else if(this.vaType == 'edit'){
                url="/api/system/appsite/update"
                params = {
                    ...params,
                    id: this.dataInfo.id
                }
            }
            REQ.postUrlOp(params, url).then((res) => {
                this.disabled=false
                if(res.code == 0){
                    this.$message.success(this.vaType == 'edit' ? '修改成功' : '新增成功')
                    this.success();
                }else{
                    this.$message.error(res.msg||"提交失败")
                }
            }).catch(err=>{
                this.disabled=false
                this.$message.error(err||"提交失败")
            })
        },
        success(){
            this.$emit("operateSuccess")
        },
        vaClose(){
            this.$emit('vaClose')
        },
    }
}
</script>
<style lang="scss" scoped>
.appIndexOpr{
    background: #ffffff;
    padding: 24px;
    .div-flex{
        display: flex;
        align-items: center;
    }
    :deep(.el-button--small){
        padding: 8px 16px;
    }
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
    .buttons{
        display: flex;
        align-items: center;
        justify-content: center;
    }
}

</style>
