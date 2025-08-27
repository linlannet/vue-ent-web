<template>
    <el-dialog :title="editTitle" :append-to-body="true" v-model="isVisible" destroy-on-close
        :close-on-click-modal="false" width="65%" top="10vh">
        <div class="div-dialog-body" v-loading="loading">
            <div class="table">
                <el-row :gutter="24">
                    <el-col :span="12">
                        <field-item-title fieldName="存储类型" IsRequired="true">
                            <el-radio-group v-model="formData.type" @change="radioChoose"
                                style="display:flex ;align-items: center;margin-bottom:10px;">
                                <el-radio :label="1">七牛</el-radio>
                                <el-radio :label="2">阿里云</el-radio>
                                <el-radio :label="3">腾讯云</el-radio>
                            </el-radio-group>
                            <!--<a :href="url">{{urlName}}</a>-->
                        </field-item-title>
                    </el-col>
                    <template style="width: 100%;" v-if="formData.type == 1">
                        <el-col :span="12">
                            <field-item-title fieldName="域名" IsRequired="true">
                                <el-input style="width: 100%;" placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qiniuDomain"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="路径前缀" IsRequired="true">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qiniuPrefix"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="AccessKey">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qiniuAccessKey"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="SecretKey">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qiniuSecretKey"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="空间名">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qiniuBucketName"></el-input>
                            </field-item-title>
                        </el-col>
                    </template>
                    <template style="width: 100%;" v-if="formData.type == 2">
                        <el-col :span="12">
                            <field-item-title fieldName="域名" IsRequired="true">
                                <el-input style="width: 100%;" placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.aliyunDomain"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="路径前缀" IsRequired="true">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.aliyunPrefix"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="EndPoint">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.aliyunEndPoint"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="AccessKeyId">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.aliyunAccessKeyId"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="AccessKeySecret">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.aliyunAccessKeySecret"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="BucketName">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.aliyunBucketName"></el-input>
                            </field-item-title>
                        </el-col>
                    </template>
                    <template style="width: 100%;" v-if="formData.type == 3">
                        <el-col :span="12">
                            <field-item-title fieldName="域名" IsRequired="true">
                                <el-input style="width: 100%;" placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qcloudDomain"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="路径前缀" IsRequired="true">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qcloudPrefix"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="应用编码">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qcloudAppId"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="SecretId">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qcloudSecretId"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="SecretKey">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qcloudSecretKey"></el-input>
                            </field-item-title>
                        </el-col>
                        <el-col :span="12">
                            <field-item-title fieldName="BucketName">
                                <el-input placeholder="请输入" maxlength="30" clearable
                                    v-model="formData.qcloudBucketName"></el-input>
                            </field-item-title>
                        </el-col>
                    </template>
                </el-row>
            </div>
        </div>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="cancel">取消</el-button>
                <el-button color="#046BCA" type="primary" @click="submit">提交</el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script>
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'
import fieldItemTitle from '../../../components/migration/form/field-item-title.vue'
export default {
    name: "resclassEdit",
    components: {
        fieldItemTitle,
    },
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
        },
        editType: {
            type: String,
            default: "add",
        },
        dataId: {
            type: String,
            default: ""
        },
    },
    data() {
        return {
            editTitle: "",
            formData: {
                type: 1,
            },
            loading: false,
            showAdd: "",
            typeOption: [],
            word1Option: [],
            url: 'https://portal.qiniu.com/signup',
            urlName: '免费申请(七牛)10GB储存空间',
        };
    },
    computed: {
        isVisible: {
            set(val) {
                this.$emit("update:dialogVisible", val);
            },
            get() {
                return this.dialogVisible;
            },
        },
    },
    created() {
        // this.getWord3Option() //字典
        this.getFormData();
        this.init()
    },
    methods: {
        init() {
            if (this.editType == "edit") {
                this.showAdd = "20";
                this.editTitle = "修改";
                this.getFormData();
            } else {
                this.showAdd = "10";
                this.editTitle = "新增";
            }
        },
        //获取回显
        getFormData() {
            this.loading = true;
            REQ.getUrlEntry(null,`/api/system/file`).then(res => {
                if (res.code == 0) {
                    this.formData = res.data;
                } else {
                    this.$message.error(res.msg);
                }
                this.loading = false;
            }).catch((err) => {
                this.loading = false;
                this.$message.error(err.toString());
            });
        },

        radioChoose(value) {

        },
        //非空校验
        validate() {
            if (this.formData.type == 1) {
                if (!this.formData.qiniuDomain) {
                    this.$message({ message: '域名不能为空', type: 'warning' });
                    return false
                }
                if (!this.formData.qiniuPrefix) {
                    this.$message({ message: '路径前缀不能为空', type: 'warning' });
                    return false
                }
            } else if (this.formData.type == 2) {
                if (!this.formData.aliyunDomain) {
                    this.$message({ message: '域名不能为空', type: 'warning' });
                    return false
                }
                if (!this.formData.aliyunPrefix) {
                    this.$message({ message: '路径前缀不能为空', type: 'warning' });
                    return false
                }
            } else if (this.formData.type == 3) {
                if (!this.formData.qcloudDomain) {
                    this.$message({ message: '域名不能为空', type: 'warning' });
                    return false
                }
                if (!this.formData.qcloudPrefix) {
                    this.$message({ message: '路径前缀不能为空', type: 'warning' });
                    return false
                }
            }

            return true
        },

        //提交
        submit() {
            if (!this.validate()) {
                return false;
            }
            // let form=[]
            // if(this.formData.type==1){
            //     form={
            //         qiniuDomain:this.formData.qiniuDomain,
            //         qiniuPrefix:this.formData.qiniuPrefix,
            //         qiniuAccessKey:qiniuAccessKey,
            //         qiniuSecretKey:qiniuSecretKey,
            //         qiniuBucketName:qiniuBucketName
            //     }
            // }
            // if(this.formData.type==2){
            //     form={
            //         aliyunDomain:this.formData.aliyunDomain,
            //         aliyunPrefix:this.formData.aliyunPrefix,
            //         aliyunEndPoint:aliyunEndPoint,
            //         aliyunAccessKeyId:aliyunAccessKeyId,
            //         aliyunAccessKeySecret:aliyunAccessKeySecret,
            //         aliyunBucketName:aliyunBucketName
            //     }
            // }
            // if(this.formData.type==3){
            //     form={
            //         qcloudDomain:this.formData.qcloudDomain,
            //         qcloudPrefix:this.formData.qcloudPrefix,
            //         qcloudAppId:qcloudAppId,
            //         qcloudSecretId:qcloudSecretId,
            //         qcloudSecretKey:qcloudSecretKey,
            //         qcloudBucketName:qcloudBucketName
            //     }
            // }

            let newJson = JSON.parse(JSON.stringify(this.formData));
            let params = {
                servCode: "24355",
                actionType: this.showAdd,
                json: newJson,
            };
            this.loading = true;
          REQ.getUrlEntry(params, '/api/app/member/sas/V3/op').then(res => {
                if (res.code == 0) {
                    this.loading = false;
                    this.$message({ message: '提交成功', type: 'success' });
                    this.cancel()
                } else {
                    this.$message({ message: '请勿短时间内频繁进行该操作', type: 'warning' });
                    this.cancel()
                }
            }).catch(e => {
                this.cancel()
            })
        },
        //取消
        cancel() {
            this.$emit("cancel", false);
        },
    },
    watch: {
        dataId: {
            handler(val) {
                this.formData.dataId = this.dataId;
            },
        }
    },
};
</script>
<style lang="less" scoped>
.titleTop {
    display: flex;
    align-items: center;
    background: #f0f9ff;
    padding: 16px;
    margin-bottom: 24px;

    .icon {
        background: #1aa1ff;
        border-radius: 1px;
        width: 4px;
        height: 19px;
        margin-right: 4px;
    }

    .text {
        color: #333333;
        font-size: 16px;
        line-height: 16px;
        font-weight: 600;
    }
}

