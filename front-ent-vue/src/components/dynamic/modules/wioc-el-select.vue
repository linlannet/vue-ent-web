<template>
  <section class="wioc-el-select">
    <el-select v-model="selectValue" :disabled="disabled" :placeholder="placeholder" :size="size" style="width: 100%"
      @change="change">
      <el-option v-for="item in dropDownList" :key="item.value" :label="item.label" :value="item.value">
      </el-option>
    </el-select>
  </section>
</template>

<script>
import API from '@/modules/front-base/api/index';
import REQ from '@/api/req'
import { isJson } from '../../../utils/verify'
export default {
  name: "wioc-el-select",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请选择"
    },
    modelValue: {
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ""
    },
    isDynamicDropDownList: {
      type: Boolean,
      default: true
    },
    dropDownDataList: {
      type: Array,
      default: () => {
        return [];
      }
    },
    formInfo: {},//父组件所有传参
  },
  data() {
    return {
      selectValue: "",
      dropDownList: []
    };
  },

  created() {
    if (this.isDynamicDropDownList) {
      this.getDropDownList();
    } else {
      this.dropDownList = this.dropDownDataList;
    }
    this.selectValue = this.modelValue.toString();
  },
  methods: {
    getDropDownList() {
      let parentParams = {}
      if (this.componentParams.parentData && this.componentParams.linkPriorityParams) {
        for (const key in this.componentParams.linkPriorityParams) {
          const originalKey = this.componentParams.linkPriorityParams[key];
          parentParams[key] = this.formInfo[originalKey]
        }
      }
      //表单是不是下拉菜单，是否需要走接口
      if (this.componentParams.formInfo && this.componentParams.formInfo.indexValue == 1) {
        let params = {
          servCode: "20124",
          typeCode: this.componentParams.extends.codeColumn || this.componentParams.extends.optValue//optValue旧cms查询参数，codeColumn新动态配置页面字典参数
        };
        params = { ...params, ...parentParams }
        API.bcs.getMemberEntry(params).then((res) => {
          if (res.code == 0 && res.data) {
            this.dropDownList = res.data.map((itemData) => {
              return {
                label: itemData.name,
                value: itemData.cddValue
              };
            });
          }
        });
      } else if (
        this.componentParams.formInfo &&
        this.componentParams.formInfo.indexValue == 2
      ) {
        let params = {
          page: 1,
          limit: 100,
          orderBy: 0,
          dataRange: 2
        }
        let url = '/api/app/entry/third/thirdorganmodule/page/1'
        API.request({
          url: url,
          method: 'get',
          params: params
        }).then((res) => {
          if (res.code == 0 && res.data) {
            this.dropDownList = res.data.list.map((itemData) => {
              return {
                label: itemData.name,
                value: itemData.id
              };
            });
          }
        });
      } else {
        //有默认值情况下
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
          params = { ...params, ...parentParams }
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
    change(value) {
      const result = {}; // 创建一个结果对象
      if (this.componentParams && this.componentParams.formExtraBind) {
        const { formExtraBind } = this.componentParams;
        // 获取 dropDownList 中的匹配项
        const matchedItem = this.dropDownList.find(item => item.value == value);
        if (matchedItem) {
          // 遍历 formExtraBind 的每一个字段
          for (const key in formExtraBind) {
            if (formExtraBind.hasOwnProperty(key)) {
              const mappedKey = formExtraBind[key]; // 获取 mapped 字段
              if (matchedItem[mappedKey] != undefined) {
                result[mappedKey] = matchedItem[mappedKey]; // 从 matchedItem 中获取值并赋予结果对象
              } else {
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
  computed: {
    //用于获取关联父选项的值
    dynamicValue() {
      if (this.componentParams.parentData) {
        return this.formInfo[this.componentParams.parentData.formInfo.formKey];
      } else {
        return ''
      }
    },
  },
  watch: {
    selectValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      if (val == 'null') {
        this.selectValue = '';
      } else {
        this.selectValue = val.toString()
      }
    },
    dropDownDataList(val) {
      if (this.isDynamicDropDownList) {
        this.getDropDownList();
      } else {
        this.dropDownList = val;
      }
    },
    dynamicValue(newValue, oldValue) {
      //当上级选项发生变化
      this.selectValue = ''
      this.getDropDownList()
    },
  }
};
</script>