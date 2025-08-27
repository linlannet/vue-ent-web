<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <div class="div-tree">
    <el-input v-if="props.searchAble" style="margin-bottom: 12px;" maxlength="30" v-model="componentsData.filterText"
      placeholder="搜索" :suffix-icon="Search" />
    <el-scrollbar>
      <el-tree style="width: max-content" ref="treeRef" class="filter-tree" :node-key="nodeKey"
        :data="componentsData.treeData" :props="componentsData.defaultProps" :default-expand-all="false"
        :filter-node-method="filterNode" @node-click="handleNodeClick" :show-checkbox="props.showCheckbox"
        :check-strictly="true" :load="loadNode" :lazy="props.lazy" @check-change="handleCheckChange">
        <template #default="{ node, data }">
          <div class="sp" v-if="props.lazy">
            <img v-if="data.childNum && data.childNum > 0" style="width: 14px; height: 14px; margin-right: 5px"
              :src="node.expanded ? folder2 : folder" />
            <img v-else style="width: 14px; height: 14px; margin-right: 5px" src="./img/file.png" />
            <span class="sp">{{ node.label }}</span>
          </div>
          <div class="sp" v-else>
            <img v-if="data.children && data.children.length > 0" style="width: 14px; height: 14px; margin-right: 5px"
              :src="node.expanded ? folder2 : folder" />
            <img v-else style="width: 14px; height: 14px; margin-right: 5px" src="./img/file.png" />
            <span class="sp">{{ node.label }}</span>
          </div>
        </template>
      </el-tree>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import type Node from 'element-plus/es/components/tree/src/model/node'
import { Search } from '@element-plus/icons-vue'
import { reactive, ref, watch } from 'vue';
import { ElTree } from 'element-plus'
import folder from './img/folder.png'
import folder2 from './img/folder2.png'
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'


// expanded
interface Tree {
  [key: string]: any
}
const treeRef = ref<InstanceType<typeof ElTree>>()
const emits = defineEmits(['nodeClick', 'selectChange'])
const props = defineProps({
  searchAble: {//搜索框
    type: Boolean,
    default: false
  },
  showAllPath: {//点击某个节点时触发节点路径
    type: Boolean,
    default: true
  },
  lazy: {//懒加载
    type: Boolean,
    default: false
  },
  showCheckbox: {//可选
    type: Boolean,
    default: false
  },
  nodeKey: {//唯一标识
    type: String,
    default: "id"
  },
  selectMore: {//多选
    type: Boolean,
    default: false
  },
  treeParams: {
    type: Object,
  },
  parentId: {
    type: String,
    default: ""
  },
  useAPI: {
    type: Boolean,
    default: true,
  },//使用api还是自定义api
  modules: {
    type: String,
    default: 'sas',
  },//路径模块
  methods: {
    type: String,
    default: 'getMemberEntry',
  },//方法名
})
let componentsData = reactive<any>({
  filterText: "",
  treeData: [],
  defaultProps: {
    children: 'children',
    label: 'label',
    // isLeaf: 'leaf',
  },
  node_had: { childNodes: [] },
  resolve_had: '',
})
watch(() => componentsData.filterText, (val) => {
  treeRef.value!.filter(val)
})
//过滤函数
const filterNode = (value: string, data: Tree) => {
  if (!value) return true
  return data.label.includes(value)
}

//节点点击触发
const handleNodeClick = function (data: any, node: any) {
  if (props.showAllPath) {
    emits('nodeClick', data, getNodePath(node))
  } else {
    emits('nodeClick', data,)
  }
}
//点击节点的树路径
const getNodePath = function (node: any) {
  let arr: Array<Tree> = []
  if (node.key && node.label) arr.unshift({ id: node.key, label: node.label })
  if (node.parent) arr.unshift(...getNodePath(node.parent))
  return arr
}
//选择变化时触发
const handleCheckChange = (
  data: Tree,
  checked: boolean,
) => {
  if (checked) {
    if (!props.selectMore) {//单选
      treeRef.value!.setCheckedKeys([], false)
      treeRef.value!.setCheckedKeys([data[props.nodeKey]], false)
    }
  }
  emits("selectChange", treeRef.value!.getCheckedNodes(false, false))
}
const loadNode = async (node: Node, resolve: (data: Tree[]) => void) => {
  componentsData.node_had = node
  componentsData.resolve_had = resolve as any
  let nodeArr: any[] = []
  if (node.level === 0) {
    await getTreeData(props.parentId || '').then(res => {
      nodeArr = res.map(item => {
        return {
          ...item
        }
      })
    })
    return resolve(nodeArr)
  } else {
    let nodeArr: any[] = []
    await getTreeData(node.data.id).then(res => {
      nodeArr = res.map(item => {
        return {
          ...item
        }
      })
    })
    return resolve(nodeArr)
  }
}
const getTreeData = async (parentId: string | number = '') => {
  let arr: any[] = []
  let params = {
    ...props.treeParams,
    parentId: parentId || ""
  }
  if (props.useAPI) {
    await API[props.modules][props.methods](params).then((res: { data: any[]; }) => {
      arr = res.data || []
    })
  } else {
    await REQ.getUrlEntry(params, '/api/app/member/sas/V3/entry').then((res: { data: any[]; }) => {
      arr = res.data || []
    })
  }

  return arr
}
//清空选中状态
const clearChange = () => {
  treeRef.value!.setCheckedNodes([])
}
//刷新树
const partialRefrech = () => {
  componentsData.node_had.childNodes = []
  loadNode(componentsData.node_had, componentsData.resolve_had as any);
}
defineExpose({
  clearChange,
  partialRefrech
})
</script>
<style scoped>
:deep(.el-tree__empty-block) {
  width: 200px;
}
</style>