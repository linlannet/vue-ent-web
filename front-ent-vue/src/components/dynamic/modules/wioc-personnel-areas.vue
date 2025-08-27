<template>
    <section class="wioc-personnel-areas">
        <el-input @click.native="areasChnage" :placeholder="placeholder" style="width: 100%" :disabled="disabled"
            :size="size" v-model="personnelAreas"></el-input>
        <el-dialog :title="'参与人员范围'" custom-class="personnelAreasDialog" :append-to-body="false" :close-on-click-modal="false" v-model="isVisible" destroy-on-close width="355px"
            top="10vh">
            <div class="select">
                <el-input  placeholder="请输入" v-model="filterTextAreas"
                clearable style="margin-right:8px;"></el-input>
                <el-button type="primary"  @click="searchAreas">查询</el-button>
            </div>
            <el-tree
                class="tree"
                :class="areasSingle ? 'singleCheckT' : ''"
                highlight-current
                :load="areasLoad"
                :lazy="false"
                node-key="id"
                :data="areasTreeData"
                :ref="refNameArea"
                :props="defaultProps"
                :check-strictly="checkStrictly"
                :expand-on-click-node="false"
                :default-expand-all="defaultExpandAll"
                :default-expanded-keys="expandDefault"
                :show-checkbox="showAreasCheckbox"
                :filter-node-method="filterNode"
                @node-click="handleNodeClick"
                @check="handleCheck">
                <template v-slot="{ node, data }">
                    <div class="custom-tree-node">
                        <div class="treeLabel">
                            <div>{{ node.label }}</div>
                            <div class="selectBtn" @click="chooseData(node,data)" v-if="showSelect(data) && node.checked">请选择</div>
                        </div>
                    </div>
                </template>
                
            </el-tree>
            <div class="organ">
                <div>本级党组织:{{this.formData.organName || '无'}}</div>
                <div class="selectBtn" @click="selectOrgan">选择党组织</div>
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button  @click="handleCancel">取 消</el-button>
                    <el-button  type="primary" @click="handleSubmit">提 交</el-button>
                </div>
            </template>
        </el-dialog>
        <!-- <bingOrgan v-if="showBindOrganDialog" :wlType="wlType" :title="'选择党组织'" :showTypeFilter="false" :singleCheck="true" 
        :dialogVisible="showBindOrganDialog" @cancel="showBindOrganDialog=false" @submit="bindOrganSubmit"></bingOrgan> -->
        <el-dialog custom-class="personnelAreasDialog" :title="title" :append-to-body="false" :close-on-click-modal="false" v-model="selectVisible" destroy-on-close width="355px" top="10vh">
            <div class="select">
                <el-input  placeholder="请输入" v-model="key"
                clearable style="margin-right:8px;"></el-input>
                <el-button type="primary"  @click="searchSelect">查询</el-button>
            </div>
            <el-tree
                v-loading="selectLoading"
                class="tree"
                :class="selectSingle ? 'singleCheckT' : ''"
                style="min-height:75%"
                highlight-current
                node-key="id"
                :data="selectTreeData"
                :ref="refNameSelect"
                :props="selectProps"
                :check-strictly="checkStrictly"
                :expand-on-click-node="false"
                :default-expand-all="false"
                :show-checkbox="true"
                :filter-node-method="filterSelect"
                @node-click="selectNodeClick"
                @check="selectCheck"
                @check-change="selectChange">
            </el-tree>
            <div class="pageBox" style="text-align:center;margin-top: 20px" v-if="selectValue.forObject != '24'">
                <el-pagination
                    @size-change="sizeChangeHandle"
                    @current-change="currentChangeHandle"
                    :current-page="pageIndex"
                    :page-size="pageSize"
                    :total="total"
                    layout="total,  prev, pager, next">
                </el-pagination>
            </div>
            <template #footer>
                <div class="dialog-footer">
                    <el-button  @click="selectCancel">取 消</el-button>
                    <el-button  type="primary" @click="selectSubmit">提 交</el-button>
                </div>
            </template>
        </el-dialog>
    </section>
