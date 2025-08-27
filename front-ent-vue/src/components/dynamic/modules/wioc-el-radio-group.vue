<template>
  <section class="wioc-el-radio-group">
    <el-radio-group v-model="radioValue" :size="size" :disabled="disabled" @change=change>
      <el-radio :value="item.value" v-for="(item, index) of radioList" :key="index">{{ item.label }}</el-radio>
    </el-radio-group>
  </section>
</template>

<script>
import API from '@/modules/front-base/api/index';
import REQ from '@/api/req'
import { isJson } from '../../../utils/verify'
export default {
  name: "wioc-el-radio-group",
  props: {
    componentParams: {},
    modelValue: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ""
    },
    isDynamicRadioList: {
      type: Boolean,
      default: true
    },
    radioDataList: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  data() {
    return {
      radioValue: "",
      radioList: []
    };
  },

  created() {
    if (typeof (this.modelValue) == Boolean) {
      if (this.modelValue) {
        this.radioValue = '1';
      } else {
        this.radioValue = '0';
      }
    } else {
      this.radioValue = this.modelValue.toString()
    }
    if (this.isDynamicRadioList) {
      this.getRadioList();
    } else {
      this.radioList = this.radioDataList;
    }
  },

  methods: {
    getRadioList() {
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
            this.radioList = res.data.map((itemData) => {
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
          this.radioList = JSON.parse(this.componentParams.extends.optValue) || [];
        } else if (this.componentParams.extends.optValue && Array.isArray(this.componentParams.extends.optValue)) {
          //数组格式
          this.radioList = this.componentParams.extends.optValue || [];
        } else {
          this.radioList = [];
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
              this.radioList = res.data.list || res.data || []
            } else {
              this.radioList = []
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
        this.radioList = this.radioList.map(item => {
          const transformedItem = {...item};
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
    change(value) {
      const result = {}; // 创建一个结果对象
      if (this.componentParams && this.componentParams.formExtraBind) {
        const { formExtraBind } = this.componentParams;
        // 获取 radioList 中的匹配项
        const matchedItem = this.radioList.find(item => item.value == value);
        if (matchedItem) {
          // 遍历 formExtraBind 的每一个字段
          for (const key in formExtraBind) {
            if (formExtraBind.hasOwnProperty(key)) {
              const mappedKey = formExtraBind[key]; // 获取 mapped 字段
              if (matchedItem[mappedKey] != undefined) {
                result[mappedKey] = matchedItem[mappedKey]; // 从 matchedItem 中获取值并赋予结果对象
              }else{
                result[mappedKey] = ''
              }
            }
          }
        } else {
          for (const key in formExtraBind) {
            if (formExtraBind.hasOwnProperty(key)) {
              const mappedKey = formExtraBind[key]; // 获取 mapped 字段
              result[mappedKey] = ''
            }
          }
        }
      }
      this.$emit('selectChange', result); // 将结果对象emit到父组件
    }
  },
  watch: {
    radioValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.radioValue = val.toString();
    }
  }
};
</script>
