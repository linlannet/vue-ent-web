<template>
    <div class="div-content" v-if="pageData">
        <div class="page-left" v-if="pageData.showLeftTree">
            <div class="title">
                <h2>{{ pageData.pageTitle }}</h2>
            </div>
            <el-scrollbar style="width: 100%;" tag="div" max-height="calc(100vh - 145px)">
                <wiocTree :api-url="pageData.treeApiUrl" :treeParams="pageData.treeApiParams" lazy
                    :search-able="pageData.treeSearchAble" @node-click="nodeClick" @getInitiaData="handleGetInitiaData">
                </wiocTree>
            </el-scrollbar>
        </div>
        <div class="page-right" :style="`width:${pageData.showLeftTree ? 'calc(100% - 237px)' : '100%'}`">
            <listTop style="margin-bottom: 10px;"
                :title="`${pageData.showLeftTree ? pageData.pageSubTitle : pageData.pageTitle}`" :showMore="true"
                :showAdd="false" @search="search" :show-filter="!!pageData?.tableFilterConfig?.showFilter"
                @filter-search="isShowDrawer = true" :placeholder="pageData?.placeholder">
                <template #btnGroup>
                    <pageBtnGroup :page-data="pageData" :selected-arr="selectedArr" :wioc-table-ref="wiocTableRef"
                        :route="route" @import-result="handleImportResult" @handle-click="groupBtnClick"
                        :router="router">
                    </pageBtnGroup>
                </template>
            </listTop>
            <wiocTable ref="wiocTableRef" :columns="pageData.tableColumns" @selection-change="selectionChange"
                :table-list="pageData.tableList" :dynamicData="pageData.tableDynamicData"
                :privateParams="pageData.tableApiParams" :apiParams="{ url: pageData.tableApiUrl }"
                :filterParams="pageData.tableFilterParams" :show-operation="pageData.tableShowOperation"
                :show-selection="pageData.tableShowSelection" :show-view="pageData.tableShowView"
                :operation-with="pageData.tableOperationWith || 132" :show-edit="pageData.tableShowEdit"
                :show-del="pageData.tableShowDel" :view-btn-name="pageData.tableBtnView"
                :edit-btn-name="pageData.tableBtnEdit" :del-btn-name="pageData.tableBtnDel" @view="handleView"
                :pageMixins="mixins" @edit="handleEdit" @del="handleDel">
                <!--自定义表头-->
                <template #[`header${i.prop}`]
                    v-for="(i, index) in pageData.tableColumns.filter((v: any) => v.useHeaderSlot === true)"
                    :key="index">
                    <tableSelfHeader :head-item="i" :route="route"></tableSelfHeader>
                </template>
                <!--自定义列-->
                <template v-slot:[i.prop]="scope"
                    v-for="(i, index) in pageData.tableColumns.filter((v: any) => v.useSlot === true)" :key="index">
                    <tableSelfColumn :scope="scope" :column-item="i" :route="route"></tableSelfColumn>
                </template>
                <!-- 表格操作按钮 -->
                <template #operation="{ scope }" v-if="pageData.tableOperation && pageData.tableOperation.length > 0">
                    <tableOptions :page-data="pageData" :scope="scope" :selected-arr="selectedArr"
                        :wioc-table-ref="wiocTableRef" :route="router" :router="router" :mixins="mixins"
                        @handle-click="optionsBtnClick">
                    </tableOptions>
                </template>
            </wiocTable>
        </div>
        <!-- 筛选-->
        <baseDrawerFilter ref="filterDrawerRef" :form-config="filterConfigArr" v-model:isVisiable="isShowDrawer"
            @filterChange="filterChange" @reset="filterReset">
        </baseDrawerFilter>
        <!-- 页面内组件 isVisible一般情况下用来控制显隐-->
        <div v-for="(comItem, index) in pageComponents" :key="index">
            <component v-if="comItem && pageData[pageData.pageComponents[index].visiableKey]" :is="comItem"
                v-model:isVisible="pageData[pageData.pageComponents[index].visiableKey]"
                :componentsProps="{ pageData: pageData, selectedArr: selectedArr, ...pageData.pageComponents[index].othersAttr }"
                @close="componentCloseOrRefresh(index)" @refresh="componentCloseOrRefresh(index)">
            </component>
        </div>
    </div>
</template>

