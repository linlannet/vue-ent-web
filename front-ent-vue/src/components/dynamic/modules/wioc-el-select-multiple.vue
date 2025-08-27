<template>
  <section class="wioc-el-select-multiple">
    <el-select v-model="selectValue" :disabled="disabled" :placeholder="placeholder" :size="size" multiple
      style="width: 100%" @change="change">
      <el-option v-for="item in dropDownList" :key="item.value" :label="item.label" :value="item.value">
      </el-option>
    </el-select>
  </section>
</template>

<script>
import { isJson } from '../../../utils/verify'
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'
export default {
  name: "wioc-el-select-multiple",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请选择"
    },
    modelValue: {
      // default: ""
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
      selectValue: "",
      dropDownList: []
    };
  },
  created() {
    this.getDropDownList();
    if (this.modelValue) {
      // 判断formKey == "pubRange"
      if (
        this.componentParams.formInfo.formKey == "pubRange" &&
        this.componentParams.extends.elementName == "wioc-el-select-multiple"
      ) {
        if (this.componentParams.formInfo.value != null) {
          if (this.modelValue.toString().indexOf(",") != -1) {
            this.selectValue = this.modelValue.split(",");
          } else {
            this.selectValue = this.pubRangeDeal(Number(this.modelValue)).split(",");
          }
        }
      } else {
        this.selectValue = this.modelValue;
      }
    }
  },
  methods: {
    getDropDownList() {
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
            this.dropDownList = res.data.map((itemData) => {
              return {
                label: itemData.name,
                value: itemData.cddValue
              }
            })
          }
        });
      } else {
        if (this.componentParams.extends.optValue && isJson(this.componentParams.extends.optValue)) {
          //json格式
          this.dropDownList = JSON.parse(this.componentParams.extends.optValue) || [];
        } else if (this.componentParams.extends.optValue && Array.isArray(this.componentParams.extends.optValue)) {
          //数组格式
          this.dropDownList = this.componentParams.extends.optValue || [];
        } else {
          this.dropDownList = [];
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
        this.dropDownList = this.dropDownList.map(item => {
          const transformedItem = { ...item };
          for (const key in this.componentParams.setOptionsBind) {
            const originalKey = this.componentParams.setOptionsBind[key];
            // 将 value 转换为字符串类型
            if (originalKey == 'value') {
              transformedItem[key] = String(item[originalKey]);
            } else {
              transformedItem[key] = item[originalKey];
            }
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
          // 获取 dropDownList 中的匹配项
          const matchedItem = this.dropDownList.find(item => item.value == value);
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
                } else {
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
    },
    // pubRange处理
    pubRangeDeal(num) {
      let arr = [];
      if (num == null || num.length <= 0) {
        arr.push(1);
        return arr.join(",");
      }
      if (num % 2 != 0) {
        arr.push(1);
      }
      for (let i = 2; i <= num; i = i * 2) {
        let j = i & num;
        if (j > 0) {
          arr.push(i);
        }
      }
      return arr.join(",");
    }
  },
  watch: {
    selectValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.selectValue = val;
    }
  }
};
</script>
