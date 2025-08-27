<template>
  <section class="wioc-el-checkbox-group">
    <el-checkbox-group v-model="checkListValue" :disabled="disabled" :size="size" @change=change>
      <el-checkbox :label="item.label" :value="item.value" v-for="(item, index) of checkboxList"
        :key="index"></el-checkbox>
    </el-checkbox-group>
  </section>
</template>

<script>
import { isJson } from '../../../utils/verify'
import REQ from '@/api/req'
export default {
  name: "wioc-el-checkbox-group",
  props: {
    componentParams: {},
    modelValue: {
      // type: Array,
      // default: () => {
      //   return [];
      // }
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      checkListValue: [],
      checkboxList: []
    };
  },

  created() {
    if (this.modelValue) {
      this.checkListValue = this.modelValue;
    } else {
      this.checkListValue = [];
    }
    this.getCheckboxList();
  },

  methods: {
    getCheckboxList() {
      //表单是不是下拉菜单，是否需要走接口
      if (
        this.componentParams.formInfo &&
        this.componentParams.formInfo.indexValue == 1
      ) {
        let params = {
          servCode: "20124",
          typeCode: this.componentParams.extends.codeColumn || this.componentParams.extends.optValue//optValue旧cms查询参数，codeColumn新动态配置页面字典参数
        };
        API.bcs.getMemberEntry(params).then((res) => {
          if (res.code == 0 && res.data) {
            this.checkboxList = res.data.map((itemData) => {
              return {
                label: itemData.name,
                value: itemData.cddValue
              };
            });
          }
        });
      } else {
        if (this.componentParams.extends.optValue && isJson(this.componentParams.extends.optValue)) {
          //json格式
          this.checkboxList = JSON.parse(this.componentParams.extends.optValue) || [];
        } else if (this.componentParams.extends.optValue && Array.isArray(this.componentParams.extends.optValue)) {
          //数组格式
          this.checkboxList = this.componentParams.extends.optValue || [];
        } else {
          this.checkboxList = [];
        }
        this.getLabelValue()
        //获取接口情况下
        if (this.componentParams.getOptionsApi) {
          let params = {
            ...this.componentParams.getOptionsParams,
          }
          let url = this.componentParams.getOptionsApi
          REQ.getUrlEntry(params, url).then(res => {
            if (res.code == 0) {
              this.dropDownList = res.data.list || res.data || []
            } else {
              this.dropDownList = []
            }
            this.getLabelValue()
          })
        }
      }
    },
    //字段对应关系转换
    getLabelValue() {
      if (this.componentParams.setOptionsBind) {
        // 根据映射配置生成新的数组
        this.checkboxList = this.checkboxList.map(item => {
          const transformedItem = { ...item };
          for (const key in this.componentParams.setOptionsBind) {
            const originalKey = this.componentParams.setOptionsBind[key];
            transformedItem[key] = item[originalKey];
          }
          return transformedItem;
        })
      }
    },
    change(selectedValues) {
      const result = {}; // 创建一个结果对象

      if (this.componentParams && this.componentParams.formExtraBind) {
        const { formExtraBind } = this.componentParams;

        // 遍历所有选中的值
        selectedValues.forEach(value => {
          // 获取 checkboxList 中的匹配项
          const matchedItem = this.checkboxList.find(item => item.value == value);
          if (matchedItem) {
            // 遍历 formExtraBind 的每一个字段
            for (const key in formExtraBind) {
              if (formExtraBind.hasOwnProperty(key)) {
                const mappedKey = formExtraBind[key]; // 获取 mapped 字段
                if (matchedItem[mappedKey] != undefined) {
                  if (!result[mappedKey]) {
                    result[mappedKey] = []; // 初始化数组
                  }
                  result[mappedKey].push(matchedItem[mappedKey]); // 将值推入数组
                }else{
                  result[mappedKey] = []
                }
              }
            }
          } else {
            result[mappedKey] = []
          }
        });
        if (selectedValues && selectedValues.length == 0) {
          // 初始化 result 对象，所有字段均为空数组
          for (const key in formExtraBind) {
            if (formExtraBind.hasOwnProperty(key)) {
              const mappedKey = formExtraBind[key];
              result[mappedKey] = []; // 初始化为空数组
            }
          }
        }
      }
      this.$emit('selectChange', result); // 将结果对象emit到父组件
    }
  },
  watch: {
    checkListValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      if (val) {
        this.checkListValue = val;
      } else {
        this.checkListValue = [];
      }
    }
  }
};
</script>
