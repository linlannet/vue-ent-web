<template>
    <section class="appIndexOpr" v-loading="loading">
        <editTop :title="vaType == 'edit'?'修改':'新增'" :showBtn="false" useCancel="true" @cancel="vaClose"></editTop>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>编号
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType!='add'" clearable v-model="formData.id" maxlength="20"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>应用名称
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.name" maxlength="20"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        域平台名称
                    </div>
                    <el-select clearable v-model="formData.domainName" filterable remote :remote-method="getDomainOptions" :disabled="vaType=='view'" placeholder="请输入关键字搜索" @change="domainChange" @clear="domainClear">
                        <el-option
                                v-for="(item, index) in domainOptions"
                                :key="index"
                                :label="item.name"
                                :value="item.name">
                        </el-option>
                    </el-select>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        资源存储仓库
                    </div>
                    <el-select clearable v-model="formData.ftpName" :disabled="vaType=='view'" filterable remote :remote-method="getFtpOptions" placeholder="请输入关键字搜索" @change="ftpChange" @clear="ftpClear">
                        <el-option
                                v-for="(item,index) in ftpOptions"
                                :key="index"
                                :label="item.name"
                                :value="item.name">
                        </el-option>
                    </el-select>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        管理单位
                    </div>
                    <el-select clearable v-model="formData.organName" :disabled="vaType=='view'" filterable remote :remote-method="getOrganOptions" placeholder="请输入关键字搜索" @change="organChange" @clear="organClear">
                        <el-option
                                v-for="(item,index) in organOptions"
                                :key="index"
                                :label="item.cmsValue"
                                :value="item.cmsValue">
                        </el-option>
                    </el-select>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        顶级行政区划
                    </div>
                    <div class="div-flex">
                        <el-select v-model="formData.xzqhName" :disabled="vaType=='view'" filterable remote :remote-method="getXzqhOptions" placeholder="请输入关键字搜索" @change="xzqhChange" @clear="xzqhClear">
                            <el-option
                                    v-for="(item,index) in xzqhOptions"
                                    :key="index"
                                    :label="item.name"
                                    :value="item.name">
                            </el-option>
                        </el-select>
                        <!-- <el-button  style="margin-left: 8px;" @click="toXzqh">初始化地域信息</el-button> -->
                    </div>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>状态
                    </div>
                    <el-select clearable v-model="formData.status" :disabled="vaType=='view'" placeholder="请选择">
                        <el-option
                                v-for="(item,index) in statusOptions"
                                :key="index"
                                :label="item.name"
                                :value="item.cddValue">
                        </el-option>
                    </el-select>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType!='view'">*</span>访问路径
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.path" maxlength="50"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        开通站点
                    </div>
                    <el-radio-group v-model="formData.isSite" :disabled="vaType=='view'">
                        <el-radio :label="true">是</el-radio>
                        <el-radio :label="false">否</el-radio>
                    </el-radio-group>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        启用状态
                    </div>
                    <el-radio-group v-model="formData.isOpen" :disabled="vaType=='view'">
                        <el-radio :label="true">是</el-radio>
                        <el-radio :label="false">否</el-radio>
                    </el-radio-group>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        复杂权限应用（含移动APP应用）
                    </div>
                    <el-radio-group v-model="formData.isMobileApp" :disabled="vaType=='view'">
                        <el-radio :label="true">是</el-radio>
                        <el-radio :label="false">否</el-radio>
                    </el-radio-group>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        重点优先级
                    </div>
                    <el-input-number placeholder="请输入" :disabled="vaType=='view'" clearable v-model="formData.priority" controls-position="right" :min="0" :max="9999"></el-input-number>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        应用类型
                    </div>
                    <el-checkbox-group v-model="formData.appType" :disabled="vaType=='view'">
                        <el-checkbox v-for="(item,index) in appTypeOptions" :label="item.label" :key="index">{{item.label}}</el-checkbox>
                    </el-checkbox-group>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        服务类型
                    </div>
                    <el-select clearable v-model="formData.sertypeId" :disabled="vaType=='view'" filterable remote :remote-method="getSertypeOptions" placeholder="请输入关键字搜索" @change="sertypeChange" @clear="sertypeClear">
                        <el-option
                                v-for="(item,index) in sertypeOptions"
                                :key="index"
                                :label="item.name"
                                :value="item.id">
                        </el-option>
                    </el-select>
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
            <el-button @click="vaClose" >取消</el-button>
            <el-button type="primary" :disabled="disabled" color="#046BCA"  @click="submit">确定</el-button>
        </div>
        <div class="buttons" v-else>
            <el-button @click="vaClose" >返 回</el-button>
        </div>
    </section>
