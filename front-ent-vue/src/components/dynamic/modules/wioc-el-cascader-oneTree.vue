<template>
  <section class="wioc-el-cascader">
    <el-cascader :size="size" :options="options" ref="myCascader" v-model="cascaderValue" :props="cascaderProps"
      :placeholder="placeholder" @change="handleChange" style="width: 100%"></el-cascader>
  </section>
</template>
<script>
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'

export default {
  name: "wioc-el-cascader-oneTree",
  props: {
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
    siteIdValue: {},
    entIdValue: {}
  },
  data () {
    return {
      cascaderValue: [],
      cascaderProps: {
        checkStrictly: true, //每一级都可以选择，小圆圈
      },
      options: [],
    }
  },
  created () {
    if (this.modelValue) {
      this.cascaderValue = [Number(this.modelValue)]
    }
    this.getCheckedNodes()
  },
  methods: {
    async getCheckedNodes () {
      let params = {
        parentId: '',
        siteId: '',
        wlType: '',
        entId: '',
      };
      let url = '/api/app/entry/scene/channel/getSimpleTree'
      const res = await REQ.getUrlEntry(params, url)
      if (res.code == 0 && res.data) {
        this.options = res.data.map((item) => {
          return {
            label: item.name,
            value: item.channelId
          }
        })
      }
    },

    // 级联选择相关事件
    handleChange (value) {
      let changeData = this.$refs.myCascader.getCheckedNodes()[0].data;
      this.$emit("update:modelValue", changeData.value);
      this.$refs.myCascader.dropDownVisible = false;
    }
  },
  watch: {
    modelValue (val) {
      if (val == '') {
        this.cascaderValue = []
      } else {
        this.cascaderValue = [val]
      }
    }
  }
}
</script>