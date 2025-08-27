<template>
    <section class="edit">
        <subTitle :title="subTitle" :defaultShowSlot="defaultShowSlot"></subTitle>
        <div class="entry-form">
            <div class="sq-type">
                <div class="div-form">
                    <label><span class="must">*</span>类型</label>
                    <el-select style="width: 100%" v-model="formData.type" placeholder="请选择" @change="subTupeChange">
                        <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                        </el-option>
                    </el-select>
                </div>
                <div class="div-form">
                    <label><span class="must">*</span>业务类型</label>
                    <el-select style="width: 100%" v-model="formData.bizType" placeholder="请选择">
                        <el-option v-for="item in subTypeOptions" :key="item.value" :label="item.label"
                            :value="item.value">
                        </el-option>
                    </el-select>
                </div>
            </div>
            <div class="sq-type">
                <div class="div-form" >
                    <label><span class="must">*</span>信息标题</label>
                    <el-input maxlength="50" placeholder="请输入" v-model="formData.title"></el-input>
                </div>
                <div class="div-form">
                    <label>状态</label>
                    <el-radio-group v-model="formData.status" style="display: flex">
                        <el-radio :label="0">未启用</el-radio>
                        <el-radio :label="1">正常</el-radio>
                        <el-radio :label="2">关闭</el-radio>
                    </el-radio-group>
                </div>
                <!-- <div class="div-form">
                    <label>信息链接</label>
                    <el-input maxlength="50" placeholder="请输入" v-model="formData.msgUrl"></el-input>
                </div> -->
            </div>
            <!-- <div class="sq-type">
                <div class="div-form" style="width: 100%">
                    <label>图片上传</label>
                    <photosUpload v-if="showUploadFlag" v-model="formData.pictureList"></photosUpload>
                </div>
            </div>
            <div class="sq-type">
                <div class="div-form" style="width: 100%">
                    <label>附件上传</label>
                    <filesUpload v-if="showUploadFlag" v-model="formData.filesList"></filesUpload>
                </div>
            </div> -->
            <div class="sq-type" v-if="showUploadFlag">
                <div class="div-form" style="width: 100%">
                    <label>发送内容</label>
                    <TinymceEditor v-model="formData.content"></TinymceEditor>
                    <!-- <el-input placeholder="请输入" type="textarea" v-model="formData.content"  show-word-limit rows="4" maxlength="500"></el-input> -->
                </div>
            </div>
            <!-- <div class="sq-type">
                <div class="div-form">
                    <label>发送方式</label>
                    <el-radio-group v-model="formData.sendMode" style="display: flex">
                        <el-radio label="1">立即</el-radio>
                        <el-radio label="2">定时</el-radio>
                    </el-radio-group>
                </div>
                <div class="div-form" v-if="formData.sendMode == '2'">
                    <label><span class="must">*</span>发送时间</label>
                    <el-date-picker  style="width: 100%" v-model="formData.sendTime" type="datetime"
                        palceholder="请选择时间" value-format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
                </div>
            </div> -->
            <!-- <div class="sq-type">
                <div class="div-form">
                    <label><span class="must">*</span>发送范围</label>
                    <el-select @change="rangeChange" style="width: 100%" v-model="formData.sendRange" 
                        placeholder="请选择">
                        <el-option v-for="item in rangeOptions" :key="item.cddValue" :label="item.name"
                            :value="item.cddValue">
                        </el-option>
                    </el-select>
                </div>
                <div class="div-form">
                    <label><span class="must" v-if="formData.sendRange != '32'">*</span>发送对象</label>
                    <el-select filterable style="width: 100%" v-model="formData.sendObject"  multiple  collapse-tags
                        placeholder="不选将发送全部人员" v-if="formData.sendRange == '32'">
                        <el-option v-for="item in sendObjectOptions" :key="item.value" :label="item.label"
                            :value="item.id">
                        </el-option>
                    </el-select>
                    <el-select filterable style="width: 100%" v-model="formData.sendObject" 
                        placeholder="请选择" v-else>
                        <el-option v-for="item in sendObjectOptions" :key="item.value" :label="item.label"
                            :value="item.id">
                        </el-option>
                    </el-select>
                </div>
            </div> -->
        </div>
        <div class="div-button-group" style="margin-top: 24px;text-align: center">
            <el-button @click="handelCancel">取消</el-button>
            <el-button color="#046BCA" v-if="$route.query.editType !== 'view'" type="primary" :disabled="disabled"
                @click="handleSubmit">提交</el-button>
        </div>
    </section>
</template>

