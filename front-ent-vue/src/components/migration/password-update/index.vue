<template>
  <el-dialog width="400px" v-model="visible" :title="'修改密码'" :close-on-click-modal="false"
    :close-on-press-escape="false" :append-to-body="true">
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmitHandle"
      label-width="100px">
      <el-form-item :label="'当前用户'">
        <span>{{ userName }}</span>
      </el-form-item>
      <el-form-item prop="password" :label="'原密码'">
        <el-input v-model="dataForm.password" type="password" :placeholder="'原密码'" />
      </el-form-item>
      <el-form-item prop="newPassword" :label="'新密码'">
        <el-input v-model="dataForm.newPassword" type="password" :placeholder="'新密码'" />
      </el-form-item>
      <el-form-item prop="confirmPassword" :label="'确认密码'">
        <el-input v-model="dataForm.confirmPassword" type="password" :placeholder="'确认密码'" />
      </el-form-item>
    </el-form>
    <template  #footer>
      <el-button @click="visible = false">{{ '取消' }}</el-button>
      <el-button type="primary" @click="dataFormSubmitHandle">{{ '确定' }}</el-button>
    </template>
  </el-dialog>
</template>

<script>
import API from '@/modules/front-base/api/index'
//const userStore = useUserStore()
export default {
  data() {
    return {
      visible: false,
      dataForm: {
        password: '',
        newPassword: '',
        confirmPassword: ''
      }
    }
  },
  computed: {

    dataRule() {
      var validateComfirmPassword = (rule, value, callback) => {
        if (this.dataForm.newPassword !== value) {
          return callback(new Error('确认密码与新密码输入不一致'))
        }
        callback()
      }
      let pwdRegex = new RegExp('(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[^a-zA-Z0-9]).{8,30}');
      var validateNewmPassword = (rule, value, callback) => {
        if (!pwdRegex.test(this.dataForm.newPassword)) {
          return callback(new Error("含大小写字母、数字、特殊字符、8位以上"))
        }
        callback()
      }
      return {
        password: [
          { required: true, message: '必填项不能为空', trigger: 'blur' }
        ],
        newPassword: [
          { required: true, message: '必填项不能为空', trigger: 'blur' },
          { validator: validateNewmPassword, trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '必填项不能为空', trigger: 'blur' },
          { validator: validateComfirmPassword, trigger: 'blur' }
        ]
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
    },

    // 表单提交
    dataFormSubmitHandle() {
      this.$refs['dataForm'].validate((valid) => {
        if (!valid) return false
        var postData = {
          "type": 2,
          "oldPassword": this.dataForm.password,
          "password": this.dataForm.newPassword
        }
        API.gateway.V2.modifyPwd(postData).then(res => {
          if (res.code == 0) {
            this.$message({
              message: '操作成功',
              type: 'success',
              duration: 500,
              onClose: () => {
                this.visible = false
                this.$router.replace('/login')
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
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.el-form-item__content {
  position: relative;
  .getCode {
    position: absolute;
    right: 10px;
    top: 0;
    cursor: pointer;
    background: none;
    border: none;
    outline: none;
  }
}

:deep(.el-dialog__body) {
  padding: 0 20px 0 0;
}
</style>
