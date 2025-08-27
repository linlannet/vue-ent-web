<template>
    <section class="restPass">
        <el-dialog title="重置密码" custom-class="flagshipDialog" width="25%" v-model="dialogVisible" top="10vh" destroy-on-close  @close="dialogCancel">
            <div class="dialog-body">
                <div class="search">
                    <el-row :gutter="24">
                        <el-col :span="24">
                            <div class="grid-contentS">
                                <span>新密码：</span>
                                <el-input placeholder="请输入密码" clearable v-model="password" show-password maxlength="30" show-word-limit></el-input>
                            </div>
                        </el-col>
                    </el-row>
                </div>
                <div class="passRule">
                    <img src="../../assets/img/tipIcon.png"/>
                    <div class="ruleText">密码必须包含大写字母、小写字母、数字、特殊字符,且长度不少于8位</div>
                </div>
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="dialogCancel">取 消</el-button>
                    <el-button type="primary" @click="submit" color="#046BCA">提 交</el-button>
                </div>
            </template>
        </el-dialog>
    </section>
</template>
<script>
import REQ from '@/api/req'
import {validatePassword} from '../../utils/verify'
export default {
    name:"restPass",
    props:{
        restPassVisible:{
            type:Boolean,
            default:false,
        },//弹框显隐
        restPassData:{
            type:Array,
            default:()=>{
                return []
            }
        },//需要重置密码数据
    },
    data(){
        return{
            dialogVisible:false,
            submitDisable:false,//提交禁用
            password:"",
        }
    },
    watch:{
        restPassVisible:{
            handler(val){
                this.dialogVisible = val
                this.password = ""
            }
        },
    },
    methods:{
        // blurHandle(value){
        //     let pwdRegex = new RegExp('^(?![0-9]+$)(?![a-zA-Z]+$)(?![\\W]+$)(?![_]+$)[0-9A-Za-z\\W_]{8,30}$')
        //     return pwdRegex.test(value)
        // },
        //提交
        submit(){
            if(!validatePassword(this.password)){
                this.$message.warning("密码必须包含大写字母、小写字母、数字、特殊字符,且长度不少于8位")
                return false
            }
            this.submitDisable = true
            let params = {
                "password": this.password,
            }
            let ids = this.restPassData.map(item=>item.id)
            let url = '/api/admin/user/resetpassword/' + ids.join(',')
            REQ.postUrlOp(params,url).then(res=>{
                if(res.code == 0){
                    this.$message.success("密码重置成功")
                    this.success();
                }else{
                    this.$message.error(res.msg)
                }
                this.submitDisable = false
            }).catch(err=>{
                this.$message.error(err)
                this.submitDisable = false
            })
            
        },
        //初始化成功
        success(){
            this.$emit("restPassSuccess")
        },
        //弹框关闭
        dialogCancel(){
            this.$emit("restPassCancel")
        },
    }
}
</script>
<style lang="less" scoped>
.restPass{
    .search{
        // padding-bottom: 16px;
        margin-bottom: 16px;
        .grid-contentS {
            display: flex;
            align-items: center;
            span {
                flex-shrink: 0;
                font-size: 14px;
                font-family: PingFang, PingFang-SC;
                color: #333333;
                line-height: 14px;
            }
            //输入框样式
            :deep(.el-input){
                width: 100%;
                .el-input__inner{
                    height: 30px;
                }
                //清空图标样式
                .el-input__icon{
                    line-height: 30px;
                }
            }
        }
    }
    .passRule{
        display: flex;
        align-items: center;
        margin-top: 24px;
        img{
            width: 20px;
            height: 20px;
            margin-right: 5px;
        }
        .ruleText{
            font-size: 12px;
            // color: #c5c5c5;
            color: #333333;
            line-height: 20px;
        }
    }
}
</style>