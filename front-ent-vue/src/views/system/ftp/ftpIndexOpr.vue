<template>
    <section class="ftpIndexOpr" v-loading="loading">
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        <span class="must" v-if="vaType != 'view'">*</span>服务器名称
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable v-model="formData.name"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        上传访问路径
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable v-model="formData.url"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        服务器IP
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable v-model="formData.ip"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        端口号
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable v-model="formData.port"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        编码
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                        v-model="formData.encoding"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        超时时间
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                        v-model="formData.timeout"></el-input>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        排序
                    </div>
                    <el-input-number placeholder="请输入" :disabled="vaType == 'view'" clearable v-model="formData.priority"
                        controls-position="right" :min="0" :max="9999" style="width:100%"></el-input-number>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        状态
                    </div>
                    <el-radio-group v-model="formData.isOpen" :disabled="vaType == 'view'">
                        <el-radio :value="true">正常</el-radio>
                        <el-radio :value="false">停用</el-radio>
                    </el-radio-group>
                </div>
            </el-col>
        </el-row>
        <el-row :gutter="24">
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        文件存储路径
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                        v-model="formData.ftpPath"></el-input>
                </div>
            </el-col>
            <el-col :span="12">
                <div class="col-input">
                    <div class="title">
                        外部访问路径
                    </div>
                    <el-input placeholder="请输入" :disabled="vaType == 'view'" clearable
                        v-model="formData.httpUrl"></el-input>
                </div>
            </el-col>
        </el-row>
    </section>
</template>
<script>
import REQ from '@/api/req'
export default {
    name: "ftpIndexOpr",
    // components:{},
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
                name: "",//服务器名称
                url: "",//上传访问路径
                ip: "",//服务器IP
                port: "",//端口号
                encoding: "",//编码
                timeout: "",//超时时间
                priority: 1,//排序
                isOpen: true,//状态
                ftpPath: "",//文件存储路径
                httpUrl: "",//外部访问路径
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
            this.loading = true
            REQ.getUrlEntry(params, "api/system/ftp/" + this.dataInfo.id).then(res => {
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
                this.$message({ message: '请输入服务器名称。', type: 'warning' });
                return true
            }
            // if (!this.formData.) {
            //     this.$message({message: '请输入上传访问路径。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.) {
            //     this.$message({message: '请输入服务器IP。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.) {
            //     this.$message({message: '请输入端口号。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.) {
            //     this.$message({message: '请输入编码。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.) {
            //     this.$message({message: '请输入超时时间。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.priority) {
            //     this.$message({message: '请输入重点优先级。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.isOpen) {
            //     this.$message({message: '请选择状态。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.) {
            //     this.$message({message: '请输入文件存储路径。', type: 'warning'});
            //     return true
            // }
            // if (!this.formData.) {
            //     this.$message({message: '请输入外部访问路径。', type: 'warning'});
            //     return true
            // }
            return false
        },
        submit() {
            if (this.validateFrom()) {
                return false
            }
            let params = {
                "name": this.formData.name,//服务器名称
                "url": this.formData.url,//上传访问路径
                "ip": this.formData.ip,//服务器IP
                "port": this.formData.port,//端口号
                "encoding": this.formData.encoding,//编码
                "timeout": this.formData.timeout,//超时时间
                "priority": this.formData.priority,//排序
                "isOpen": this.formData.isOpen,//状态
                "ftpPath": this.formData.ftpPath,//文件存储路径
                "httpUrl": this.formData.httpUrl,//外部访问路径
            }
            if (this.vaType == 'edit') {
                params.id = this.dataInfo.id
            }
            REQ.postUrlOp(params, "api/system/ftp/" + (this.vaType == 'add' ? "save" : "update")).then(res => {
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
        success() {
            this.$emit("operateSuccess")
        },
    }
}
</script>
<style lang="scss" scoped>
.ftpIndexOpr {
    background: #ffffff;
    padding: 24px;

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