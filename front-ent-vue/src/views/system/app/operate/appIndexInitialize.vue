<template>
    <section class='appIndexInitialize'>
        <!-- 应用配置-初始化 -->
        <steps4 style="margin-bottom:24px;" :stepsIndex="stepsIndex" :stepsTitle="stepsTitle"></steps4>
        <div v-if="stepsIndex == 0">
            <!-- <appTransfer :title="{index:1,label:'选择分组'}" :api-params="groupApiParams" :queryParams="groupParams" @checkData="getGroupData"></appTransfer>
            <appTransfer :title="{index:2,label:'选择岗位'}" :api-params="postApiParams" :queryParams="postParams" @checkData="getPostData"></appTransfer> -->
            <appTransfer :select-more="false" :title="{ index: 1, label: '选择部门' }" :api-params="{ url: '/api/admin/dept/tree' }"
                :queryParams="{}" @checkData="getDeptData" :default-props="treeShowProps" :property="defaultProperty"></appTransfer>
            <appTransfer :title="{ index: 3, label: '选择角色' }" :api-params="roleApiParams" :queryParams="roleParams"
                @checkData="getRoleData"></appTransfer>
        </div>
        <titleChange :title="'选择WEB端菜单'" :showVisabled="showWeb" @showChange="showWebChange" v-if="stepsIndex == 1">
        </titleChange>
        <transition>
            <div v-show="showWeb">
                <div v-if="stepsIndex == 1">
                    <appTransfer :title="{ label: '选择WEB端菜单' }" :api-params="menuApiParams" :queryParams="menuParams"
                        @checkData="getWebMenuData" :defaultProps="menuProps" :property="menuProperty" ></appTransfer>
                </div>
            </div>
        </transition>
        <titleChange :title="'选择APP端菜单'" :showVisabled="showApp" @showChange="showAppChange" v-if="stepsIndex == 1"
            style="margin-top:24px;"></titleChange>
        <transition>
            <div v-show="showApp">
                <div v-if="stepsIndex == 1">
                    <appTransfer :title="{ label: '选择APP端菜单' }" :api-params="menuApiParams" :queryParams="menuParams2"
                        @checkData="getAppMenuData" :defaultProps="menuProps" :property="menuProperty"></appTransfer>
                </div>
            </div>
        </transition>
        <div v-if="stepsIndex == 2">
            <appTransfer :title="{ label: '选择基础运行数据' }" :queryParams="basicParams" :apiParams="basicApi"
                @checkData="getBasicData" :defaultProps="basicProps"></appTransfer>
        </div>
        <div v-if="stepsIndex == 3">
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            分组名称
                        </div>
                        <el-input maxlength="50" placeholder="请输入" :disabled="true" clearable
                            v-model="formData.organName"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            岗位
                        </div>
                        <el-input maxlength="50" placeholder="请输入" :disabled="true" clearable
                            v-model="formData.positionName"></el-input>
                    </div>
                </el-col>
            </el-row>
            <el-row :gutter="24">
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must">*</span>用户名
                        </div>
                        <el-input maxlength="50" autocomplete="off" placeholder="请输入" clearable
                            v-model="formData.username"></el-input>
                    </div>
                </el-col>
                <el-col :span="12">
                    <div class="col-input">
                        <div class="title">
                            <span class="must">*</span>密码
                        </div>
                        <el-input autocomplete="new-password" placeholder="请输入" show-password clearable
                            v-model="formData.password"></el-input>
                    </div>
                </el-col>
            </el-row>
        </div>
        <div class="button">
            <el-button @click="initiaClose">取消</el-button>
            <el-button color="#046BCA" type="primary" :loading="submitBtn" :disabled="submitBtn" @click="initiaSubmit"
                v-if="stepsIndex == 3">初始化</el-button>
            <el-button color="#046BCA" type="primary" @click="nextSteps" v-else>下一步</el-button>
        </div>
    </section>
