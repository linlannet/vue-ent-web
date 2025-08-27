<template>
  <section class="wioc-api-select">
    <el-select
      v-model="selectValue"
      filterable
      :disabled="disabled"
      :placeholder="placeholder"
      :size="size"
      style="width: 100%"
    >
      <el-option
        v-for="item in dropDownList"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      >
      </el-option>
    </el-select>
  </section>
</template>

<script>
import API from '@/modules/front-base/api/index'
export default {
  name: "wioc-api-select",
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
    }
  },
  data() {
    return {
      selectValue: "",
      dropDownList: []
    }
  },
  created() {
    this.getDropDownList();
    if (this.modelValue) {
      this.selectValue = this.modelValue + '';
    }
  },
  methods: {
    getDropDownList() {
      //表单是不是下拉菜单，是否需要走接口
      let params = {
        servCode: "23627",
        subType: this.componentParams.extends.defValue,
        orderBy: "1",
        page: 1,
        limit: 100,
        key: ""
      };
      API.cms.getMemberEntry(params).then((res) => {
        if (res.code == 0 && res.data) {
          this.dropDownList = res.data.list.map((itemData) => {
            return {
              label: itemData.cmsValue,
              value: itemData.cmsKey
            };
          });
        }
      });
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