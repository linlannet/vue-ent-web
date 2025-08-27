<template>
  <section class="wioc-el-input">
    <el-input
      type="text"
      v-model="inputText"
      :disabled="disabled"
      :size="size"
      :maxlength="maxlength"
      :placeholder="placeholder"
      style="width: 100%"
    ></el-input>
  </section>
</template>

<script>
export default {
  name: "wioc-el-input",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请输入"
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
    maxlength: {
      type: Number,
      default: 20
    },//最大长度为20的输入框
  },
  data() {
    return {
      inputText: ""
    };
  },
  created() {
    if (this.modelValue) {
      this.inputText = this.modelValue;
    }
  },
  methods: {},
  watch: {
    inputText(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.inputText = val;
    }
  }
};
</script>