</template>
<script lang="ts">
import steps4 from '../../../../components/migration/steps/steps4.vue'
import titleChange from '../../../../components/migration/title/titleChange.vue'
import appTransfer from '../../../../components/migration/transfer/appTransfer.vue'
import REQ from '@/api/req'
export default {
    name: "appIndexInitialize",
    components: {
        steps4,//步骤条
        titleChange,//title显隐切换
        appTransfer,//穿梭框
    },
    data() {
        return {
            stepsIndex: 0,//步骤条
            submitBtn: false,
            stepsTitle: [
                { title: "选择部门角色" },
                { title: "选择菜单" },
                { title: "选择字典等基础数据" },
                { title: "默认平台管理员信息" },
            ],
            showWeb: true,
            showApp: true,
            formData: {
                organName: '平台管理组',//分组名称
                positionName: "系统管理岗",//岗位
                username: '',//用户名
                password: "",//密码
            },
            groupApiParams: {
                url: "/api/app/entry/pub/sasmembergroup/tree/PA-WIOC",
            },
            groupParams: {
            },//分组传参
            groupData: [],
            postApiParams: {
                url: "/api/app/entry/role/position/tree",
            },
            postParams: {
            },//岗位传参
            postData: [],
            roleApiParams: {
                url: "/api/system/comm/tree",
            },
            deptData: [],
            roleParams: {
                type: 'ROLE',
                parentId: 'JSLX;',
            },//角色传参
            roleData: [],
            menuApiParams: {
                url: "/api/admin/menu/treeInit",
            },
            menuParams: {
                type: "ADMIN",
            },//work菜单传参
            menuParams2: {
                type: "APP",
            },//app菜单传参
            menuProps: {
                children: "children",
                label: "title",
                isLeaf: 'leaf',//是否为叶子节点
                id: 'id',
            },
            menuProperty: {
                baseId: "0",//规定根节点parentId
                pidName: "parentId",//配置，取parentId字段
                childName: 'children',//取children的字段
                format: undefined,//格式化字段对应关系
            },
            webData: [],
            appData: [],
            basicParams: {
            },//基础运行数据传参
            basicApi: {
                url: "/api/system/dictionary/type/BASE_DATA",
                filter: 'cddValue',
            },
            basicProps: {
                children: "children",
                label: "name",
                isLeaf: 'leaf',//是否为叶子节点
                id: 'cddValue',
            },
            basicData: [],
            treeShowProps: {
                children: "children",
                label: "title",
                isLeaf: 'leaf',//是否为叶子节点
                id: 'id',
            },
            defaultProperty:{
                baseId: '0',
                    pidName: 'parentId',
                    childName: 'children',
                    format: undefined,
            }
        }
    },
    created() {
    },
    methods: {
        showWebChange(val: any) {
            this.showWeb = val
        },
        showAppChange(val: any) {
            this.showApp = val
        },
        //下一步
        nextSteps() {
            this.stepsIndex += 1
        },
        //获取组数据
        getGroupData(data: any) {
            this.groupData = data.map((item: any) => item.id)
        },
        //获取岗位数据
        getPostData(data: any) {
            this.postData = data.map((item: any) => item.id)
        },
        //获取角色数据
        getRoleData(data: any) {
            this.roleData = data.map((item: any) => item.id)
        },
        //获取部门数据
        getDeptData(data: any) {
            this.deptData = data.map((item: any) => item.id)
        },
        //获取web端菜单数据
        getWebMenuData(data: any) {
            this.webData = data
        },
        //获取移动端菜单数据
        getAppMenuData(data: any) {
            this.appData = data
        },
        //获取基础运行数据
        getBasicData(data: any) {
            this.basicData = data.map((item: any) => item.id)
        },
        //初始化提交
        initiaSubmit() {
            if (this.submitBtn) {
                this.$message.warning("请勿重复提交")
                return false
            }
            let menuJsons: any = []
            menuJsons.push(...this.webData, ...this.appData)
            let params: any = {
                "id": this.$route.query.id,
                "username": this.formData.username,//用户名
                "password": this.formData.password,//密码
                "menuJsons": menuJsons,//菜单，web和app进行合并
                "initJson": {
                    // "GROUP":this.groupData,//分组id列表
                    // "POSITION":this.postData,//岗位id列表
                    "DEPT": this.deptData,
                    "ROLE": this.roleData,//角色id列表
                    "BASE_DATA": this.basicData,//基础数据id
                }
            }
            this.submitBtn = true
            REQ.postUrlOp( params, `/api/system/app/init/${this.$route.query.id}`).then((res: any) => {
                if (res.code == 0) {
                    this.$message.success("初始化成功")
                    this.success()
                } else {
                    this.$message.error(res.msg)
                }
                this.submitBtn = false
            }).catch((err: any) => {
                this.$message.error(err)
                this.submitBtn = false
            })
        },
        success() {
            this.initiaClose();
        },
        initiaClose() {
            this.$router.go(-1)
            // this.$router.push({
            //     name:"app-index"
            // })
        },
    }
}
</script>
<script setup lang="ts">
</script>
<style lang="less" scoped>
.appIndexInitialize {
    background: #ffffff;
    padding: 24px;
    box-shadow: 0 8px 30px rgba(9, 10, 26, 0.1);
    border-radius: 30px;
    height: calc(100vh - 70px);
    overflow-y: auto;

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

        //输入框样式
        :deep(.el-input) {

            // line-height: 30px;
            .el-input__inner {
                height: 30px;
            }

            //清空图标样式
            .el-input__icon {
                line-height: 30px;
            }
        }

        //输入框禁用后颜色
        // :deep(.is-disabled .el-input__inner) {
        //     background-color: #FFFFFF;
        // }

        //选择框样式
        :deep(.el-select) {
            width: 100%;

            .el-input__inner {
                height: 30px;
                line-height: 30px;
                // width: 266.67px;
            }

            .el-input__suffix {
                .el-input__suffix-inner {
                    .el-select__caret {
                        line-height: 30px;
                    }
                }
            }
        }
    }

    .button {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 24px;

        :deep(.el-button--small) {
            padding: 8px 16px;
        }
    }
}
</style>