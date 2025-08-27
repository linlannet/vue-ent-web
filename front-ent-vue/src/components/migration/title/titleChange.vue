<template>
    <section class="titleChange">
        <div class="title" @click="showChange">
            <div class="left">
                <div class="icon"></div>
                <div class="titleText">{{title}}</div>
            </div>
            <div class="right" >
                <img src="./img/up.png" :class="show ? 'open' : ''"/>
            </div>
        </div>
    </section>
</template>
<script>
export default {
    name:"titleChange",
    // components:{},
    props:{
        title:{
            type:String,
            default:""
        },
        showVisabled:{
            type:Boolean,
            default:false
        },
    },
    data(){
        return{
            show:false,
        }
    },
    created(){
        this.show = this.showVisabled
    },
    methods:{
        showChange(){
            this.show = !this.show
            this.$emit('showChange',this.show)
        },
    }
}
</script>
<style lang="less" scoped>
.titleChange{
    background: rgba(34, 136, 255, 0.05);
    padding: 18px 16px;
    .title{
        display: flex;
        align-items: center;
        justify-content: space-between;
        .left{
            display: flex;
            align-items: center;
            .icon{
                margin-right: 4px;
                background: #2288FF;
                border-radius: 1px;
                width: 4px;
                height: 16px;
            }
            .titleText{
                color: #333333;
                font-weight: 600;
                font-size: 16px;
                line-height: 100%;
            }
        }
        .right{
            img{
                width: 20px;
                transition: all .5s ease-in-out;
            }
            .open{
                transition: all .5s linear;
                transform: rotate(180deg);
            }
        }
    }
}
</style>