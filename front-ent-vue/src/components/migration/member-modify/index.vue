<template>
    <el-dialog width="400px" v-model="visible" :title="'信息修改'" :close-on-click-modal="false"
        :close-on-press-escape="false" :append-to-body="true">
        <el-form :model="dataForm" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle()" label-width="100px">
            <el-form-item :label="'当前用户'">
                <span>{{ userName }}</span>
            </el-form-item>
            <el-form-item prop="nickname" :label="'用户昵称'">
                <el-input v-model="dataForm.nickName" type="text" :placeholder="'用户昵称'" />
            </el-form-item>
            <el-form-item prop="idName" :label="'真实姓名'">
                <el-input v-model="dataForm.idName" type="text" :placeholder="'真实姓名'" />
            </el-form-item>
        </el-form>
        <template #footer>
            <el-button @click="visible = false">{{ '取消' }}</el-button>
            <el-button type="primary" @click="dataFormSubmitHandle()">{{ '确定' }}</el-button>
        </template>
    </el-dialog>
</template>

<script>
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'

//const userStore = useUserStore()
export default {
    data() {
        return {
            visible: false,
            dataForm: {
                nickName: '',
                idName: '',
                name: '',
                idNum: '',
                username: '',
                userSignature: '',
                intro: '',
                mobile: '',
                tel: ''
            }
        }
    },
    computed: {
        //正则表达验证不能为空
        dataRule() {
            return {
                nickName: [
                    { required: true, message: '必填项不能为空', trigger: 'blur' }
                ],
                idName: [
                    { required: true, message: '必填项不能为空', trigger: 'blur' }
                ],
                idNum: [
                    { required: true, message: '必填项不能为空', trigger: 'blur' }
                ],
                userSignature: [
                    { required: true, message: '必填项不能为空', trigger: 'blur' }
                ],
                intro: [
                    { required: true, message: '必填项不能为空', trigger: 'blur' }
                ],
            }
        },
        userName() {
            //return useUserStore().userInfo.memberUserInfo.name
            return ""
        }
    },
    methods: {
        init() {
            this.visible = true
            this.getUserInfo()
        },
        //用户信息回显
        getUserInfo() {
            let params = {
                type: "1",
                actionType: "1"
            }
            API.gateway.V2.getWorkBaseInfo(params).then(data => {
                if (data && data.code == 0) {
                    this.dataForm = data.data;
                }
            })
        },
        // 表单提交
        dataFormSubmitHandle: utils.core.debounce(function () {
            this.dataForm.tel = this.dataForm.mobile;
            var postData = {
                idName:this.dataForm.idName,
                nickName:this.dataForm.nickName
            }
            API.gateway.V2.modifyUserInfo(postData).then(res => {
                if (res && res.code == 0) {
                    this.$message({
                        message: '操作成功',
                        type: 'success',
                        duration: 500,
                        onClose: () => {
                            this.visible = false
                        }
                    })
                } else {
                    this.$message({
                        message: res.msg,
                        type: 'error',
                        duration: 3000
                    })
                }

            })
        }, 1000, true)
    }
}
</script>
<style lang="scss" scoped>
.el-form-item {
    margin-bottom: 15px;
}

:deep(.el-dialog__body) {
    padding: 0 20px 0 0;
}
</style>