<script setup lang="ts">
import loadAllModules from '../../generic-page/mixins/index'
import REQ from '@/api/req'
import { defineAsyncComponent, markRaw, ref, watchEffect } from 'vue'
import { ElMessage } from 'element-plus'
import { toDelete } from '../../../utils/index'
import { useRouter, useRoute } from 'vue-router'
import baseDrawerFilter from '../../generic-page/tableList/baseDrawer-filter.vue'
import wiocTree from '../../../components/generic-components/tree.vue'
import listTop from '../../../components/block/listTop.vue'
import wiocTable from '../../../components/generic-components/indexCopy.vue'
import tableOptions from '../../../components/generic-components/tableOptions.vue'
import pageBtnGroup from '../../../components/generic-components/pageBtnGroup.vue'
import tableSelfHeader from '../../../components/generic-components/tableSelfHeader.vue'
import tableSelfColumn from '../../../components/generic-components/tableSelfColumn.vue';
import { useUserStore } from '@/modules/front-base/store'
const memberUserInfo = useUserStore().userInfo.memberUserInfo
const route = useRoute()
const wiocTableRef = ref()
const filterDrawerRef = ref()
const router = useRouter()
let mixins: any = ref(null)
const loadMixins = () => {
    if (route?.params?.name) {
        loadAllModules(route.params.name as string).then((result) => {
            mixins.value = result
        })
    }
}
// defineOptions({
//     mixins:[mixins]
// })
let pageData = ref<any>(null)
let formData = ref<any>(null)
let selectedArr = ref([])
let isShowDrawer = ref(false)
let filterConfigArr = ref<any>([])//类型：输入框 选择框 单选 时间日期 时间段
let originalTableFilterParams = ref<any>(null)
let pageComponents = ref<any>([])
const emits = defineEmits(['getData'])
//搜索
const search = function (val: string) {
    //关键字搜索对应字段取nameFilterKeyName默认为q
    pageData.value.tableFilterParams[pageData.value.nameFilterKeyName || "q"] = val//
    wiocTableRef.value.init()
}
//编辑
const handleEdit = function (val: any) {
    if (pageData.value.editRouteName) {
        let queryData: any = {
            id: val.row.id,
            pageType: 'edit'
        }
        if (pageData.value.extendsObj && pageData.value.extendsObj.addQueryData) queryData = { ...queryData, ...pageData.value.extendsObj.addQueryData }
        if (pageData.value.queryWithData) queryData.rowData = encodeURIComponent(JSON.stringify(val.row))
        if (pageData.value.viewRouteName == 'genericPage-universalOperate') {
            if (route.name == 'generic-page-tableList-universalTablePage' || route.name == 'generic-page-json-edit') {

                queryData.jsonName = route.params.name
            } else {
                queryData.menuId = route.query.menuId
                if (route.query.modelId) queryData.modelId = route.query.modelId
            }
        }
        router.push({
            name: pageData.value.editRouteName,
            query: queryData
        })
    } else {
        ElMessage({ type: 'info', message: '功能正在开发中！', })
    }
}
//查看
const handleView = function (val: any) {
    if (pageData.value.viewRouteName) {
        let queryData: any = {
            id: val.row.id,
            pageType: 'view'
        }
        if (pageData.value.extendsObj && pageData.value.extendsObj.addQueryData) queryData = { ...queryData, ...pageData.value.extendsObj.addQueryData }
        if (pageData.value.queryWithData) queryData.rowData = encodeURIComponent(JSON.stringify(val.row))
        if (pageData.value.viewRouteName == 'genericPage-universalOperate') {
            if (route.name == 'generic-page-tableList-universalTablePage' || route.name == 'generic-page-json-edit') {
                queryData.jsonName = route.params.name
            } else {
                queryData.menuId = route.query.menuId
                if (route.query.modelId) queryData.modelId = route.query.modelId
            }
        }
        router.push({
            name: pageData.value.viewRouteName,
            query: queryData
        })
    } else {
        ElMessage({ type: 'info', message: '功能正在开发中！', })
    }
}
//行删除
const handleDel = (val: any) => {
    toDelete(pageData.value.delApiUrl, pageData.value.delApiParams, [val.row.id], () => { wiocTableRef.value.init() })
}
//多选删除
const handleMoreDel = () => {
    toDelete(pageData.value.delApiUrl, pageData.value.delApiParams, selectedArr.value.map((item: any) => item.id), () => { wiocTableRef.value.init() })
}
//新增跳转
const handleAdd = () => {
    if (pageData.value.editRouteName) {
        let addRouteObj: any = {
            name: pageData.value.editRouteName,
            query: {
                pageType: 'add'
            }
        }
        if (pageData.value.showLeftTree) {//是否添加左侧树数据
            addRouteObj.query = {
                ...(addRouteObj.query || {}), ...pageData.value.currNode
            }
        }
        if (pageData.value.extendsObj && pageData.value.extendsObj.addQueryData) {//添加添加额外参数
            addRouteObj.query = {
                ...(addRouteObj.query || {}), ...pageData.value.extendsObj.addQueryData
            }
        }
        if (pageData.value.editRouteName == 'genericPage-universalOperate') {
            if (route.name == 'generic-page-tableList-universalTablePage' || route.name == 'generic-page-json-edit') {
                addRouteObj.query = {
                    ...(addRouteObj.query || {}), jsonName: route.params.name
                }
            } else {
                addRouteObj.query = {
                    ...(addRouteObj.query || {}), menuId: route.query.menuId
                }
                if (route.query.modelId) addRouteObj.query.modelId = route.query.modelId
            }
        }
        router.push(addRouteObj)
    } else {
        ElMessage({ type: 'info', message: '功能正在开发中！', })
    }
}
//多选
const selectionChange = (arr: any) => {
    selectedArr.value = arr
}
//筛选确认
const filterChange = (val: any) => {
    isShowDrawer.value = false
    pageData.value.tableFilterParams = { ...originalTableFilterParams.value, ...val }
}
//筛选重置
const filterReset = () => {
    pageData.value.tableFilterParams = { ...originalTableFilterParams.value }//{ q: pageData.value.tableFilterParams.q }//存在bug
}
//获取左侧树根节点数据(pageData中initiaData属性)
const handleGetInitiaData = (val: any) => {
    pageData.value.initiaData = val
    pageData.value.initiaData.areatypeId = val.searchCode
}
//树结点点击事件(pageData中currNode属性)
const nodeClick = function (data: any, nodePath: any) {
    pageData.value.currNode = data//当前点击的树节点
    pageData.value.tableApiParams = {
        ...pageData.value.tableApiParams,
        [pageData.value.treeTableProperty || 'parentId']: data.id
    }
}
//mixins中动态方法调用
const handleTrendsMethods = (funcName: string, ...params: any[]) => {
    if (funcName === 'handleAdd') {
        handleAdd()
    } else if (funcName === 'handleDel') {
        handleDel({ row: params[0] })
    } else if (funcName === 'handleMoreDel') {
        handleMoreDel()
    } else if (funcName === 'handleView') {
        handleView({ row: params[0] })
    } else if (funcName === 'handleEdit') {
        handleEdit({ row: params[0] })
    } else {
        if (mixins.value) mixins.value.default.methods[funcName].apply(null, params)
    }
}
//表格操作按钮触发方法
const optionsBtnClick = (functionName: any, row: any, pageData: any, selectedArr: any, wiocTableRef: any, route: any, router: any) => {
    handleTrendsMethods(functionName, row, pageData, selectedArr, wiocTableRef, route, router)
}
//导入按钮导入结果
const handleImportResult = (response: any) => {
    if (response.code == 0) {
        ElMessage.success(response.msg || "导入数据成功！")
    } else {
        ElMessage.error(response.msg || "导入数据失败！")
    }
    pageData.value = null
    selectedArr.value = []
    originalTableFilterParams.value = null
    pageComponents.value = []
    init()
}

