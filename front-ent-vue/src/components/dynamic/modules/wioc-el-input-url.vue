<template>
  <section class="wioc-el-input-url">
    <el-input
      :placeholder="placeholder"
      :disabled="disabled"
      :size="size"
      v-model="outLink"
      class="input-with-select"
      @blur="commitData()"
    >
      <el-select
        style="width: 90px"
        v-model="selectValue"
        slot="prepend"
        @change="commitData()"
      >
        <el-option
          :label="item.label"
          :value="item"
          v-for="(item, index) of selectList"
          :key="index"
          >{{ item.label }}</el-option
        >
      </el-select>
    </el-input>
  </section>
</template>

<script>
export default {
  name: "wioc-el-input-url",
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
    }
  },
  data() {
    return {
      selectList: [
        {
          label: "Http://",
          value: "1"
        },
        {
          label: "Https://",
          value: "2"
        }
      ],
      outLink: "",
      selectValue: "Http://"
    };
  },
  created() {
    if (this.modelValue) {
      var arr = [];
      if (this.modelValue != null && this.modelValue != "") {
        arr = this.modelValue.split("://");
        if (arr[0] == "Http") {
          this.selectValue = "Http://";
          this.outLink = arr[1];
        } else {
          this.selectValue = "Https://";
          this.outLink = arr[1];
        }
      }
    }
  },
  methods: {
    commitData() {
      var arr = [];

      if (this.selectValue == "Http://") {
        if (this.outLink != null && this.outLink != "") {
          this.outLink = "Http://" + this.outLink;
          //返回数据
          this.$emit("update:modelValue", this.outLink);
          arr = this.outLink.split("://");

          this.outLink = arr[1];
        }
      } else {
        if (this.outLink != null && this.outLink != "") {
          this.outLink = "Https://" + this.outLink;
          //返回数据
          this.$emit("update:modelValue", this.outLink);
          arr = this.outLink.split("://");

          this.outLink = arr[1];
        }
      }
    }
  },
  watch: {
    modelValue(val) {
      //数据回显
      var arr = [];
      if (val != null && val != "") {
        arr = val.split("://");
        if (arr[0] == "Http") {
          this.selectValue = "Http://";
          this.outLink = arr[1];
        } else {
          this.selectValue = "Https://";
          this.outLink = arr[1];
        }
      }
    }
  }
};
</script>
