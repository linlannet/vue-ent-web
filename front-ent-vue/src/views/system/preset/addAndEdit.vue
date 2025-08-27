<template>
    <section class="workOrganManage-addAndEdit" v-loading="loading">
        <editTop :title="aeType == 'edit' ? '修改' : aeType == 'view' ? '查看' : '新增'" :btn-name="['取消', '提交']" @reset="cancel" @submit="submit"
            :useCancel="true" @cancel="cancel" :showBtn="aeType != 'view'"></editTop>
        <div class="content">
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'姓名'" :show-must="true">
                        <el-input placeholder="请输入" clearable v-model="formData.organName" maxlength="20"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'手机号'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.organSName" maxlength="11"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'单位'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.tel" maxlength="50" show-word-limit
                            :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'职务'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.address" maxlength="50" show-word-limit
                            :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'办公电话'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.tel" maxlength="20" show-word-limit
                            :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'身份证号'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.address" maxlength="18" show-word-limit
                            :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'应用ID'" :show-must="true">
                        <el-select style="width: 100%" v-model="formData.wlType" placeholder="请选择"
                            @change="wlTypeChange" :disabled="aeType == 'view'">
                            <el-option v-for="(item, index) in organTypeOptions" :key="index" :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'类型'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.contactName" maxlength="20"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'预警类型'" :show-must="false">
                        <el-radio-group v-model="formData.delFlag" :disabled="aeType == 'view'">
                            <el-radio v-for="(item, index) in statusOptions" :key="index" :value="item.value" :disabled="item.disabled">{{ item.label
                                }}</el-radio>
                        </el-radio-group>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'业务类型'" :show-must="false">
                        <el-input placeholder="请输入" clearable v-model="formData.contactEmail" maxlength="20"
                            :disabled="aeType == 'view'" show-word-limit></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'机构ID'" :show-must="false">
                        <el-input style="width: 100%" v-model="formData.organCode" clearable placeholder="请输入" maxlength="18"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'地域ID'" :show-must="false">
                        <el-input style="width: 100%" v-model="formData.organCode" clearable placeholder="请输入" maxlength="18"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'权限组ID'" :show-must="false">
                        <el-input style="width: 100%" v-model="formData.organCode" clearable placeholder="请输入" maxlength="18"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'权限岗ID'" :show-must="false">
                        <el-input style="width: 100%" v-model="formData.organCode" clearable placeholder="请输入" maxlength="18"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="24">
                    <oprTitle :title="'更多'" :show-must="false">
                        <el-input style="width: 100%" v-model="formData.organCode" clearable placeholder="请输入" maxlength="100"
                            show-word-limit :disabled="aeType == 'view'"></el-input>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="12">
                    <oprTitle :title="'是否初始化人员'" :show-must="false">
                        <el-radio-group v-model="formData.delFlag" :disabled="aeType == 'view'">
                            <el-radio v-for="(item, index) in statusOptions" :key="index" :value="item.value" :disabled="item.disabled">{{ item.label
                                }}</el-radio>
                        </el-radio-group>
                    </oprTitle>
                </el-col>
                <el-col :span="12">
                    <oprTitle :title="'是否初始化机构'" :show-must="false">
                        <el-radio-group v-model="formData.delFlag" :disabled="aeType == 'view'">
                            <el-radio v-for="(item, index) in statusOptions" :key="index" :value="item.value" :disabled="item.disabled">{{ item.label
                                }}</el-radio>
                        </el-radio-group>
                    </oprTitle>
                </el-col>
            </el-row>
            <el-row :gutter="20">
                <el-col :span="24">
                    <oprTitle :title="'描述'" :show-must="false">
                        <el-input type="textarea" placeholder="请输入" v-model="formData.description" maxlength="200"
                            :disabled="aeType == 'view'" show-word-limit rows="5">
                        </el-input>
                    </oprTitle>
                </el-col>
            </el-row>
        </div>
    </section>
</template>

