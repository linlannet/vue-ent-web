<template>
<!-- 数据字典分类搜索 -->
    <section class="searchBlock">
        <el-row :gutter="24" style="margin-bottom:16px;width: 100%;">
            <!-- <el-col :span="8">
                <div class="grid-content">
                    <span class="span1">状态：</span>
                    <el-select v-model="formData.delFlag" placeholder="请选择">
                        <el-option
                            v-for="(item, index) in statusOption"
                            :key="index"
                            :label="item.name"
                            :value="item.cddValue"
                        ></el-option>
                        </el-select>
                </div>
            </el-col> -->
            <el-col :span="8">
                <div class="grid-content">
                    <span class="span1">关键字：</span>
                    <el-input
                        size="small"
                        v-model="formData.keyword"
                        placeholder="请输入"
                        suffix-icon="Search"
                        clearable
                    />
                </div>
            </el-col>
            <el-col :span="16">
                <div class="btn">
                    <el-button  type="primary" @click="search" color="#046BCA">查询</el-button>
                    <el-button  @click="reset">重置</el-button>
                </div>
            </el-col>
        </el-row>
    </section>
</template>
<script>
export default {
    name:"keywordSearch",
    data() {
        return{
            formData:{
                keyword:'',
                delFlag:0
            },
            statusOption:[{
                name:"启用",
                cddValue:0
            },{
                name:"禁用",
                cddValue:1
            }]
            
        }
    },
    created() {
    },
    methods:{
        //重置
        reset(){
            this.formData.keyword = ''
            this.$emit("reset")
        },
        
        //搜索
        search(){
                let paramsObj={
                    key:this.formData.keyword,
                    delFlag:this.formData.delFlag
                }
                this.$emit("searchChange",paramsObj)
        }
    }
}
</script>
<style lang="less" scoped>
.searchBlock{
    //搜索框样式
    width: calc(100% - 200px) !important;
    .grid-content {
        display: flex;
        align-items: center;
        span {
            flex-shrink: 0;
            font-size: 14px;
            font-family: PingFang, PingFang-SC;
            color: #333333;
            line-height: 14px;
        }
        .span1{
            min-width: 70px;
            text-align: right;
        }
        //输入框样式
        :deep(.el-input){
            .el-input__inner{
                height: 30px;
            }
            //清空图标样式
            .el-input__icon{
                line-height: 30px;
            }
        }
        //选择框样式
        :deep(.el-select){
            width: 100%;
            .el-input__inner{
                height: 30px;
                line-height: 30px;
            }
            .el-input__suffix{
                .el-input__suffix-inner{
                    .el-select__caret{
                        line-height: 30px;
                    }
                }
            }
        }
        //日期选择样式
        :deep(.el-date-editor){
            width: 100%;
        }
    }
    //按钮样式
    .btn{
        display: flex;
        align-items: center;
        justify-content: flex-end;
    }
}
</style>