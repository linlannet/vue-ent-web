<template>
     <section class="add" v-loading="loading">
          <editTop :title="editTitle" :btn-name="['取消', '提交']" @reset="cancel" @submit="submit" :useCancel="true"
      @cancel="cancel"></editTop>
        <div class="table">
          <el-row :gutter="24">
            <el-col :span="12">
              <field-item-title fieldName="名称" IsRequired="true">
                <el-input placeholder="请输入"   maxlength="30" clearable v-model="formData.name"></el-input>
              </field-item-title>
            </el-col>
            <el-col :span="12">
              <field-item-title fieldName="角色类型" IsRequired="true">
                <el-select v-model="formData.type" placeholder="请选择">
                  <el-option
                    v-for="(item, index) in typeOption"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </field-item-title>
            </el-col>
            <el-col :span="12">
              <field-item-title fieldName="角色编码" IsRequired="true">
                <el-input placeholder="请输入" maxlength="30" clearable v-model="formData.code"></el-input>
              </field-item-title>
            </el-col>
            <el-col :span="12">
              <field-item-title fieldName="排序" IsRequired="true">
                <el-input-number v-model="formData.priority" controls-position="right" :min="-999999"></el-input-number>
              </field-item-title>
            </el-col>
            <!-- <el-col :span="12">
              <field-item-title fieldName="标记" IsRequired="true">
                <el-select v-model="formData.delFlag" placeholder="请选择">
                  <el-option
                    v-for="(item, index) in delFlagOption"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </field-item-title>
            </el-col> -->
            <el-col :span="24">
              <field-item-title fieldName="备注">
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
    import fieldItemTitle from '../../../components/migration/form/field-item-title.vue'
    import editTop from '../../../components/block/editTop.vue'
    export default {
      name: "roletypeAdd",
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
            priority:50
          },
          loading: false,
          showAdd: "",
          typeOption:[{
              label:'全局角色',
              value:'0'
            },
            {
              label:'系统管理角色',
              value:'1'
            },
            {
              label:'应用会员角色',
              value:'2'
            }],
          delFlagOption:[{
              label:'正常',
              value:0
            },
            {
              label:'已删除',
              value:1
            },
            {
              label:'应用内受限',
              value:2
            },
            {
              label:'回收站',
              value:3
            }],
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
            this.getFormData();
          } else {
            this.showAdd = "10";
            this.formData.parentName = this.parentName
            this.editTitle = "新增";
          }
        },
        //获取回显
        getFormData() {
          this.loading = true;
          REQ.getUrlEntry({},'/api/system/roletype/' + this.dataId).then(res=>{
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
            if (!this.formData.name) {
                this.$message({message: '名称不能为空', type: 'warning'});
                return false
            }
            if (!this.formData.type) {
                this.$message({message: '角色类型不能为空', type: 'warning'});
                return false
            }
            if (!this.formData.code) {
                this.$message({message: '角色编码不能为空', type: 'warning'});
                return false
            }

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
          REQ.postUrlOp(newJson,'/api/system/roletype/' + (this.editType == "modify"?'update':'save')).then(res=>{
              if (res.code == 0) {
                  this.loading = false;
                  this.$message({message: '提交成功', type: 'success'});
                  this.$emit("editSuccess", false);
              } else {
                  this.loading = false;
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

        .el-row{
          margin-left:0 !important;
          margin-right: 0 !important;
        }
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
        :deep(.el-input) {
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
        .el-input-number.is-controls-right .el-input-number__increase ){
          line-height: 15px;
        }
      }
      :deep(.el-input-number) {
        width: 100%;
        line-height: 30px;
      }
      :deep(.el-input-number.is-controls-right .el-input-number__increase ){
        line-height: 15px;
      }
      :deep(.el-input-number.is-controls-right .el-input-number__decrease) {
        line-height: 15px;
      }
      :deep(.el-radio-group ){
        height: 30px;
        display: flex;
        align-items: center;
      }

    </style>
