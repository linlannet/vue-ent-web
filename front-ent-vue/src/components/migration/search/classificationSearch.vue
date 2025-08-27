<template>
    <section class="searchBlock">
        <el-row :gutter="24" style="margin-bottom:16px;">
            <!-- 数据字典分类搜索 -->
            <el-col :span="7">
                <div class="grid-content">
                    <div class="title">类型名称：</div>
                    <div class="operate">
                        <el-input size="small" v-model="formData.keyword" placeholder="搜索字典类型名称" clearable
                            suffix-icon="Search" />
                    </div>
                </div>
            </el-col>
            <el-col :span="7">
                <div class="grid-content">
                    <div class="title">类型分类：</div>
                    <div class="operate">
                        <el-select style="min-width: 100%;" v-model="formData.typeClassification" placeholder="请选择">
                            <el-option v-for="(item, index) in typeClassificationOption" :key="index" :label="item.name"
                                :value="item.cddValue"></el-option>
                        </el-select>
                    </div>
                </div>
            </el-col>
            <el-col :span="6">
                <div class="grid-content">
                    <div class="title">类型模式：</div>
                    <div class="operate">
                        <el-select style="min-width: 100%;" v-model="formData.tpyePattern" placeholder="请选择">
                            <el-option v-for="(item, index) in tpyePatternOption" :key="index" :label="item.name"
                                :value="item.value"></el-option>
                        </el-select>
                    </div>
                </div>
            </el-col>
            <el-col :span="4">
                <div class="btn">
                    <el-button type="primary" @click="search" color="#046BCA">查询</el-button>
                    <el-button @click="reset">重置</el-button>
                </div>
            </el-col>
        </el-row>
    </section>
</template>
<script>
import REQ from '@/api/req'
export default {
    name: "classificationSearch",
    data() {
        return {
            formData: {
                keyword: '',
                typeClassification: '',
                tpyePattern: ''
            },
            typeClassificationOption: [],
            tpyePatternOption: [{
                name: "平面",
                value: 0
            }, {
                name: "树形",
                value: 1
            }]

        }
    },
    created() {
        this.init();
    },
    methods: {
        init() {
            this.getTypeClassification()
        },
        getTypeClassification() {
            let params = {
                page:1,
                limit:100,
                typeCode: "DIC_TYPE",
            }
            REQ.getUrlEntry(params,'/api/system/dictionary/list').then(res => {
                if (res.code == 0) {
                    this.typeClassificationOption = res.data.list
                }
            })
        },
        //重置
        reset() {
            this.formData = {
                keyword: '',
                typeClassification: '',
                tpyePattern: ''
            },
                this.$emit("reset")
        },

        //搜索
        search() {
            let paramsObj = {
                key: this.formData.keyword ? (this.formData.keyword).replaceAll(' ', '') : "",
                typeClass: this.formData.typeClassification,
                typeMode: this.formData.tpyePattern
            }
            this.$emit("searchChange", paramsObj)
        }
    }
}
</script>
<style lang="less" scoped>
.searchBlock {

    //搜索框样式
    .grid-content {
        display: flex;
        align-items: center;

        .title1 {
            display: inline-block;
            font-style: normal;
            min-width: 50px;
            font-weight: 400;
            font-size: 14px;
        }

        .title {
            display: flex;
            min-width: 85px;
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
        }

        .operate {
            width: 100%;
            :deep(.el-input__inner) {
                width: 100%;
                height: 30px;
                line-height: 30px;
            }

            :deep(.el-date-editor .el-range__icon) {
                line-height: 22px;
            }

            :deep(.el-date-editor .el-range-separator) {
                line-height: 22px;
            }
        }

        span {
            flex-shrink: 0;
            font-size: 14px;
            font-family: PingFang, PingFang-SC;
            color: #333333;
            line-height: 14px;
        }

        .span1 {
            min-width: 70px;
            text-align: right;
        }

        //输入框样式
        :deep(.el-input) {
            .el-input__inner {
                height: 30px;
            }

            //清空图标样式
            .el-input__icon {
                line-height: 30px;
            }
        }

        //选择框样式
        :deep(.el-select) {
            width: 100%;

            .el-input__inner {
                height: 30px;
                line-height: 30px;
            }

            .el-input__suffix {
                .el-input__suffix-inner {
                    .el-select__caret {
                        line-height: 30px;
                    }
                }
            }
        }

        //日期选择样式
        :deep(.el-date-editor) {
            width: 100%;
        }

    }

    //按钮样式
    .btn {
        display: flex;
        align-items: center;
        justify-content: flex-end;
    }
}
</style>