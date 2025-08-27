<template>
      <section class="add" v-loading="loading">
          <editTop :title="editTitle" :btn-name="['取消', '提交']" @reset="cancel" @submit="submit" :useCancel="true"
      @cancel="cancel"></editTop>
        <div class="table">
          <el-row :gutter="24">
            <el-col :span="12">
              <field-item-title fieldName="类型编码" IsRequired="true">
                <el-input placeholder="请输入" :disabled="isDisabled" maxlength="30" clearable v-model="formData.id"></el-input>
              </field-item-title>
            </el-col>
            <el-col :span="12">
              <field-item-title fieldName="类型名称" IsRequired="true">
                <el-input placeholder="请输入" maxlength="30" clearable v-model="formData.name"></el-input>
              </field-item-title>
            </el-col>
            <el-col :span="12">
              <field-item-title fieldName="类型简称">
                <el-input placeholder="请输入" maxlength="30" clearable v-model="formData.sname"></el-input>
              </field-item-title>
            </el-col>
            <el-col :span="12">
              <field-item-title fieldName="排序">
                <el-input-number v-model="formData.priority" controls-position="right" :min="-999999"></el-input-number>
              </field-item-title>
            </el-col>
            <el-col :span="24">
              <field-item-title fieldName="描述">
                <el-input type="textarea" placeholder="请输入,限制字数100" maxlength="100" v-model="formData.description"
              show-word-limit rows="6"></el-input>
              </field-item-title>
            </el-col>
          </el-row>
        </div>
      </section>
    </template>
    <script>
    import REQ from '@/api/req'
    import editTop from '../../../components/block/editTop.vue'
    import fieldItemTitle from '../../../components/migration/form/field-item-title.vue'
    export default {
      name: "righttypeAdd",
      components:{
        fieldItemTitle,
        editTop
      },
      props: {
        dialogVisible: {
         type: Boolean,
         default: false,
        },
        editType: {
          type: String,
          default: "add",
        },
        dataId: {
        type: String,
        default: ""
        },
      },
      data() {
        return {
          editTitle: "",
          formData: {
            priority:1
          },
          loading: false,
          showAdd: "",
          isDisabled:true
        };
      },
      computed: {
       isVisible: {
         set(val) {
          this.$emit("update:dialogVisible", val);
         },
         get() {
          return this.dialogVisible;
         },
       },
      },
      created() {
        this.init()
      },
      methods: {
        init(){
          if (this.editType == "modify") {
            this.showAdd = "20";
            this.editTitle = "修改";
            this.isDisabled = true
            this.getFormData();
          } else {
            this.showAdd = "10";
            this.editTitle = "新增";
            this.isDisabled = false
          }
        },
        //获取回显
        getFormData() {
          this.loading = true;
          REQ.getUrlEntry({},"/api/system/righttype/" + this.dataId).then(res=>{
            if (res.code == 0) {
              this.formData = res.data;
            } else {
              this.$message.error(res.msg);
            }
            this.loading = false;
          });
        },
       
        //非空校验
        validate(){
          if(this.editType != "modify"){
            if (!this.formData.id) {
                this.$message({message: '类型编码不能为空', type: 'warning'});
                return false
            }
          }
            if (!this.formData.name) {
                this.$message({message: '类型名称不能为空', type: 'warning'});
                return false
            }
            // if (!this.formData.sname) {
            //     this.$message({message: '类型简称不能为空', type: 'warning'});
            //     return false
            // }
            
            return true
        },
       
        //提交
        submit() {
         if (!this.validate()) {
            return false;
          }
          let newJson = JSON.parse(JSON.stringify(this.formData));
          if (!this.dataId && this.editType == "modify") {
            newJson.id = this.dataId;
          }
          this.loading = true;
          REQ.postUrlOp(newJson,'/api/system/righttype/' + (this.editType == "modify"?'update':'save')).then(res=>{
            if (res.code == 0) {
              this.loading = false;
              this.$message({ message: '提交成功', type: 'success'  });
              this.$emit("editSuccess", false);
            } else {
              this.$message.error(res.msg);
            }
          });
        },
        //取消
        cancel() {
          this.$emit("cancel", false);
        },
      },
      watch: {
        dataId: {
          handler(val) {
            this.formData.dataId = this.dataId;
          },
        }
      },
    };
    </script>
    <style lang="scss" scoped>
.add{width: 100%;}
      .table {
        border-radius: 16px;
      }
      .col-input {
        margin-bottom: 24px;
        width: 100%;
        .title {
          color: #333333;
          font-weight: 600;
          font-size: 14px;
          line-height: 14px;
          margin-bottom: 16px;
          .must {
            color: #f43849;
          }
        }
        //输入框样式
        :deep(.el-input ){
          // line-height: 30px;
          .el-input__inner {
            height: 30px;
          }
          //清空图标样式
          .el-input__icon {
            line-height: 30px;
          }
        }
        //选择框样式
        :deep(.el-select) {
          width: 100%;
          .el-input__inner {
            height: 30px;
            line-height: 30px;
            // width: 266.67px;
          }
          .el-input__suffix {
            .el-input__suffix-inner {
              .el-select__caret {
                line-height: 30px;
              }
            }
          }
        }
        //日期选择样式
        :deep(.el-date-editor) {
          width: 100%;
        }
        :deep( .el-input-number.is-controls-right .el-input-number__decrease,
        .el-input-number.is-controls-right .el-input-number__increase) {
          line-height: 15px;
        }
      }
      :deep(.el-input-number ){
        width: 100%;
        line-height: 30px;
      }
      :deep(.el-input-number.is-controls-right .el-input-number__increase) {
        line-height: 15px;
      }
      :deep( .el-input-number.is-controls-right .el-input-number__decrease ){
        line-height: 15px;
      }
      :deep( .el-radio-group) {
        height: 30px;
        display: flex;
        align-items: center;
      }

    </style>
