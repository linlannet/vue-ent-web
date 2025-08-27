<template>
  <el-dialog class="wioc-dialog" v-model="dialogVisible" :title="props.title" width="579px" lock-scroll align-center @close="dialogVisible = false">
    <div class="dialog-body">
      <div class="db-box">
        <!-- <el-input prefix-icon="Search" v-model="searchKey" placeholder="请输入" clearable /> -->
        <el-scrollbar style="width: 100%;" tag="div" height="480px">
          <wiocTree :treeParams="props.treeParams" lazy :search-able="true" :useAPI="false" showCheckbox
            @select-change="selectChange" :selectMore="props.selectMore"></wiocTree>
        </el-scrollbar>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button color="#046BCA" type="primary" @click="submit">
          确定
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import wiocTree from '../tree/tree.vue'
import { computed, reactive, ref } from 'vue';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: "选择单位"
  },
  treeParams: {
    type: Object,
    default: () => {
      return {
        servCode: 24280, type: "ORGAN", wlType: "WBJJG"
      }
    }
  },
  selectMore: {
    type: Boolean,
    default: false
  },//是否多选
})
const emit = defineEmits(["update:dialogVisible", "choose"])
const dialogVisible = computed({
  get: () => props.dialogVisible,
  set: val => {
    emit("update:dialogVisible", val)
  }
})
let searchKey = ref('')
let chooseData = reactive({})
const selectChange = (val: any) => {
  if (props.selectMore) {
    chooseData = val
  } else {
    chooseData = val[0]
  }
}
const submit = () => {
  emit("choose", chooseData)
}

</script>

<style lang="scss" scoped>
.dialog-body {
  // margin: -25px 0;
}

.wioc-dialog {
  :deep(.el-dialog__body) {
    // padding: 0 !important;
    // margin: 0;
  }
}
</style>