<script>
import API from '@/modules/front-base/api/index'
import utils from '@/modules/front-base/utils'
import REQ from '@/api/req'
import subTitle from "../../../components/migration/block/subTitle.vue"
// import photosUpload  from "../../../components/upload/photosUpload.vue"
// import filesUpload from 'wioc-vue-frame/src/components/com/wonders/upload/FilesUpload.vue'
import TinymceEditor from "../../../components/dynamic/modules/wioc-tinymce-editor.vue"
export default {
    name: "edit",
    components: {
        subTitle,
        // photosUpload,
        // filesUpload,
        TinymceEditor
    },
    data() {
        return {
            defaultShowSlot: false,
            subTitle: "新增",
            disabled: false,
            options: [
                { label: "通知", value: 1 },
                { label: "公告", value: 2 },
            ],
            subTypeOptions: [
                { label: "通知公告", value: "1" },
                { label: "促销", value: "11" },
                { label: "模块业务", value: "21" },
            ],
            rangeOptions: [],
            sendObjectOptions: [],
            formData: {
                // type: "",
                // bizType: "",
                // title: "",
                // msgUrl: "",
                // pictureList: [],
                // filesList: [],
                // content: "",
                // sendMode: "1",
                // sendTime: utils.date.formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
                // sendRange: "",
                // sendObject: ""
                status:1
            },
            showUploadFlag: true
        }
    },
    created() {
        if (this.$route.query.editType) {
            if (this.$route.query.editType == 'add') this.subTitle = "新增"
            if (this.$route.query.editType == 'edit') this.subTitle = "修改"
        }
        if (this.$route.query.id) this.getDetails(this.$route.query.id)
    },
    methods: {
        rangeChange(val) {
            this.formData.sendObject = ""
            if (val == "31") {//发送对象对组
                this.getSendObjData({
                    servCode: 24305, limit: 9999, page: 1
                })
            } else {//发送对象对人
                this.getSendObjData({
                    servCode: 24327, limit: 9999, page: 1
                })
            }
        },
        handelCancel() {
            this.$router.go(-1)
        },
        handleSubmit() {
            if (!this.formData.type) {
                this.$message.warning("请选择类型！")
                return false
            }
            if (!this.formData.bizType) {
                this.$message.warning("请选择业务类型！")
                return false
            }
            if (!this.formData.title) {
                this.$message.warning("请输入信息标题！")
                return false
            }
            /* if(!this.formData.msgUrl){
                 this.$message.warning("请输入信息链接！")
                 return false
             }*/
            /* if(!this.formData.content){
                 this.$message.warning("请输入信息发送内容！")
                 return false
             }*/
            // if (!this.formData.sendTime) {
            //     this.$message.warning("请选择发送时间！")
            //     return false
            // }
            // if (!this.formData.sendRange) {
            //     this.$message.warning("请选择发送范围！")
            //     return false
            // }
            // if (!this.formData.sendObject && this.formData.sendRange == '31') {
            //     //发送范围为人时，不选对象则为全部
            //     this.$message.warning("请选择发送对象！")
            //     return false
            // }
            // let pictureAttaches = this.formData.pictureList.map(item => {
            //     return {
            //         attachPath: item.imgPath,
            //         attachName: item.imgPath.split("/")[item.imgPath.split("/").length - 1],

            //     }
            // })
            // let attachAttaches = this.formData.filesList.map(item => {
            //     return {
            //         attachPath: item.attaPath,
            //         attachName: item.attaName,
            //         attachType: item.attachType
            //     }
            // })
            let json = {
                "siteId": 1, //站点ID
                "organId": "310004", //机构ID
                "bizType": "1", //业务类型1通知公告11促销21模块业务
                "type": 1, //类型
                "title": "", //标题
                "content": "", //内容
                "msgUrl": null, //信息链接
                "foreignId": null, //外键
                "imagePath": null, //图片路径
                "iconStyle": null, //图标样式
                "recvMemberId": "", //信息接收会员ID
                "recvGroupId": null, //信息接收会员组ID
                "recvOrganId": null, //信息接收部门ID
                "recvTargetid": null, //接收对象ID或手机号码列表
                "status": 0, //状态
                "updatorId": null,
                "updateTime": null,
                "description": null, //描述
                ...this.formData,
                // type: this.formData.type,
                // bizType: this.formData.bizType,
                // title: this.formData.title,
                // msgUrl: this.formData.msgUrl,
                // content: this.formData.content,
                // sendMode: this.formData.sendMode,
                // sendTime: this.formData.sendTime,
                // sendRange: this.formData.sendRange,
                // msgType:this.formData.sendRange,
                // pictureAttachs: pictureAttaches,
                // attachAttachs: attachAttaches
            }
            // if (this.formData.sendRange == "32") {//发送对象人
            //     //多选处理
            //     if(this.formData.sendObject && this.formData.sendObject.length>0){
            //         json.recvMemberId = this.formData.sendObject.join(',')
            //     }
            // } else {//发送对象 组
            //     json.recvGroupId = this.formData.sendObject
            // }
            // if(this.formData.sendMode == '1'){
            //     //立即
            //     json.status = '1'
            //     json.sendTime = utils.date.formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss')
            // }else{
            //     //定时
            //     json.status = '0'
            // }
            let params = json
            this.disabled = true
            // let url = '/api/app/op/sns/xdmmessage'
            REQ.postUrlOp(params, `/api/notice/notice/${this.formData.id ? 'update' : 'save'}`).then(res => {
                this.disabled = false
                if (res.code == 0) {
                    this.$message.success("提交成功！")
                    this.$router.go(-1)
                } else {
                    this.$message.error(res.msg || "提交失败！")
                }
            }).catch(err => {
                this.$message.error(err || "提交失败！")
            })
        },
        getTypeOptionsData() {
            API.bcs.getMemberEntry({
                servCode: 20124, typeCode: "HYXX_TYPE"
            }).then(res => {
                if (res.code == 0) {
                    this.options = res.data
                }
            })
        },
        //业务类型切换
        subTupeChange() {
            let data = this.options.find(item => item.cddValue == this.formData.serSubtype)
            this.formData.bizType = ''
            this.getSubTypeOptionsData(data)
        },
        getSubTypeOptionsData(data) {
            API.bcs.getMemberEntry({
                servCode: 20124, zparentId: data.id || ''
            }).then(res => {
                if (res.code == 0) {
                    this.subTypeOptions = res.data
                }
            })
        },
        getRangeOptionsData() {
            API.bcs.getMemberEntry({
                servCode: 20124, typeCode: "HYXX_SEND_RANGE"
            }).then(res => {
                if (res.code == 0) {
                    this.rangeOptions = res.data
                }
            })
        },
        //获取发送对象
        getSendObjData(obj) {
            REQ.getSasV3MemberEntry(obj).then(res => {
                if (res.code == 0) {
                    this.sendObjectOptions = res.data.list.map(item => {
                        return {
                            ...item,
                            label: obj.servCode == 24327 ? (item.name || '') + (item.mobile ? '-' + item.mobile : '') : item.name
                        }
                    })
                }
            })
        },
        //获取详情
        getDetails(id) {
            REQ.getUrlEntry(null, `/api/notice/notice/${id}`).then(res => {
                if (res.code == 0) {
                    this.formData = res.data
                    // if (res.data.sendRange == "31") {//发送对象对组
                    //     this.formData.sendObject = res.data.recvGroupId
                    //     this.getSendObjData({
                    //         servCode: 24305, limit: 9999, page: 1
                    //     })
                    // } else {//发送对象对人
                    //     this.formData.sendObject = res.data.recvMemberId
                    //     this.getSendObjData({
                    //         servCode: 24327, limit: 9999, page: 1
                    //     })
                    // }
                    // if (res.data.pictureAttachs && res.data.pictureAttachs.length > 0) {
                    //     this.formData.pictureList = res.data.pictureAttachs.map(item => {
                    //         return {
                    //             imgPath: item.attachPath
                    //         }
                    //     })
                    // }
                    // if (res.data.attachAttachs && res.data.attachAttachs.length > 0) {
                    //     this.formData.filesList = res.data.attachAttachs.map(item => {
                    //         return {
                    //             attaName: item.attachName,
                    //             attaPath: item.attachPath,
                    //             attachType: item.attachType
                    //         }
                    //     })
                    // }
                    // this.showUploadFlag = false
                    // setTimeout(() => {
                    //     this.showUploadFlag = true
                    // }, 500)
                }
            })
        },
    }
}
</script>

<style lang="less" scoped>
.edit {
    min-height: calc(100vh - 70px);
    box-sizing: border-box;
    overflow: hidden;

    .entry-form {
        .div-form {
            text-align: left;
            box-sizing: border-box;

            label {
                display: block;
                box-sizing: border-box;
                padding: 16px 0;
                font-weight: bold;

                span {
                    font-size: 14px;
                    line-height: 14px;
                    color: #FF4D4F;
                }

                font-size: 14px;
                font-style: normal;
                line-height: 14px;
                letter-spacing: 0px;
                text-align: left;
                color: #333333;
            }

            .div-flex {
                display: flex;
                align-items: center;
            }
        }

        .sq-type {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;

            .div-form {
                width: 49%;

                .must {
                    color: #D80A0D;
                }
            }
        }
    }
}

:deep(.el-radio__input.is-checked+.el-radio__label) {
    color: #046BCA;
}

:deep(.el-radio__input.is-checked .el-radio__inner) {
    border-color: #046BCA;
    background: #046BCA;
}
</style>
