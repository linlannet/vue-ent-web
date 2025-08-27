<template>
  <section class="wioc-el-input-number">
    <el-input-number
      v-model="inputNum"
      :disabled="disabled"
      :size="size"
      :min="min"
      :max="max"
      controls-position="right"
      @change="handleChange"
      style="width: 100%"
    ></el-input-number>
  </section>
</template>

<script>
export default {
  name: "wioc-el-input-number",
  props: {
    componentParams: {},
    placeholder: {
      type: String,
      default: "请输入"
    },
    modelValue: {
      type:[Number,String],
      default: 0
    },
    disabled: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ""
    },
    min:{
      type:Number,
    },
    max:{
      type:Number,
    },
  },
  data() {
    return {
      inputNum: "0"
    };
  },
  
  created() {
    this.inputNum = this.modelValue || 0
    this.$emit("update:modelValue",this.inputNum);
  },
  
  methods: {
    handleChange(val) {
      this.inputNum = val || 0;
    }
  },
  watch: {
    inputNum(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.inputNum = val || 0;
    }
  }
};
</script>
