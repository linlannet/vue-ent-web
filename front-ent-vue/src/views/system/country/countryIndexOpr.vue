<template>
    <section class="countryIndexOpr" v-loading="loading">
        <editTop :title="vaType == 'edit' ? '修改' : vaType == 'view' ? '查看' : '新增'" :btn-name="['取消', '提交']"
            @reset="cancel" @submit="submit" :useCancel="true" @cancel="cancel" :showBtn="vaType != 'view'"></editTop>
        <div class="content">
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>国家或地区名称中文
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.name"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>国家或地区简称
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.shortcall"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>国家或地区名称英文
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.nameEn"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>国家或地区简写
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.sname"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>国家或地区编码
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view' || vaType == 'edit'" clearable
                            v-model="formData.id"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            状态
                        </div>
                        <el-radio-group v-model="formData.dispFlag" :disabled="vaType == 'view'">
                            <el-radio label="1">正常</el-radio>
                            <el-radio label="0">停用</el-radio>
                        </el-radio-group>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            排序
                        </div>
                        <el-input-number placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.priority" controls-position="right" :min="0" :max="9999"
                            style="width: 100%;"></el-input-number>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <!--<span class="must" v-if="vaType!='view'">*</span>-->
                            所属地域或区域
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.region"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="24">
                    <div class="col-input">
                        <div class="title">
                            国家或地区介绍
                        </div>
                        <el-input type="textarea" placeholder="请输入" v-model="formData.description" maxlength="100"
                            show-word-limit :rows="3" :disabled="vaType == 'view'">
                        </el-input>
                    </div>
                </el-col>
            </el-row>
        </div>
    </section>
</template>
<script>
import REQ from '@/api/req'
import editTop from '../../../components/block/editTop.vue'
export default {
    name: "countryIndexOpr",
    components: {
        editTop,
    },
    props: {
        vaType: {
            type: String,
            default: "add"
        },//操作类型
        dataInfo: {
            type: Object,
            default: () => {
                return {}
            }
        },//列表传入数据
    },
    data() {
        return {
            formData: {
                id: '',//国家或地区编码
                name: "",//国家或地区名称中文
                shortcall: "",//国家或地区简称
                nameEn: "",//国家或地区名称英文
                sname: "",//国家或地区简写
                // delFlag:"0",//删除标记
                priority: 1,//重点优先级
                region: "",//所属地域或区域
                dispFlag: "1",//显示标记
                description: "",//国家或地区名称介绍
            },
            loading: false,
        }
    },
    created() {
        if (this.vaType != 'add') {
            this.getDetailData();
        }
    },
    methods: {
        getDetailData() {
            let params = {}
            let url = '/api/system/country/' + this.dataInfo.id
            this.loading = true
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    this.formData = res.data
                } else {
                    this.$message.error(res.msg)
                }
                this.loading = false
            }).catch(err => {
                this.$message.error(err)
            })
        },
        //非空校验
        validateFrom() {
            if (!this.formData.name) {
                this.$message({ message: '请输入国家或地区名称中文。', type: 'warning' });
                return true
            }
            if (!this.formData.shortcall) {
                this.$message({ message: '请输入国家或地区简称。', type: 'warning' });
                return true
            }
            if (!this.formData.nameEn) {
                this.$message({ message: '请输入国家或地区名称英文。', type: 'warning' });
                return true
            }
            if (!this.formData.sname) {
                this.$message({ message: '请输入国家或地区简写。', type: 'warning' });
                return true
            }
            if (!this.formData.id) {
                this.$message({ message: '请输入国家或地区编码。', type: 'warning' });
                return true
            }
            // if (!this.formData.delFlag) {
            //     this.$message({message: '请选择是否删除标记。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.priority) {
            //     this.$message({message: '请输入排序。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.region) {
            //     this.$message({message: '请输入所属地域或区域。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.dispFlag) {
            //     this.$message({message: '请输入显示标记。', type: 'warning'});
            //     return true
            // }
            return false
        },
        submit() {
            if (this.validateFrom()) {
                return false
            }
            let params = {
                "id": this.formData.id,//国家或地区编码
                "name": this.formData.name,//国家或地区名称中文
                "shortcall": this.formData.shortcall,//国家或地区简称
                "nameEn": this.formData.nameEn,//国家或地区名称英文
                "sname": this.formData.sname,//国家或地区简写
                // "delFlag":this.formData.delFlag,//删除标记
                "priority": this.formData.priority,//重点优先级
                "region": this.formData.region,//所属地域或区域
                "dispFlag": this.formData.dispFlag,//显示标记
                "description": this.formData.description,//国家或地区名称介绍
            }
            let url = '/api/system/country/save'
            if (this.vaType == 'edit') {
                url = '/api/system/country/update'
            }
            REQ.postUrlOp(params, url).then(res => {
                if (res.code == 0) {
                    this.$message.success(this.vaType == 'edit' ? '修改成功' : '新增成功')
                    this.success();
                } else {
                    this.$message.error(res.msg)
                }
            }).catch(err => {
                this.$message.error(err)
            })
        },
        //取消
        cancel() {
            this.$emit("vaClose")
        },
        success() {
            this.$emit("operateSuccess")
        },
    }
}
</script>
<style lang="scss" scoped>
.countryIndexOpr {
    background: #ffffff;
    // padding: 24px;
    .content {
        padding: 24px 32px;
    }
    //输入框公共样式
    .col-input {
        margin-bottom: 24px;
        width: 100%;

        .title {
            color: #333333;
            font-weight: 600;
            font-size: 14px;
            line-height: 14px;
            margin-bottom: 16px;

            .must {
                color: #F43849;
            }
        }
    }
}
</style>
