<template>
  <section class="wioc-el-date-picker">
    <el-date-picker
      :size="size"
      v-model="dateValue"
      type="date"
      :disabled="disabled"
      :placeholder="placeholder"
      style="width: 100%"
      value-format="YYYY-MM-DD HH:mm:ss"
      format="YYYY-MM-DD HH:mm:ss"
    >
    </el-date-picker>
  </section>
</template>

<script>
import utils from '@/modules/front-base/utils'//yyyy-MM-dd HH:mm:ss
export default {
  name: "wioc-el-date-picker",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请选择日期"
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
      dateValue: new Date()
    };
  },
  
  created() {
    if (this.modelValue) {
      this.dateValue = this.modelValue;
    } else {
      this.dateValue = utils.date.formatDate(new Date(),'yyyy-MM-dd HH:mm:ss');
    }
  },
  
  methods: {},
  watch: {
    dateValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.dateValue = val;
    }
  }
};
</script>
