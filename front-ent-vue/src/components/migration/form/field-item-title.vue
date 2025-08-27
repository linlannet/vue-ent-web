<template>
  <section class="item" :class="type">
    <div class="col-input">
            <div class="title">
              <span v-if="IsRequired=='true'?true:false" class="isNoNum">*</span>
              {{ fieldName }}
            </div>
            <slot name="titleRight"></slot>
          </div>
    <div class="item-content"><slot></slot></div>
  </section>
</template>
<script>
export default {
  name: "field-item-title",
  // props: ["fieldName", "type","toastType","toastText"],
  props:{
    IsRequired:{
            type:String,
            default:'false'
        },
        fieldName:{
            type:String,
            default:''
        },
        type:{
            type:String,
            default:''
        }
    },
  methods:{

  }
};
</script>
<style lang="less" scoped>
.item {
  margin-bottom: 24px;
  .col-input {
    width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
    .title {
      color: #333333;
      font-weight: 600;
      font-size: 14px;
      line-height: 14px;
      margin-bottom: 16px;
      min-height: 14px;
      .must {
        color: #f43849;
      }
    }

  }
  .item-content{
    //输入框样式
    :deep(.el-input) {
      // line-height: 30px;
      .el-input__inner {
        // height: 30px;
      }
      //清空图标样式
      .el-input__icon {
        // line-height: 30px;
      }
    }
    //选择框样式
    :deep(.el-select) {
      width: 100%;
      .el-input__inner {
        // height: 30px;
        // line-height: 30px;
        // width: 266.67px;
      }
      .el-input__suffix {
        .el-input__suffix-inner {
          .el-select__caret {
            // line-height: 30px;
          }
        }
      }
    }
    //日期选择样式
    :deep(.el-date-editor) {
      width: 100%;
    }
    :deep(.el-input-number) {
      width: 100%;
      // line-height: 30px;
    }
    :deep(.el-input-number.is-controls-right .el-input-number__increase){
      line-height: 15px;
    }
    :deep( .el-input-number.is-controls-right .el-input-number__decrease){
      line-height: 15px;
    }
    //图片样式
    .imgPath {
      display: flex;
      align-items: center;
      img {
        width: 80px;
        height: 80px;
        border-radius: 4px;
      }
      //上传后样式
      .imgUpload {
        .switch {
          width: 15px;
          height: 15px;
          position: relative;
          top: -25px;
          left: -10px;
        }
      }
      //上传前样式
      .imgUpload2 {
        :deep(.el-upload) {
          .el-icon-plus {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 80px;
            height: 80px;
            border: 1px dashed #e6e6e6;
            border-radius: 4px;
            background: #f9f9f9;
          }
        }
      }
    }
    :deep( .el-radio-group) {
      // height: 30px;
      display: flex;
      align-items: center;
    }
    :deep( .el-checkbox-group ){
      // height: 30px;
      display: flex;
      align-items: center;
    }
    :deep( .el-cascader){
      width: 100% !important;
      // height: 30px;
      display: flex;
      align-items: center;
    }



  }
}
  .isNoNum{
        display: inline-block;
    padding:0;
            color: #E6554F;
          }
</style>
