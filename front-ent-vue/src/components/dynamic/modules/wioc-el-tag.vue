<template>
  <section class="wioc-el-tag">
    <el-tag
      :key="tag"
      :disabled="disabled"
      :size="size"
      v-for="tag in dynamicTags"
      closable
      :disable-transitions="false"
      @close="handleClose(tag)"
    >
      {{ tag }}
    </el-tag>
    <el-input
      class="input-new-tag"
      v-if="inputVisible"
      v-model="inputValue"
      ref="saveTagInput"
      
      :maxlength="30"
      @keyup.enter.native="handleInputConfirm"
      @blur="handleInputConfirm"
    >
    </el-input>
    <el-button v-else class="button-new-tag"  @click="showInput"
      >+ 输入标签</el-button
    >
  </section>
</template>

<script>
export default {
  name: "wioc-el-tag",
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
      default: 50
    }
  },
  data() {
    return {
      dynamicTags: [],
      inputVisible: false,
      inputValue: ""
    };
  },
  created() {
    if (this.modelValue) {
      this.dynamicTags = this.modelValue.split(",");
    }
  },
  methods: {
    handleClose(tag) {
      this.dynamicTags.splice(this.dynamicTags.indexOf(tag), 1);
      this.$emit("update:modelValue", this.dynamicTags.join(","));
    },

    showInput() {
      this.inputVisible = true;
      this.$nextTick((_) => {
        this.$refs.saveTagInput.$refs.input.focus();
      });
    },

    handleInputConfirm() {
      let inputValue = this.inputValue;
      if (inputValue) {
        this.dynamicTags.push(inputValue);
        let tagValue = ''
        let tagList = []
        tagValue = this.dynamicTags.join(",")
        tagList = tagValue.split(",")
        tagList = tagList.filter((value, index, self) => {
          return self.indexOf(value) === index;
        });
        this.dynamicTags = tagList
        tagValue = tagList.join(",")
        this.$emit("update:modelValue", tagValue);
      }
      this.inputVisible = false;
      this.inputValue = "";
    }
  },
  watch: {
    modelValue(val) {
      if(val){
        this.dynamicTags = this.modelValue.split(",");
      }
    },
  }
};
</script>
<style lang="less" scoped>
.el-tag + .el-tag {
  margin-left: 10px;
}
.button-new-tag {
  margin-left: 10px;
  height: 32px;
  line-height: 30px;
  padding-top: 0;
  padding-bottom: 0;
}
.input-new-tag {
  width: 90px;
  margin-left: 10px;
  vertical-align: bottom;
}
</style>
