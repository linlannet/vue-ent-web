<template>
  <section>
    <el-form ref="dynamicForm" :model="form" label-width="140px" label-position="top">
      <el-form-item
        v-show="item.formInfo.isDisplay"
        v-for="(item, index) in componentParams"
        :key="index"
        :label="item.formInfo.formName"
        :prop="`${item.formInfo.formKey}`"
        :class="[item.formInfo.isSingle ? 'flex-100' : 'flex-48']"
        :rules="item.formInfo.rules">
        <component
          style="width: 100%;"
          v-if="item.componentName"
          :componentParams="item"
          v-model:modelValue="form[item.formInfo.formKey]"
          :is="item.componentName"
          v-bind="item.privateParams"
          :disabled="item.formInfo.disabled">
        </component>
      </el-form-item>
    </el-form>
  </section>
</template>
<script>
//vue2换成vue3动态注册方法
import {defineAsyncComponent } from 'vue'
const files = import.meta.glob('./modules/*.vue');
const components = {};
// for (const path in files) {
//   const componentName = path.replace(/^\.\/modules\/(.*)\.vue$/, '$1');
//   const modulePath = path.replace(/^\./, '.'); // 将路径格式进行调整
//   components[componentName] = defineAsyncComponent(() => import(/* @vite-ignore */ modulePath));
// }
for (const [key, value] of Object.entries(files)) {
  const componentName = key.slice(key.lastIndexOf("/") + 1, key.lastIndexOf("."));
  components[componentName] = defineAsyncComponent(value)
}
import REQ from '@/api/req'
export default {
  props: ["componentParams", "formData"],
  name: "dynamic-index",
  components,
  data() {
    return {
      form: {

      }
    }
  },
  created() {
    this.form = this.deepClone(this.formData)
    this.setFormValue(this.form)
  },
  methods: {
    //使用递归的方式实现数组、对象的深拷贝
    deepClone(obj) {
      let objClone = Array.isArray(obj) ? [] : {};
      if (obj && typeof obj === "object") {
        for (let key in obj) {
          if (obj.hasOwnProperty(key)) {
            //判断ojb子元素是否为对象，如果是，递归复制
            if (obj[key] && typeof obj[key] === "object") {
              objClone[key] = this.deepClone(obj[key]);
            } else {
              //如果不是，简单复制
              objClone[key] = obj[key];
            }
          }
        }
      }
      return objClone;
    },
    //表单赋值(修改)
    setFormValue(formData) {
      let _this = this;
      // 递归查找表单
      let getComponentsBase = function (components) {
        components.forEach(async (item) => {
          // 表单赋值
          if (item.formInfo && item.formInfo.formKey) {
            // 值处理
            let fieldsItem = item.formInfo.formKey.split("_");
            if (fieldsItem.length == 2) {
              if (formData[fieldsItem[0]]) {
                formData[item.formInfo.formKey] = formData[fieldsItem[0]][fieldsItem[1]];
              } else {
                formData[item.formInfo.formKey] = "";
              }
            } else {
              // 判断是否是parentId
              if (item.formInfo.formKey == "parentId" || item.formInfo.formKey == "channelId") {
                formData[item.formInfo.formKey] = await _this.getTreeAll(formData[item.formInfo.formKey])
              } else {
                formData[item.formInfo.formKey] = formData[item.formInfo.formKey];
              }
            }
          }
        });
      };
      getComponentsBase(this.componentParams);
    },
    // 获取树形菜单的级联
    getTreeAll(id) {
      return new Promise((resolve, reject) => {
        let params = {
          servCode: "23645",
          id: id
        };
        let url = '/api/pub/entry/channel/tree/navigation'
        REQ.getUrlEntry(params,url).then((res) => {
          if (res.code == 0) {
            let arr = [];
            res.data.forEach((item) => {
              arr.push(Number(item.cmsKey));
            });
            resolve(arr);
          }
        });
      });
    },
  },
  watch: {
    'form': {
      handler(val) {
        this.$parent.$parent.formData = val
        this.$parent.$parent.$forceUpdate()
      },
      deep: true
    }
  }
}
</script>

<style lang="less" scoped>
.flex-48 {
  width: 48%;
  margin-right: 2%;

  .el-form-item__content {

    .el-input,
    .el-cascader,
    .el-select,
    .el-input-number,
    .el-date-editor {
      width: 100%;
    }
  }
}

.flex-100 {
  width: 98%;

  .el-form-item__content {
    width: calc(100% - 3.1rem);
  }

  .el-select {
    width: 100%;
  }

  .cms-width {
    width: 100%;
  }
}

:deep(.el-form) {
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
}

// :deep(.el-form-item) {
//   border-top: unset;
//   display: flex;
//   justify-content: flex-start;
//   flex-wrap: wrap;
//   align-content: flex-start;
//   margin-bottom: 14px;
// }

// :deep(.el-form-item__label) {
//   text-align: left;
//   width: 100% !important;
// }

// :deep(.el-form-item__content) {
//   width: 100%;
//   margin-left: 0 !important;
// }
</style>