</template>
<script>
import API from '@/modules/front-base/api/index'
import REQ from '@/api/req'
// import bingOrgan from '../../dialog/bind-organ.vue'
export default {
    name: "wioc-personnel-areas",
    // components:{
    //     bingOrgan,//绑定党组织
    // },
    props: {
        placeholder: {
            type: String,
            default: "请选择"
        },
        disabled: {
            type: Boolean,
            default: false
        },
        modelValue: {
            default:"",
            // type:Object,
            // default:()=> {
            //     return {
            //         forObject:"",//类型字典值
            //         rangeRule:"",//对应的人员id,所选党组织id + 岗/组id值，用','隔开
            //     }
            // }
        },//没能绑定对象，所以，在提交的时候进行了处理。
        size: {
            type: String,
            default: ""
        },
        showAreasCheckbox: {//设置可选
            type: Boolean,
            default: true,
        },
    },
    data() {
        return {
            personnelAreas: "",

            isVisible: false,//人员范围选择弹框
            filterTextAreas:'',//搜索字段
            defaultProps: {
                children: "child",
                label: "name",
                isLeaf: 'leaf'
            },
            refNameArea:'areasTree',//ref
            checkStrictly:true,//在显示复选框的情况下，是否严格的遵循父子不互相关联
            currenNode:null,//当前选中节点
            expandDefault: [],//默认展开节点
            defaultExpandAll:true,//默认展开所有节点
            areasSingle:true,//是否单选
            areasTreeData:[],//参与人员范围，树数据
            areasList:[],//选取类型，list类型，用于回显
            formData:{
                organName:"",//党组织
                organId:"",//党组织organId
                id:'',//党组织id
            },//所选数据
            selectValue:{
                forObject:"",//类型字典值
                rangeRule:"",//对应的人员id,所选党组织id + 岗/组id值，用','隔开
            },

            showBindOrganDialog:false,//绑定党组织
            wlType:"JCDZZ",

            title:"选限定人员",
            selectVisible:false,
            selectProps: {
                children: "child",
                label: "name",
                isLeaf: 'leaf'
            },
            selectSingle:false,//选择树是否单选
            refNameSelect:"selectTree",
            selectTreeData:[],//选择树数据
            pageIndex: 1,//第几页
            pageSize: 10,//页条数
            total: 0,//总条数
            key:"",//关键字查询
            selectLoading:false,
            selectedArr: [],//树选择数据
        }
    },
    created() {
        this.areasLoad();//获取参与人员范围数据
        this.getAreasList()
    },
    watch: {
        selectValue:{
            handler(val, oldval) {
                this.$emit("update:modelValue", val);
            },
            deep:true
        }
    },
    methods: {
        
        //选择参与人员范围
        areasChnage() {
            this.isVisible = true
        },
        //人员范围搜索
        searchAreas(){
            this.$refs[this.refNameArea].filter(this.filterTextAreas);
        },
        //人员范围筛选
        filterNode(value, data) {
            if (!value) return true;
            return data[this.defaultProps.label].indexOf(value) !== -1;
        },
        handleCancel(){
            this.isVisible = false
        },
        handleSubmit(){
            if(!this.selectValue.forObject){
                this.$message.warning("请选择参与人员范围")
                return false
            }
            else if(this.selectValue.forObject == '20'){
                this.$message.warning("请选择本级党支部参与人员范围")
                return false
            }
            else if((this.selectValue.forObject == '21' || this.selectValue.forObject == '22' || this.selectValue.forObject == '23' || this.selectValue.forObject == '24') && !this.formData.id){
                this.$message.warning("请选择本级党组织")
                return false
            }
            if(this.selectValue.forObject == '21'){
                this.selectValue.rangeRule = this.formData.id
            }
            if(this.selectValue.forObject == '10' || this.selectValue.forObject == '30'){
                //全部公开，本级及下级公开
                this.selectValue.rangeRule = ''
            }
            this.isVisible = false
        },
        //树节点点击
        handleNodeClick(data,node) {
            this.currenNode = node
            this.resolve = []
        },
        //树 节点选中 单选
        handleCheck(curr, allData) {
            this.selectValue.forObject = curr.value
            this.personnelAreas = curr.name
            if(this.areasSingle){
                this.$refs[this.refNameArea].setCheckedNodes([curr]);
            }
        },
        //数据选取
        chooseData(node,data){
            if(!this.formData.id ){
                this.$message.warning('请先选择对应的党组织')
                return false
            }
            this.selectVisible = true
            this.selectedArr = []//避免，人员，组，岗id串
            if(data.value == '22'){
                this.selectProps.label = 'idName'
                this.selectSingle = false //是否单选
                this.getPersonnelData();//获取人员数据
            }else if(data.value == '23'){
                this.selectProps.label = 'name'
                this.selectSingle = true //是否单选
                this.getGroupData();//获取组
            }else if(data.value == '24'){
                this.selectProps.label = 'label'
                this.selectSingle = true //是否单选
                this.getPostData();//获取岗
            }else if(data.value == '21'){
                this.selectValue.rangeRule = this.formData.id
            }
        },
        //根据value配置选择文字显隐
        showSelect(data){
            if( data.value == '22' || data.value == '23' || data.value == '24'){
                return true
            }else {
                return false
            }
            
        },
        //选择党组织
        selectOrgan(){
            this.showBindOrganDialog = true
        },
        //添加党组织
        bindOrganSubmit(val){
            if(val && val.length == 0){
                this.$message.warning('请选择党组织')
                return false
            }else {
                this.formData.organName = val[0].label
                this.formData.organId = val[0].organId
                this.formData.id = val[0].id
                this.showBindOrganDialog = false
            }
        },
        //搜索
        searchSelect(){
            if(this.selectValue.forObject == '22'){
                this.getPersonnelData();//获取人员数据
            }else if(this.selectValue.forObject == '23'){
                this.getGroupData();//获取组
            }else if(this.selectValue.forObject == '24'){
                // this.getPostData();//获取岗
                this.$refs[this.refNameSelect].filter(this.key);
            }
        },
        //岗位筛选（一次性返回数据）
        filterSelect(value, data) {
            if (!value) return true;
            return data[this.selectProps.label].indexOf(value) !== -1;
        },
        //选择弹框取消
        selectCancel(){
            this.selectVisible = false
        },
        //选择弹框提交
        selectSubmit(){
            this.selectValue.rangeRule = ''
            if(this.selectValue.forObject == '22'){
                //人员
                let ids = []
                ids = this.selectedArr.map(item=>item.userId)
                this.selectValue.rangeRule = ids.join(',')
                if(!this.selectValue.rangeRule){
                    this.$message.warning("请选择限定人员")
                    return false
                }
            }else if(this.selectValue.forObject == '23'){
                //组
                this.selectValue.rangeRule = this.selectedArr[0] && this.selectedArr[0].id != '' ? this.formData.id + ';' + this.selectedArr[0].id : ''
                if(!this.selectValue.rangeRule){
                    this.$message.warning("请选择限定组")
                    return false
                }
            }else if(this.selectValue.forObject == '24'){
                //岗
                this.selectValue.rangeRule = this.selectedArr[0] && this.selectedArr[0].id != '' ? this.formData.id + ';' + this.selectedArr[0].id : ''
                if(!this.selectValue.rangeRule){
                    this.$message.warning("请选择限定岗位")
                    return false
                }
            }
            this.selectVisible = false
        },
        //点击树选择
        selectNodeClick(){

        },
        //选择框
        selectCheck(curr, allData){
            if(this.selectSingle){
                this.$refs[this.refNameSelect].setCheckedNodes([curr]);
            }
        },
        //获取选中数据
        selectChange(){
            this.selectedArr = this.$refs[this.refNameSelect].getCheckedNodes()
        },
        //树数据获取
        areasLoad(){
            let params = {
                servCode:"3103",
                typeCode:"CMS_RYFW",
                dataType:"tree",
            }
            API.sas.getMemberEntry(params).then(res=>{
                if(res.code == 0){
                    this.areasTreeData = res.data
                }else{
                    this.$message.error(res.msg)
                }
            }).catch(err=>{
                this.$message.error(err)
            })
        },
        //选取类型list
        getAreasList(){
            let params = {
                servCode: "20124",
                typeCode: "CMS_RYFW",
            };
            API.bcs.getMemberEntry(params).then((res) => {
            if (res.code == 0 && res.data) {
                this.areasList = res.data.map((item) => {
                    return {
                        name: item.name,
                        value: item.cddValue
                    };
                });
                if(this.modelValue && this.modelValue != ''){
                    this.areasList.forEach(item=>{
                        if(this.modelValue == item.value){
                            this.personnelAreas = item.name
                        }
                    })
                }
            }
            });
        },
        //获取人员数据
        getPersonnelData(){
            let params = {
                servCode:"29250",
                organwId:this.formData.id,
                toPmType:'PARTY',//党员类型
                q:this.key,
                page:this.pageIndex,
                limit:this.pageSize,
            }
            this.selectLoading = true
            REQ.getGdqV3Entry(params).then(res=>{
                if(res.code == 0){
                    this.selectTreeData = res.data.list
                }else {
                    this.$message.error(res.msg)
                }
                this.selectLoading = false
                this.total = res.data.totalCount
            }).catch(err=>{
                this.$message.error(err)
                this.selectLoading = false
            })
        },
        //获取组
        getGroupData(){
            let params = {
                servCode:"20055",
                q:this.key,
                page:this.pageIndex,
                limit:this.pageSize,
            }
            this.selectLoading = true
            API.manage.getMemberEntry(params).then(res=>{
                if(res.code == 0){
                    this.selectTreeData = res.data.list
                }else {
                    this.$message.error(res.msg)
                }
                this.selectLoading = false
                this.total = res.data.totalCount
            }).catch(err=>{
                this.$message.error(err)
                this.selectLoading = false
            })
        },
        //获取岗
        getPostData(){
            let params = {
                servCode:"24280",
                // q:this.key,
                // page:this.pageIndex,
                // limit:this.pageSize,
                type:'ALL_POSITION'
            }
            this.selectLoading = true
            REQ.getUrlEntry(params, '/api/app/member/sas/V3/entry').then(res=>{
                if(res.code == 0){
                    this.selectTreeData = res.data
                }else {
                    this.$message.error(res.msg)
                }
                this.selectLoading = false
                // this.total = res.data.totalCount
            }).catch(err=>{
                this.$message.error(err)
                this.selectLoading = false
            })
        },
        //一页多少条
        sizeChangeHandle(val) {
            this.pageSize = val;
            this.pageIndex = 1;
            this.searchSelect()
        },
        //分页跳转
        currentChangeHandle(val) {
            this.pageIndex = val;
            this.searchSelect()
        },
    }
}
</script>
<style lang="less" scoped>
.wioc-personnel-areas {
    .select{
        display: flex;
        align-items: center;
    }
    //弹框样式
    :deep(.el-dialog.personnelAreasDialog){
        border-radius: 16px;
        box-shadow: 0px 6px 16px rgba(0, 0, 0, 0.08), 0px 9px 28px rgba(0, 0, 0, 0.05), 0px 12px 48px rgba(0, 0, 0, 0.03);

        //头部标题样式
        .el-dialog__header {
            // padding: 0px;
            // padding: 24px 24px 0px 24px;
            border-bottom: 1px solid #E6E6E6;
        }

        //中部内容样式
        .el-dialog__body {
            // border-radius: 16px;
            // padding: 0px 0px 0px 0px;
            padding: 16px;
            background: #F9F9F9;
            overflow: auto;
            height: 60vh;
            background: #FFFFFF;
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

        //底部按钮样式
        .el-dialog__footer {
            padding: 24px 24px 16px 24px;
            border-top: 1px solid #E6E6E6;
        }
    }
    //树，单选
    :deep(.singleCheckT){
        .el-tree-node{
            .el-tree-node__content{
                .el-checkbox{
                    .el-checkbox__input{
                        .el-checkbox__inner{
                            border-radius: 10px;
                        }
                    }
                }
            }
        }
    }
    //文本样式
    .custom-tree-node {
        display: flex;
        align-items: center;
        width: 100%;
        .treeLabel {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-weight: 400;
            font-size: 14px;
            line-height: 100%;
            color: #333333;
            width: 100%;
            .selectBtn{
                color: #1AA1FF;
            }
        }
    }
    //底部党组织展示样式
    .organ{
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 400;
        font-size: 14px;
        line-height: 100%;
        color: #333333;
        margin-top: 16px;
        .selectBtn{
            color: #1AA1FF;
            cursor:pointer;
        }
    }
}
</style>