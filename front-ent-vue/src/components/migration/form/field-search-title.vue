<template>
  <section class="item" :class="type">
    <div class="grid-content">
            <div class="title">
              <span v-if="IsRequired=='true'?true:false" class="isNoNum">*</span>
              {{ fieldName }}
            </div>
            <div class="operate"><slot></slot></div>
          </div>
   
  </section>
</template>
<script>
export default {
  name: "field-search-title",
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
<style lang="scss" scoped>
.item {
  margin-bottom: 24px;
  //搜索框样式
  .grid-content {
    display: flex;
    align-items: center;
    .title1{
        display: inline-block;
        font-style: normal;
        min-width: 50px;
        font-weight: 400;
        font-size: 14px;
    }
    .title{
      display: flex;
    min-width: 70px;
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 30px;
    height: 30px;
    justify-content: flex-end;
    }
    .must {
        color: #f43849;
      }
    .operate{
      width: 100%;
      :deep(.el-input__inner){
        height: 30px;
        line-height: 30px;
      }
      :deep(.el-date-editor .el-range__icon){
        line-height: 22px;
      }
      :deep( .el-date-editor .el-range-separator){
        line-height: 22px;
      }
    }
    span {
      flex-shrink: 0;
      font-size: 14px;
      font-family: PingFang, PingFang-SC;
      color: #333333;
      line-height: 14px;
    }
    .span1 {
      min-width: 70px;
      text-align: right;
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
    :deep(.el-select ){
      width: 100%;
      .el-input__inner {
        height: 30px;
        line-height: 30px;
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
    
  }
  .operate{
    //输入框样式
    :deep(.el-input) {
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
    :deep(.el-select ){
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
    :deep(.el-input-number) {
      width: 100%;
      line-height: 30px;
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
        :deep(.el-upload ){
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
    :deep( .el-radio-group ){
      height: 30px;
      display: flex;
      align-items: center;
    }
    :deep(.el-checkbox-group) {
      height: 30px;
      display: flex;
      align-items: center;
    }
    


  }
}
.item1 {
  //搜索框样式
  .grid-content {
    .title{
    min-width: 90px;
    }
  }
}
.item2 {
  //搜索框样式
  .grid-content {
    .title{
    min-width: 100px;
    }
  }
}
  .isNoNum{
        display: inline-block;
    padding:0;
            color: #E6554F;
          }
</style>