.button {
    width: 100%;
    text-align: right;
    // margin-top: 18px;

}

.table {
    width: 100%;
    border-radius: 16px;
}


:deep(.el-radio-group) {
    height: 30px;
    display: flex;
    align-items: center;
}

a {

    font-size: 14px;
    line-height: 100%;
    text-decoration-line: underline;
    color: #1AA1FF;
}

:deep(.el-dialog) {
    max-height: calc(100% - 90px);
    box-shadow: 0px 8px 30px rgba(9, 10, 26, 0.1);
    border-radius: 16px;

}

:deep(.el-dialog__body) {
    padding: 0;
    max-height: calc(80vh - 140px);
    min-height: 150px;
    overflow-y: auto;
    overflow-x: hidden;
    border-top: 1px solid #e6e6e6;
    border-bottom: 1px solid #e6e6e6;

    &::-webkit-scrollbar {
        /*滚动条整体样式*/
        width: 10px;
        /*高宽分别对应横竖滚动条的尺寸*/
        height: 1px;
        margin-right: 5px;
    }

    &::-webkit-scrollbar-thumb {
        /*滚动条里面小方块*/
        // -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
        background: #eef5ff;
        border-radius: 5px;
    }

    &::-webkit-scrollbar-track {
        /*滚动条里面轨道*/
        //  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
        background: #f9f9f9;
        border-radius: 5px;
    }
}

.div-dialog-body {
    width: 100%;
    padding: 10px 16px 16px 16px;
}

:deep(.el-dialog__title) {
    font-style: normal;
    font-weight: 500;
    font-size: 16px;
    line-height: 100%;
    color: #333333;
}

:deep(.el-dialog__footer) {
    height: 62px;
}

:deep(.el-radio__input.is-checked+.el-radio__label) {
    color: #046BCA;
}

:deep(.el-radio__input.is-checked .el-radio__inner) {
    border-color: #046BCA;
    background: #046BCA;
}
</style>