//页面按钮组触发方法
const groupBtnClick = (functionName: any, pageData: any, selectedArr: any, wiocTableRef: any, route: any, router: any) => {
    handleTrendsMethods(functionName, pageData, selectedArr, wiocTableRef, route, router)
}
//加载页面组件
const loadComponents = (path: string) => {
    const modules = import.meta.glob('../../../components/*/*/*/*.vue')//组件存放位置要与此保持否则报错
    const link: any = modules[path]
    pageComponents.value.push(markRaw(defineAsyncComponent(link)))
}
//页面组件close/refresh监听
const componentCloseOrRefresh = (index: any) => {
    pageData.value[pageData.value.pageComponents[index].visiableKey] = false
    wiocTableRef.value.init()
}
//页面数据赋值
const setData = function (jsonObj: any) {
    formData.value = jsonObj.formData || null
    pageData.value = jsonObj.pageData
    emits('getData', pageData.value, formData.value)
    //扩展：列表参数信息设置
    if (pageData.value.extendsObj.useMemberUserInfo) {
        try {
            Object.entries(pageData.value.extendsObj.useMemberUserInfo).forEach((item: any) => {
                pageData.value.tableApiParams[item[0]] = memberUserInfo[item[1]]
            });
        } catch (error) {
            ElMessage.warning("useMemberUserInfo信息配置错误！")
        }
    }
    if (pageData.value.extendsObj.useDefaultUserRole) {
        let defaultUserRole: any = {}
        try {//获取defaultUserRole信息
            if (sessionStorage.getItem('defaultUserRole')) {
                defaultUserRole = JSON.parse(sessionStorage.getItem('defaultUserRole') || "{}")
            } else if (sessionStorage.getItem('WorkUser')) {
                defaultUserRole = JSON.parse(sessionStorage.getItem('WorkUser') || "{}").defaultUserRole
            }
        } catch (error) {
            defaultUserRole = {}
        }
        try {
            Object.entries(pageData.value.extendsObj.useDefaultUserRole).forEach((item: any) => {
                pageData.value.tableApiParams[item[0]] = defaultUserRole[item[1]]
            });
        } catch (error) {
            ElMessage.warning("useDefaultUserRole信息配置错误！")
        }
    }
    originalTableFilterParams.value = jsonObj.pageData.tableFilterParams
    filterConfigArr.value = (jsonObj.pageData?.tableFilterConfig?.configArr || []).filter((item: any) => item.label && item.field)//赋值以及过滤空{}
    //页面内组件
    if (pageData.value.pageComponents && pageData.value.pageComponents.length > 0) {
        pageData.value.pageComponents.forEach((v: any) => {
            if (v.name && v.path && v.visiableKey) {
                v.othersAttr = {}//组件其他的属性
                pageData.value[v.visiableKey] = false
                loadComponents(v.path)
            }
        })
    }
    setTimeout(() => {
        if (filterDrawerRef.value) filterDrawerRef.value.setDefaultValue()//手动调用一次
    }, 100);
}
//页面初始化
const init = () => {
    //区分是否为菜单配置的通用列表
    if (route.query.type || route.name == 'generic-page-json-edit') {
        fetch(`./data/${route.query.type}.json`).then((response) => response.json()).then((res) => {
            setData(res)
        }).catch((err: any) => {
            // router.push('/home/building')
        })
    } else {
        REQ.getUrlEntry(null, `api/admin/menu/${route.query.menuId}`).then((res: any) => {
            if (res.code == 0) {
                const jsonData = JSON.parse(res.data.listJson || "{}")
                if (jsonData && jsonData.pageData) {
                    setData(jsonData)
                } else {
                    // ElMessage.warning('菜单配置JSON数据有误！')
                    if (route.query.modelId) {
                        REQ.getUrlEntry(null, `api/tool/gen/preview/model/${route.query.modelId}`).then((res2: any) => {
                            const jsonData2 = JSON.parse(res2.data["vm/vue/json/dataModel.json.vm"] || "{}")
                            if (jsonData2 && jsonData2.pageData) {
                                setData(jsonData2)
                            } else {
                                ElMessage.warning('模型JSON配置错误！')
                            }
                        })
                    } else {
                        fetch(`./data/model-base.json`).then((response) => response.json()).then((res) => {
                            setData(res)
                        })
                    }
                }
            } else {
                ElMessage.error(res.msg)
            }
        }).catch((err: any) => {
            ElMessage.warning('获取菜单配置JSON数据失败,请检查网络！')
        })
    }
}
watchEffect(() => {
    if (route.query.type || route.query.menuId) {
        loadMixins()
        pageData.value = null
        selectedArr.value = []
        originalTableFilterParams.value = null
        pageComponents.value = []
        init()
    }
})
defineExpose({
    setData,
    formData,
    pageData,
    search
})
</script>

<style lang="less" scoped>
.div-content {
    display: flex;
    align-items: flex-start;
    padding: 13px 0;
    box-sizing: border-box;
    min-height: calc(100vh - 145px);
    background-color: #ffffff;

    .page-left {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        align-items: center;
        padding: 0px 10px;
        width: 237px;
        height: calc(100vh - 145px);
        background: #FFFFFF;
        border-right: 1px solid #DCDFE6;
        max-height: calc(100vh - 145px);
        overflow: auto;
        flex-shrink: 0;

        .title {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 13px 0 9px 0;

            h2 {
                font-family: 'PingFang SC';
                font-style: normal;
                font-weight: 600;
                font-size: 18px;
                line-height: 26px;
                text-align: center;
                color: #333333;
            }

            img {
                width: 19.26px;
            }
        }
    }

    .page-right {
        width: calc(100% - 237px);
        min-width: 700px;
        height: calc(100vh - 145px);
        padding: 0 15px;
        box-sizing: border-box;
    }
}
</style>
