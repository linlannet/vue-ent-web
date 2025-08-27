<template>
    <section class="inofo">
        <div v-loading="loading">
            <editTop :title="'查看'" :showBtn="false" :useCancel="true" @cancel="cancel"></editTop>
            <div class="basicsInformation">
                <div class="line radioYs">
                    <div class="title radioZs">类型编码 </div>
                    <div class="text2 ">
                        {{ formData.id || '--' }}
                    </div>
                    <div class="title">类型名称 </div>
                    <div class="text2 radioYs">
                      {{ formData.name || '--' }}
                    </div>
                </div>
                <div class="line">
                    <div class="title">类型简称 </div>
                    <div class="text2 ">
                        {{ formData.sname || '--' }}
                    </div>
                    <div class="title">创建时间 </div>
                    <div class="text2 ">
                        {{ formData.createTime || '--' }}
                    </div>
                </div>
                <div class="line">
                    <div class="title">排序 </div>
                    <div class="text1 ">
                        {{ formData.priority || '--' }}
                    </div>
                </div>
                <div class="line">
                    <div class="title radioZx"> 备注</div>
                    <div class="text1 radioYx" >
                        {{formData.description || '--'}}
                        
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<script>
import REQ from '@/api/req'
import editTop from '../../../components/block/editTop.vue'
export default {
    name: "righttypeInfo",
    components: { editTop },
    props: {
        dialogVisible: {
            type: Boolean,
            default: false,
        },
        dataId: {
            type: String,
            default:''
        }
    },
    data() {
        return {
            formData: "",
            editTitle: "查看",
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
        this.getFormData()
    },
    methods: {
        getFormData() {
            this.loading = true;
            REQ.getUrlEntry({},"/api/system/righttype/" + this.dataId).then(res => {
                if (res.code == 0) {
                    this.formData = res.data
                    
                    this.loading = false
                } else {
                    this.$message.error(res.msg)
                }

            })
        },
      
       
        cancel() {
            this.$emit("cancel", false);
        },
     
    },
}
</script>
<style lang="scss" scoped>
.inofo{width: 100%;}
.basicsInformation {
    border: 1px solid #F4F4F4;
    border-radius: 16px;
    .line {
        display: flex;
        align-items: center;
        height: 100%;

        .title {
            background: #F0F9FF;
            width: 150px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            line-height: 14px;
            color: #333333;
            border-bottom: 1px solid #F4F4F4;
            min-height: 50px;
        }

        .text1 {
            padding: 0px 0px 0px 40px;
            background: #F7FCFF;
            width: calc(100% - 150px);
            display: flex;
            align-items: center;
            justify-content: flex-start;
            font-size: 14px;
            line-height: 14px;
            color: #333333;
            border-bottom: 1px solid #F4F4F4;
            min-height: 50px;
        }

        .text2 {
            padding: 0px 0px 0px 40px;
            background: #F7FCFF;
            width: calc(50% - 150px);
            display: flex;
            align-items: center;
            justify-content: flex-start;
            border-bottom: 1px solid #F4F4F4;
            min-height: 50px;
        }
        .tags{
            color: #1AA1FF;
        }

        .radioZs {
            border-radius: 16px 0px 0px 0px;
        }

        .radioZx {
            border-radius: 0px 0px 0px 16px;
        }

        .radioYs {
            border-radius: 0px 16px 0px 0px;
        }

        .radioYx {
            border-radius: 0px 0px 16px 0px;
        }
        
    }
}

</style>
