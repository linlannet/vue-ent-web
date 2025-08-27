<template>
  <div>
    <el-autocomplete style="width:100%" v-model="inputText" :fetch-suggestions="querySearchAsync" placeholder="请输入内容"
      @select="handleSelect"></el-autocomplete>
  </div>
</template>

<script>
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'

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
    queryUrl: {
      type: String,
      default: ""
    },
    queryParams: {
      type: Object,
    }
  },
  data () {
    return {
      inputText: "",
    }
  },
  created () {
    if (this.modelValue) {
      this.inputText = this.modelValue;
    }
  },
  watch: {
    inputText (val, oldval) {
      if (val != oldval) {
        this.$emit("update:modelValue", val);
      }
    },
    modelValue (val) {
      this.inputText = val;
    }
  },
  methods: {
    querySearchAsync (queryString, cb) {
      let params = {
        ...this.componentParams.formInfo.queryParams,
        ...{ q: queryString }
      }
      REQ.getUrlEntry(params, this.componentParams.formInfo.queryUrl).then((res) => {
        if (res.code == 0) {
          let list = res.data.list.map(item => {
            return {
              id: item.id,
              value: item.name,
            }
          })
          cb(list)
        }
      })
    },
    handleSelect (item) {
      this.componentParams.formInfo.id = item.id
    }
  }
}
</script>