</template>
<script>
import REQ from '@/api/req'
import editTop from '../../../../components/block/editTop.vue'
export default {
    name:"appIndexOpr",
    components:{editTop},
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
                id:"",//编号
                name:"",//应用名称
                domainId:"",//域平台名称Id
                domainName:"",//域平台Name
                ftpId:"",//资源存储仓库
                ftpName:"",//资源存储仓库Name
                organId:"",//管理单位
                organName:"",//管理单位Name
                xzqhId:"",//顶级行政区划
                xzqhName:"",//顶级行政区划Name
                status:"1",//状态
                path:"",//访问路径
                isSite:true,//开通站点
                isOpen:true,//禁用状态
                isMobileApp:true,//复杂权限应用（含移动APP应用）
                priority:1,//重点优先级
                appType:['B/S'],//应用类型
                sertypeId:"",//服务类型
                sertypeName:"",//服务类型
                description:"",//描述
            },
            loading:false,
            domainOptions:[],//域平台名称下拉
            ftpOptions:[],//资源存储仓库下拉

            statusOptions:[],//状态下拉
            organOptions:[],//管理单位下拉
            xzqhOptions:[],//行政区划下拉
            sertypeOptions:[],//服务类型下拉
            appTypeOptions:[
                {label:"C/S",value:"C/S"},
                {label:"B/S",value:"B/S"},
                {label:"APP",value:"APP"},
                {label:"WEBAPP",value:"WEBAPP"},
            ],//应用类型多选数据
            disabled:false,
        }
    },
    created(){
        if(this.vaType != 'add'){
            this.getDetailData();
        }
        this.getStatusOptions();//获取状态下拉
    },
    methods:{
        getDetailData(){
            this.loading = true
            REQ.getUrlEntry(null,`/api/system/app/${this.dataInfo.id}`).then(res=>{
                if(res.code == 0){
                    this.formData = {...this.formData,...res.data}
                    this.formData.appType = res.data.appType && res.data.appType!='' ? res.data.appType.split(',') : []
                    this.formData.status = this.formData.status.toString()
                    this.formData.isOpen== !(res.data.isDisabled)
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
            if (!this.formData.id) {
                this.$message({message: '请输入编号。', type: 'warning'});
                return true
            }
            if (!this.formData.name) {
                this.$message({message: '请输入应用名称。', type: 'warning'});
                return true
            }
            if (!this.formData.status) {
                this.$message({message: '请选择状态。', type: 'warning'});
                return true
            }
            if (!this.formData.path) {
                this.$message({message: '请输入访问路径。', type: 'warning'});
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
                    "id":this.formData.id,//编号
                    "name":this.formData.name,//应用名称
                    "domainId":this.formData.domainId,//域平台名称Id
                    "ftpId":this.formData.ftpId,//资源存储仓库
                    "organId":this.formData.organId,//管理单位
                    "xzqhId":this.formData.xzqhId,//顶级行政区划
                    "status":this.formData.status,//状态
                    "path":this.formData.path,//访问路径
                    "isSite":this.formData.isSite,//开通站点
                    "isOpen":this.formData.isOpen,//禁用状态
                    "isMobileApp":this.formData.isMobileApp,//复杂权限应用（含移动APP应用）
                    "priority":this.formData.priority,//重点优先级
                    "appType":this.formData.appType ? this.formData.appType.join(',') : '',//应用类型
                    "sertypeId":this.formData.sertypeId,//服务类型
                    "description":this.formData.description,//描述
            }
            REQ.postUrlOp(params,`/api/system/app/${this.vaType == 'edit'?'update':'save'}`).then(res=>{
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
        //当选项没有所需的数据时，跳转至行政区划管理
        toXzqh(){
            this.$router.push({
                name:"xzqh-index",
            })
        },
        //获取域平台下拉
        getDomainOptions(key){
            let params = {
                page:1,
                limit:10,
                q:key,
            }
            REQ.getUrlEntry(params,'/api/system/app/domain/list').then(res=>{
                if(res.code == 0){
                    this.domainOptions=res.data.list || []
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //域平台切换
        domainChange(val){
            this.domainOptions.forEach((item,index)=>{
                if(val == item.name){
                    this.formData.domainId = item.id
                }
            })
        },
        //域平台清空
        domainClear(){
            this.formData.domainName = ''
            this.formData.domainId = ''
        },
        //获取资源存储仓库下拉
        getFtpOptions(key){
            let params = {
                page:1,
                limit:10,
                q:key,
                isDisabled:0,//查询不禁用的
            }
            REQ.getUrlEntry(params,'/api/system/app/ftp/list').then(res=>{
                if(res.code == 0){
                    this.ftpOptions=res.data.list || []
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //资源存储仓库切换
        ftpChange(val){
            this.ftpOptions.forEach((item,index)=>{
                if(val == item.name){
                    this.formData.ftpId = item.id
                }
            })
        },
        //资源存储仓库清空
        ftpClear(){
            this.formData.ftpName = ''
            this.formData.ftpId = ''
        },
        //获取管理单位下拉
        getOrganOptions(key){
            let params = {
                page:1,
                limit:100,
                key:key,
                orderBy:1,//排序码升序
            }
            REQ.getUrlEntry(params,'/api/system/app/organ/list').then(res=>{
                if(res.code == 0){
                    this.organOptions=res.data.list || []
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //管理单位切换
        organChange(val){
            this.organOptions.forEach((item,index)=>{
                if(val == item.cmsValue){
                    this.formData.organId = item.cmsKey
                }
            })
        },
        //管理单位清空
        organClear(){
            this.formData.organName = ''
            this.formData.organId = ''
        },
        //获取顶级行政区划下拉
        getXzqhOptions(key){
            let params = {
                page:1,
                limit:100,
                q:key,
            }
            REQ.getUrlEntry(params,'/api/system/app/xzqh/list').then(res=>{
                if(res.code == 0){
                    this.xzqhOptions=res.data.list || []
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //顶级行政区划切换
        xzqhChange(val){
            this.xzqhOptions.forEach((item,index)=>{
                if(val == item.name){
                    this.formData.xzqhId = item.id
                }
            })
        },
        //顶级行政区划清空
        xzqhClear(){
            this.formData.xzqhName = ''
            this.formData.xzqhId = ''
        },
        //获取状态下拉
        getStatusOptions(){
            let params ={
                typeCode:"GLOBAL_APP_STATUS",
            }
            REQ.getUrlEntry(params,`api/system/dictionary/list`).then(res=>{
                if(res.code == 0){
                    this.statusOptions = res.data.list
                }
                else {
                    this.$message.error(res.msg)
                }
            })
        },
        //获取服务类型下拉
        getSertypeOptions(key){
            let params = {
                page:1,
                limit:100,
                key:key,
                orderBy:1,//排序码升序
            }
            REQ.getUrlEntry(params,'/api/system/sertype/list').then(res=>{
                if(res.code == 0){
                    this.sertypeOptions=res.data.list || []
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //服务类型切换
        sertypeChange(val){
            this.sertypeOptions.forEach((item,index)=>{
                if(val == item.id){
                    this.formData.sertypeName = item.name
                }
            })
        },
        //服务类型清空
        sertypeClear(){
            this.formData.sertypeName = ''
            this.formData.sertypeId = ''
        },
    }
}
</script>
<style lang="less" scoped>
.appIndexOpr{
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
:deep(.el-radio__input.is-checked+.el-radio__label) {
    color: #046BCA;
}

:deep(.el-radio__input.is-checked .el-radio__inner) {
    border-color: #046BCA;
    background: #046BCA;
}

:deep(.el-checkbox__input.is-checked+.el-checkbox__label) {
    color: #046BCA;
}

:deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
    border-color: #046BCA;
    background: #046BCA;
}
</style>
