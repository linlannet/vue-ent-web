<template>
  <section class="wioc-el-switch">
    <el-switch
      :disabled="disabled"
      v-model="switchValue"
      :active-value="true"
      :inactive-value="false"
      active-color="#13ce66"
      class="cms-switch"
    >
    </el-switch>
  </section>
</template>

<script>
export default {
  name: "wioc-el-switch",
  props: {
    componentParams: {},
    modelValue: {
      default: ""
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      switchValue: true
    };
  },
  
  created() {
    if (this.modelValue) {
      this.switchValue = true;
    } else {
      this.switchValue = false;
    }
  },
  
  methods: {},
  watch: {
    switchValue(val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue(val) {
      this.switchValue = val;
    }
  }
};
</script>
