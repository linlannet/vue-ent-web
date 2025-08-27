<template>
  <section class="wioc-el-time-picker">
    <el-date-picker
      :size="size"
      v-model="dateValue"
      type="datetime"
      :disabled="disabled"
      :placeholder="placeholder"
      style="width: 100%"
      :clearable="false"
      value-format="YYYY-MM-DD HH:mm:ss"
    >
    </el-date-picker>
  </section>
</template>

<script>
import utils from '@/modules/front-base/utils'//yyyy-MM-dd HH:mm:ss
export default {
  name: "wioc-el-time-picker",
  props: {
    placeholder: {
      type: String,
      default: "请选择时间"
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
    }
  },
  created() {
    if (this.modelValue) {
      this.dateValue = this.modelValue
    } else {
      this.dateValue = new Date()
    }
  },
  watch: {
    dateValue(val, oldval) {
    if (val != oldval) {
        if(val===null)val=utils.date.formatDate(new Date(val),'yyyy-MM-dd HH:mm:ss');
        this.$emit("update:modelValue", val||"")
      }
    },
    modelValue(val) {
      this.dateValue = utils.date.formatDate(new Date(val),'yyyy-MM-dd HH:mm:ss');
    }
  }
}
</script>
