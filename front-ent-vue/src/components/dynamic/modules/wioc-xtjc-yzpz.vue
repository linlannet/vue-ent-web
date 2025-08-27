<template>
    <div>
        <el-table :data="valueArr" stripe fit style="width: 100%" @selection-change="handleSelectionChange">
            <el-table-column type="selection"  width="55" />
            <el-table-column label="序号" type="index" width="60"/>
            <el-table-column prop="name" label="阈值名称">
                <template v-slot="scope">
                    <el-input v-model="scope.row.name" placeholder="请输入" clearable />
                </template>
            </el-table-column>
            <el-table-column prop="rule" label="规则">
                <template v-slot="scope">
                    <el-input v-model="scope.row.rule" placeholder="请输入" clearable />
                </template>
            </el-table-column>
            <el-table-column prop="value" label="值">
                <template v-slot="scope">
                    <el-input v-model="scope.row.value" placeholder="请输入" clearable />
                </template>
            </el-table-column>
            <el-table-column prop="result" label="触发结果">
                <template v-slot="scope">
                    <el-input v-model="scope.row.result" placeholder="请输入" clearable />
                </template>
            </el-table-column>
            <el-table-column fixed="right" label="操作" width="116">
                <template v-slot="scope">
                    <el-button style="color:#D80A0D" link type="danger" size="small" @click="handleDel(scope.row.$index)">
                        删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <div style="margin-top:16px">
            <el-button @click="handleDelMore" >
            删除行
        </el-button>
        <el-button @click="handleAdd" type="primary" color="#046BCA">
            添加行
        </el-button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref,computed } from 'vue';
const emits = defineEmits(['update:modelValue'])
const props = defineProps(["modelValue"])
let valueArr= computed<any[]>({
    get: () => (props.modelValue || []).map((v:any,index:number)=>{
        return {...v,index:index}
    }),
    set: val => {
        emits("update:modelValue", val)
    }
})
let selectedIndexArr=ref([])
//新增
const handleAdd = () => {
    valueArr.value=[
        ...valueArr.value,
        {
            index:valueArr.value.length,
            name: '',
            rule: '',
            value: '',
            result: '',
        }
    ]
}
//删除
const handleDel = (index: number) => {
    valueArr.value.splice(index, 1)
}
const handleDelMore=()=>{
    valueArr.value=valueArr.value.filter((v:any,index:number)=>!selectedIndexArr.value.includes(index))
}
const handleSelectionChange=(arr:any[])=>{
    selectedIndexArr.value=arr.map((v:any)=>v.index)
}
</script>

<style lang="less" scoped>
:deep(.el-table__header) {
tr {
th {
background-color: #F5F7FA;

.cell {
color: #333;
font-weight: 600;
}}.el-table-fixed-column--right{
background-color: #F5F7FA;
}}}
</style>