<script>
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'//yyyy-MM-dd HH:mm:ss
import editTop from '../../../components/block/editTop.vue'
import oprTitle from '../../../components/block/oprTitle.vue'
import tabB from '../../../components/tabs/tabB.vue'
import REQ from '@/api/req'
export default {
    name: "addAndEdit",
    components: {
        tabB,
        editTop,
        oprTitle,
    },
    props: {
        organId: {
            type: String,
            default: '',
        },//机构id，获取修改回显需要传入。修改所需机构id，为查询出来organId
        aeType: {
            type: String,
            default: 'add',
        },//操作类型
        aeVisible: {
            type: Boolean,
            default: false,
        },//弹框显隐控制，通过监听，进行初始化，减少接口压力。
    },
    data() {
        return {
            loading: false,//修改回显加载
            formData: {//机构基本信息
                "organName": "", //组织名称
                "organSName": "", //组织简称
                "tel": "", //组织联系方式
                "address": "", //组织办公地址
                "wlType": "", //组织类型
                "wlTypeName": "", //组织类型名称
                "contactName": "", //组织联系人
                "contactEmail": "", //组织联系人电子邮件
                "contactMobile": "", //组织联系人手机
                "organCode": "", //统一社会信用代码
                "description": "", //组织简介
                "priority": 10, //排序码
                "delFlag": 0,//状态0正常1停用2已删除
            },
            statusOptions: [
                { label: "正常", value: 0 },
                { label: "停用", value: 1 },
                { label: "已删除", value: 2, disabled: true },
            ],//状态
            organTypeOptions: [],//组织类型
        }
    },
    created() {
        // this.getOrganTypeOptions();//获取机构类型
        // if (this.aeType != 'add') {
        //     this.getFormData();
        // }
    },
    methods: {
        getFormData() {
            let params = {}
            let url = '/api/system/organ/' + this.organId
            this.loading = true
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    this.formData = res.data || []
                } else {
                    this.$message.error(res.msg)
                }
                this.loading = false
            }).catch(err => {
                this.loading = false
                this.$message.error(err)
            })
        },
        //获取机构类型
        getOrganTypeOptions() {
            let params = {}
            let url = '/api/system/dictionary/type/WL_TYPE'
            REQ.getUrlEntry(params, url).then(res => {
                if (res.code == 0) {
                    this.organTypeOptions = res.data.map(item => {
                        return {
                            label: item.name,
                            value: item.cddValue,
                        }
                    })
                }
            }).catch(err => {
                this.$message.error(err);
            })
        },
        wlTypeChange(value) {
            this.formData.wlTypeName = this.organTypeOptions.find(item => item.value == value).label
        },
        //非空校验
        validateFrom() {
            if (!this.formData.organName) {
                this.$message({ message: '请输入组织名称。', type: 'warning' });
                return true
            }
            if (!this.formData.wlType) {
                this.$message({ message: '请选择组织类型。', type: 'warning' });
                return true
            }
            return false
        },
        //取消
        cancel() {
            this.$emit("aeClose")
        },
        success() {
            this.$emit("aeSuccess")
        },
        //提交
        submit() {
            // if (this.validateFrom()) {
            //     return false
            // }
            // let params = {
            //     "organName": this.formData.organName, //组织名称
            //     "organSName": this.formData.organSName, //组织简称
            //     "tel": this.formData.tel, //组织联系方式
            //     "address": this.formData.address, //组织办公地址
            //     "wlType": this.formData.wlType, //组织类型
            //     "wlTypeName": this.formData.wlTypeName, //组织类型名称
            //     "contactName": this.formData.contactName, //组织联系人
            //     "contactEmail": this.formData.contactEmail, //组织联系人电子邮件
            //     "contactMobile": this.formData.contactMobile, //组织联系人手机
            //     "organCode": this.formData.organCode, //统一社会信用代码
            //     "description": this.formData.description, //组织简介
            //     "priority": this.formData.priority, //排序码
            //     "delFlag": this.formData.delFlag,//状态0正常1停用2已删除
            // }
            // let url = '/api/system/organ/save'
            // if (this.aeType == 'edit') {
            //     params.organId = this.organId
            //     url = '/api/system/organ/update'
            // }
            // REQ.postUrlOp(params, url).then(res => {
            //     if (res.code == 0) {
            //         this.$message.success(this.aeType == 'edit' ? '修改成功' : '新增成功')
            //         this.success();
            //     } else {
            //         this.$message.error(res.msg)
            //     }
            // }).catch(err => {
            //     this.$message.error(err)
            // })
        },
    }
}
</script>

<style lang="less" scoped>
.workOrganManage-addAndEdit {
    width: 100%;

    .content {
        padding: 24px 32px;
    }
}

.el-form {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;

    .el-form-item {
        width: 49%;
    }
}
:deep(.oprTitle) {
    .title {
        margin-top: 20px;
    }
}
</style>
