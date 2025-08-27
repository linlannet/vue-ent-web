<template>
    <section class="xzqhIndexOpr" v-loading="loading">
        <editTop :title="vaType == 'edit' ? '修改' : vaType == 'view' ? '查看' : '新增'" :btn-name="['取消', '提交']"
            @reset="cancel" @submit="submit" :useCancel="true" @cancel="cancel" :showBtn="vaType != 'view'"></editTop>
        <div class="content">
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            行政区划父节点
                        </div>
                        <el-input placeholder="请输入" :disabled="true" clearable v-model="formData.parentName"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>国家或地区
                        </div>
                        <el-select clearable v-model="formData.countryId" filterable :disabled="vaType == 'view'"
                            placeholder="请选择">
                            <el-option v-for="item in countryOptions" :key="item.value" :label="item.name"
                                :value="item.id">
                            </el-option>
                        </el-select>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>行政区划名称
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.name"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>行政区划编码
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.code"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must" v-if="vaType != 'view'">*</span>地域层级编码
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.areatypeId"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            本地编码
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.searchCode"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            行政区划简称
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.sname"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            行政区划英文名称
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.nameEn"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="24">
                    <div class="col-input">
                        <div class="title">
                            行政区划全称
                        </div>
                        <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                            v-model="formData.nameTotal"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            是否显示
                        </div>
                        <el-radio-group v-model="formData.isDisplay" :disabled="vaType == 'view'">
                            <el-radio :label="true">是</el-radio>
                            <el-radio :label="false">否</el-radio>
                        </el-radio-group>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            删除标记
                        </div>
                        <el-radio-group v-model="formData.delFlag" :disabled="vaType == 'view'">
                            <el-radio :label="0">删除</el-radio>
                            <el-radio :label="1">有效</el-radio>
                        </el-radio-group>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            是否有内容
                        </div>
                        <el-radio-group v-model="formData.hasContent" :disabled="vaType == 'view'">
                            <el-radio :label="true">是</el-radio>
                            <el-radio :label="false">否</el-radio>
                        </el-radio-group>
                    </div>
                </el-col>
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
            </el-row>
            <el-row :gutter="24">
                <el-col :span="24">
                    <div class="col-input">
                        <div class="title">
                            描述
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
    name: "xzqhIndexOpr",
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
                parentId: "",//行政区划父节点id
                parentName: "",//行政区划父节点
                countryId: "",//国家或地区编号
                name: "",//行政区划名称
                code: "",//行政区划代码
                areatypeId: "",//地域级别
                searchCode: "",//快速码
                sname: "",//行政区划简洁名称
                nameEn: "",//名称英文
                nameTotal: "",//行政区划完整名称
                isDisplay: true,//是否显示ture，false
                delFlag: 0,//删除标记,0否1是
                hasContent: true,//是否有内容，ture，false
                priority: "1",//重点优先级
                description: "",//描述
            },
            countryOptions: [],//国家或地区编号
            loading: false,
        }
    },
    created() {
        if (this.vaType != 'add') {
            this.getDetailData();
        } else {
            this.formData.parentName = this.dataInfo.label || ''
            this.formData.parentId = this.dataInfo.id || ''
        }
        this.getCountryOptions();//获取国家或地区下拉
    },
    methods: {
        getDetailData() {
            let params = {}
            let url = '/api/system/xzqh/' + this.dataInfo.id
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
            if (!this.formData.countryId) {
                this.$message({ message: '请选择国家或地区。', type: 'warning' });
                return true
            }
            if (!this.formData.name) {
                this.$message({ message: '请输入行政区划名称。', type: 'warning' });
                return true
            }
            if (!this.formData.code) {
                this.$message({ message: '请输入行政区划编码。', type: 'warning' });
                return true
            }
            if (!this.formData.areatypeId) {
                this.$message({ message: '请输入地域层级编码。', type: 'warning' });
                return true
            }
            // if (!this.formData.searchCode) {
            //     this.$message({message: '请输入快速码。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.sname) {
            //     this.$message({message: '请输入行政区划简洁名称。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.nameEn) {
            //     this.$message({message: '请输入名称英文。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.nameTotal) {
            //     this.$message({message: '请输入行政区划完整名称。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.isDisplay) {
            //     this.$message({message: '请选择是否显示。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.delFlag) {
            //     this.$message({message: '请选择删除标记。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.hasContent) {
            //     this.$message({message: '请选择是否有内容。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.priority) {
            //     this.$message({message: '请输入重点优先级。', type: 'warning'});
            //     return true
            // }
            return false
        },
        submit() {
            if (this.validateFrom()) {
                return false
            }
            let params = {
                "parentId": this.formData.parentId,//行政区划父节点id
                // parentName:"",//行政区划父节点
                "countryId": this.formData.countryId,//国家或地区编号
                "name": this.formData.name,//行政区划名称
                "code": this.formData.code,//行政区划代码
                "areatypeId": this.formData.areatypeId,//地域级别
                "searchCode": this.formData.searchCode,//快速码
                "sname": this.formData.sname,//行政区划简洁名称
                "nameEn": this.formData.nameEn,//名称英文
                "nameTotal": this.formData.nameTotal,//行政区划完整名称
                "isDisplay": this.formData.isDisplay,//是否显示ture，false
                "delFlag": this.formData.delFlag,//删除标记,0否1是
                "hasContent": this.formData.hasContent,//是否有内容，ture，false
                "priority": this.formData.priority,//重点优先级
                "description": this.formData.description,//描述
            }
            let url = '/api/system/xzqh/save'
            if (this.vaType == 'edit') {
                url = '/api/system/xzqh/update'
                params.id = this.dataInfo.id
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
        getCountryOptions() {
            let params = {
                page: 1,
                limit: 1000,
            }
            let url = '/api/system/country/list'
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    this.countryOptions = res.data.list || []
                    if (this.vaType == 'add' && this.countryOptions.length > 0) {
                        this.formData.countryId = this.getDataShow("中国", this.countryOptions)
                    }
                }
                else {
                    this.$message.error(res.msg)
                }
            }).catch(err => {
                this.$message.error(err)
            })
        },
        getDataShow(val, list) {
            for (let i = 0; i < list.length; i++) {
                if (val == list[i].name) {
                    return list[i].name;
                }
            }
        }
    }
}
</script>
<style lang="scss" scoped>
.xzqhIndexOpr {
    background: #ffffff;
    width: 100%;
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