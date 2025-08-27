<template>
  <div class="mtbale">
    <!--表格栏 准对数据字典管理 分类 标签分类管理 全局标签-->
    <el-table
      v-loading="loading"
      :data="data"
      stripe
      :fit="true"
      :size="size"
      cell-class-name="wioc-table-cell"
      header-row-class-name="wioc-el-table"
      tooltip-effect="dark"
      :highlight-current-row="highlightCurrentRow"
      @selection-change="selectionChange"
      @current-change="handleCurrentChange"
      :border="border"
      ref="tableRef"
      :show-overflow-tooltip="showOverflowTooltip"
      :max-height="maxHeight"
      :align="align"
      style="width: 100%"
      :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
    >
      <el-table-column
        type="selection"
        width="50"
        align="center"
        v-if="showBatchDelete | showOperation"
      ></el-table-column>
      <el-table-column
        v-for="column in columns"
        :header-align="column.headerAlign"
        :align="column.align"
        :prop="column.prop"
        :label="column.label"
        :width="column.width"
        :min-width="column.minWidth"
        :fixed="column.fixed"
        :key="column.prop"
        :type="column.type"
        :formatter="NullFormatter"
        show-overflow-tooltip
      >
       <template v-if="column.tags" v-slot="scope">
            <span v-if="column.tags" style="background:#046BCA; color:#fff;padding:2px 4px;border-radius: 2px;"> {{ scope.row[column.prop] }}</span>
            <!-- <span v-if="scope.row.status=='隐藏'" style="color:#FAAD14;" > {{ scope.row[column.prop] }}</span> -->
        </template>
      </el-table-column>
      <slot name="operation"></slot>
      <el-table-column
        label="操作"
        :min-width="operationWith"
        fixed="right"
        v-if="showOperation"
        header-align="center"
        align="center"
      >
        <template v-slot="scope">
          <div class="btn-group">
            <!-- <el-button type="info" link @click="handleEdit(scope.$index, scope.row)">分析</el-button> -->
            <el-button
              type="info"
              link
              v-if="showEdit"
              @click="handleEdit(scope.$index, scope.row)"
              style="color: #046BCA"
              >修改</el-button
            >
            <el-button
              type="info"
              link
              v-if="showDel"
              style="color:#D80A0D"
              @click="handleDelete(scope.$index, scope.row)"
              >删除</el-button
            >
            <template v-if="showHide && (scope.row.status == '正常' || scope.row.status =='0')">
              <el-button
                type="info"
                link
                v-if="showHide || scope.row.status == '正常' || scope.row.status =='0'"
                style="color: #FAAD14;"
                @click="handleHide(scope.$index, scope.row)"
                >隐藏</el-button
              >
            </template>
            <template v-if="showDisplay && (scope.row.status == '隐藏' || scope.row.status =='1')">
            <el-button
              type="info"
              link
              v-if="showDisplay || scope.row.status == '隐藏' || scope.row.status =='1'"
              style="color: #FAAD14;"
              @click="handleDisplay(scope.$index, scope.row)"
              >显示</el-button
            >
            </template>
            <el-button
              type="info"
              link
              v-if="showRemove"
              style="color:red"
              @click="handleRemove(scope.$index, scope.row)"
              >移除</el-button
            >
            <el-button
              type="info"
              link
              v-if="showAnalysis"
              disabled
              @click="handleAnalysis(scope.$index, scope.row)"
              >分析</el-button
            >
            <el-button
              type="info"
              link
              v-if="showSee"
              @click="handleSee(scope.$index, scope.row)"
              >查看</el-button
            >

          </div>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  name: "m-table",
  props: {
    columns: Array, // 表格列配置
    data: Array, // 表格分页数据
    loading: {
      type: Boolean,
      default: true,
    },
    size: {
      // 尺寸样式
      type: String,
      default: "mini",
    },
    align: {
      // 文本对齐方式
      type: String,
      default: "left",
    },
    operationWith:{
      // 操作最小宽度
      type: Number,
      default: 100,
    },
    maxHeight: {
      // 表格最大高度
      type: Number,
      default: 800,
    },
    labelWidth: {
      type: String,
      default: "100px",
    },
    showOperation: {
      // 是否显示操作组件
    },
    border: {
      // 是否显示边框
      type: Boolean,
      default: false,
    },
    stripe: {
      // 是否显示斑马线
      type: Boolean,
      default: true,
    },
    highlightCurrentRow: {
      // // 是否高亮当前行
      type: Boolean,
      default: true,
    },
    showOverflowTooltip: {
      // 是否单行显示
      type: Boolean,
      default: true,
    },
    showBatchDelete: {
      // 是否显示操作组件
      type: Boolean,
      default: false,
    },
    showEdit:{
      // 是否显示操作组件修改
      type: Boolean,
      default: false,
    },
    showDel:{
      // 是否显示操作组件删除
      type: Boolean,
      default: false,
    },
    showHide:{
      // 是否显示操作组件隐藏
      type: Boolean,
      default: false,
    },
    showDisplay:{
      // 是否显示操作组件显示
      type: Boolean,
      default: false,
    },
    showRemove:{
      // 是否显示操作组件移除
      type: Boolean,
      default: false,
    },
    showAnalysis:{
      // 是否显示操作组件分析
      type: Boolean,
      default: false,
    },
    showSee:{
      // 是否显示操作组件查看
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      // loading: false, // 加载标识
      selections: [], // 列表选中列
    };
  },
  methods: {
    // 取消勾选
    quit() {
      this.$refs.tableRef.clearSelection();
    },
    // 表格按钮点击
    tableClick(index, row, value) {
      this.$emit("tableClick", index, row, value);
    },
    // 选择切换
    selectionChange: function (selections) {
      this.selections = selections;
      this.$emit("selectionChange", { selections:selections});
    },
    // 选择切换
    handleCurrentChange: function (val) {
      this.$emit("handleCurrentChange", { val: val });
    },
    // 编辑
    handleEdit: function (index, row) {
      this.$emit("handleEdit", {row: row });
    },
    // 删除
    handleDelete: function (index, row) {
      this.delete(row.id);
    },
    // 删除操作
    delete: function (ids) {
      this.$confirm("确认删除选中记录吗？", "提示", {
        type: "warning",
      }).then(() => {
          this.$emit("handleDel", { ids: ids});
        })
        .catch(() => {});
    },
    handleHide: function (index, row) {//隐藏
      this.$emit("handleHide", { index: index, row: row });
    },
    handleDisplay: function (index, row) {//显示
      this.$emit("handleDisplay", { index: index, row: row });
    },
    handleRemove: function (index, row) {//移除
      this.$emit("handleRemove", { index: index, row: row });
    },
    handleAnalysis: function (index, row) {//分析
      this.$emit("handleAnalysis", { index: index, row: row });
    },
    handleSee: function (index, row) {//查看
      this.$emit("handleSee", { index: index, row: row });
    },
    //列表数据为空时，显示--
    NullFormatter(row, column, cellValue, index){
      if(cellValue === '' || cellValue === null || cellValue === undefined){
          return '--'
      }else{
          return cellValue
      }
    },
  },
  mounted() {},
};
</script>
<style lang="less" scoped>
:deep(.el-table__header) {
  tr {
    th {
      background-color: #F5F7FA;

      .cell {
        color: #333;
        font-weight: 600;
      }
    }

    .el-table-fixed-column--right {
      background-color: #F5F7FA;
    }
  }
}
</style>
