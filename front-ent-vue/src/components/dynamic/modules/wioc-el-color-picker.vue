<template>
  <section class="wioc-el-color-picker">
    <el-color-picker
      v-model="colorValue"
      :disabled="disabled"
      :size="size"
    ></el-color-picker>
  </section>
</template>

<script>
export default {
  name: "wioc-el-color-picker",
  props: {
    componentParams: {},
    modelValue: {
      type: String,
      default: ""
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
      colorValue: null
    };
  },
  
  created() {
    if (this.modelValue) {
      this.colorValue = this.modelValue;
    }
  },
  
  methods: {},
  watch: {
    colorValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.colorValue = val;
    }
  }
};
</script>
