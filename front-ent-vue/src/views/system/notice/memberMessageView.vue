<template>
    <section class="labelAdd">
        <div v-loading="loading">
            <!-- 第三方鉴权管理详情 -->

            <div class="infoBox">
                <el-row>
                    <el-col :span="12">
                        <div class="grid-content" style="border-radius:16px 16px 0px 0px;">
                            <div class="title">
                                类型
                            </div>
                            <div class="text" v-if="tableData.type == 1">
                                通知
                            </div>
                            <div class="text" v-else-if="tableData.type == 1">
                                公告
                            </div>
                            <div class="text" v-else>
                                {{ tableData.type || '--' }}
                            </div>
                        </div>
                    </el-col>
                    <el-col :span="12">
                        <div class="grid-content" style="border-radius:16px 16px 0px 0px;">
                            <div class="title">
                                业务类型
                            </div>
                            <div class="text" v-if="tableData.bizType == 1">
                                通知公告
                            </div>
                            <div class="text" v-else-if="tableData.bizType == 11">
                                促销
                            </div>
                            <div class="text" v-else-if="tableData.bizType == 21">
                                模块业务
                            </div>
                            <div class="text" v-else>
                                {{tableData.bizType||"--"}}
                            </div>
                        </div>
                    </el-col>
                </el-row>
                <div style="border:.1px solid #F4F4F4"></div>
                <el-row>
                    <el-col :span="24">
                        <div class="grid-content" style="border-radius:0px 16px 0px 0px;">
                            <div class="title">
                                信息标题
                            </div>
                            <div class="text" style="border-radius:0px 16px 0px 0px;">
                                {{ tableData.title || '--' }}
                            </div>
                        </div>
                    </el-col>
                    <!-- <el-col :span="12">
                        <div class="grid-content">
                            <div class="title">
                                接收人
                            </div>
                            <div class="text">
                                {{ tableData.sendRange == '31' ? tableData.groupName : (tableData.memberName ?
                                tableData.memberName : tableData.memberName == '' ? '--' : '所有人') }}
                            </div>
                        </div>
                    </el-col> -->

                </el-row>
                <div style="border:.1px solid #F4F4F4"></div>
                <el-row>
                    <el-col :span="24">
                        <div class="grid-content">
                            <div class="title">
                                发送状态
                            </div>
                            <div class="text">
                                {{statusFilter(tableData.status) }}
                            </div>
                        </div>
                    </el-col>
                    <!-- <el-col :span="12">
                        <div class="grid-content">
                            <div class="title">
                                发送方式
                            </div>
                            <div class="text" v-if="tableData.sendMode == '1'">立即</div>
                            <div class="text" v-else-if="tableData.sendMode == '2'">定时</div>
                            <div class="text" v-else>--</div>
                        </div>
                    </el-col> -->
                </el-row>
                <div style="border:.1px solid #F4F4F4"></div>
                <el-row>
                    <el-col :span="24">
                        <div class="grid-content">
                            <div class="title">
                                创建时间
                            </div>
                            <div class="text">
                                {{ tableData.createTime || '--' }}
                            </div>
                        </div>
                    </el-col>
                </el-row>
                <div style="border:.1px solid #F4F4F4"></div>
                <el-row>
                    <el-col :span="24">
                        <div class="grid-content" style="border-radius:0px 0px 16px 16px;">
                            <div class="title">
                                发送内容
                            </div>
                            <div class="text" style="border-radius:0px 0px 16px 0px;">
                                {{ textFromHTML(tableData.content || '--') }}
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div class="footer-btn">
            <el-button  @click="cancel">返回</el-button>
        </div>
    </section>
</template>
<script>
import REQ from '@/api/req'
import {extractTextFromHTML} from '../../../utils/verify'
export default {
    name: "memberMessageView",
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
        },
        dataInfo: {
            type: Number,
        }
    },
    data() {
        return {
            editTitle: "查看",
            tableData: {},
            loading: false,
        }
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
        if (this.dataInfo && this.dataInfo != null) {
            this.getDetails(this.dataInfo)
        }
    },
    methods: {
        //获取详情
        getDetails(id) {
            this.loading = true
            REQ.getUrlEntry(null,`/api/notice/notice/${id}`).then(res => {
                if (res.code == 0) {
                    this.tableData = res.data
                }
                this.loading = false
            })
        },
        cancel() { //返回
            this.$emit("InfoCancel", false);
        },
        //html转成文本
        textFromHTML(html){
            return extractTextFromHTML(html)
        },
        statusFilter(val) {
            switch (val) {
                case 0:
                    return "未启用";
                    break;
                case 1:
                    return "正常";
                    break;
                case 2:
                    return "关闭";
                    break;
                default:
                    return "--";
                    break;
            }
        },
    },
}
</script>
<style lang="less" scoped>
.infoBox {
    border: 1px solid #F4F4F4;
    border-radius: 16px;
}

.grid-content {
    display: flex;
    align-items: center;
    background: #F0F9FF;

    .title {
        display: flex;
        align-items: center;
        justify-content: center;
        color: #333333;
        // font-weight: 600;
        font-size: 14px;
        width: 150px;

        // padding:0 10px;
        p {
            text-align: center;

            span {
                display: block;
            }
        }

    }

    .text {
        padding: 20px 40px;
        background: #F7FCFF;
        min-height: 70px;
        display: flex;
        align-items: center;
        width: calc(100% - 150px);
        color: #333333;
        font-size: 14px;
        font-family: 'PingFang SC';
        text-align: left;
        word-break: break-all;

        .switch {
            height: 60px;
        }

    }

    .imgStyle {
        padding-left: 40px;
        background: #F7FCFF;
        min-height: 70px;
        display: flex;
        align-items: center;
        width: calc(100% - 150px);
        // color: #333333;
        // font-size: 14px;
        // font-family: 'PingFang SC';
        text-align: left;


    }

    .between {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-left: 40px;
        background: #FFFFFF;
        min-height: 70px;
        width: calc(100% - 150px);
        color: #333333;
        font-size: 14px;
        font-family: 'PingFang SC';
        text-align: left
    }
}

.labelAdd {
    .footer-btn {
        margin-top: 16px;
        text-align: center;
    }
}
</style>
