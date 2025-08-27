<template>
  <section class="wioc-el-input-textarea">
    <el-input
      type="textarea"
      v-model="inputTextarea"
      :disabled="disabled"
      :size="size"
      :autosize="autosize"
      :placeholder="placeholder"
      :maxlength="maxlength"
      show-word-limit
    ></el-input>
  </section>
</template>

<script>
export default {
  name: "wioc-el-input-textarea",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请输入"
    },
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
    },
    autosize: {
      type: Object,
      default: () => {
        return { minRows: 2, maxRows: 6 };
      }
    },
    maxlength:{
      type:Number,
      default:200,
    }
  },
  data() {
    return {
      inputTextarea: ""
    };
  },
  created() {
    if (this.modelValue) {
      this.inputTextarea = this.modelValue;
    }
  },
  watch: {
    inputTextarea(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.inputTextarea = val;
    }
  }
};
</script>
