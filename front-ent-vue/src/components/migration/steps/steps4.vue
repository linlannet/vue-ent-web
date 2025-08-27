<template>
    <section class="steps">
        <div class="all" :class="stepsIndex == 0 ? 'left2' :'left1'">
            <span :class="stepsIndex == 0 ? 'num2' :'num1'">1</span>{{stepsTitle[0].title}}
        </div>
        <div :class="stepsIndex == 0 ? 'triangle2' : 'triangle1'"></div>
        <div class="triangleF"></div>
        <div class="all" :class="stepsIndex == 1 ? 'center2' :'center1'">
            <span :class="stepsIndex == 1 ? 'num2' :'num1'">2</span>{{stepsTitle[1].title}}
        </div>
        <div :class="stepsIndex == 1 ? 'triangle2' : 'triangle1'"></div>
        <div class="triangleF"></div>
        <div class="all" :class="stepsIndex == 2 ? 'center2' :'center1'">
            <span :class="stepsIndex == 2 ? 'num2' :'num1'">3</span>{{stepsTitle[2].title}}
        </div>
        <div :class="stepsIndex == 2 ? 'triangle2' : 'triangle1'"></div>
        <div class="triangleF"></div>
        <div class="all" :class="stepsIndex == 3 ? 'right2' :'right1'">
            <span :class="stepsIndex == 3 ? 'num2' :'num1'">4</span>{{stepsTitle[3].title}}
        </div>
    </section>
</template>
<script>
export default {
    name:"steps",
    // components:{},
    props:{
        stepsIndex:{
            type:Number,
            default:0
        },
        stepsTitle:{
            type:Array,
            default:()=>{
                return[
                    {title:"选择角色岗位分组"},
                    {title:"选择菜单"},
                    {title:"选择字典等基础数据"},
                    {title:"默认平台管理员信息"},
                ]
            }
        }
    },
}
</script>
<style lang="less" scoped>
.steps{
    display: flex;
    align-items: center;
    .all{
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 18px 0;
        font-size: 16px;
        // min-width: 403px;
        width: 33.3%;
        font-weight: 600;
        background: #F0F9FF;
    }
    .num1{
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #C8C9CC;
        color: #FFFFFF;
        font-weight: 400;
        font-size: 14px;
        line-height: 20px;
        margin-right: 10px;
    }
    .num2{
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #FFFFFF;
        color: #1AA1FF;
        
        font-weight: 400;
        font-size: 14px;
        line-height: 20px;
        margin-right: 10px;
    }
    .left1{
        color: #333333;
        border-radius: 10px 0px 0px 10px;
    }
    .left2{
        background: #1AA1FF;
        color: #FFFFFF;
        border-radius: 10px 0px 0px 10px;
    }
    .center1{

        color: #333333;
    }
    .center2{
        background: #1AA1FF;
        color: #FFFFFF;
    }
    .right1{

        border-radius: 0px 10px 10px 0px;
        color: #333333;
    }
    .right2{
        background: #1AA1FF;
        border-radius: 0px 10px 10px 0px;
        color: #FFFFFF;
    }
    //右三角
    .triangle1{
        width: 0px;
        height: 0px;
        border-top: 30.5px solid rgba(0, 0, 0, 0);
        border-right: 0px solid rgba(0, 0, 0, 0);
        border-bottom: 30.5px solid rgba(0, 0, 0, 0);
        border-left: 32px solid #F0F9FF;
        z-index: 10;
    }
    .triangle2{
        width: 0px;
        height: 0px;
        border-top: 30.5px solid rgba(0, 0, 0, 0);
        border-right: 0px solid rgba(0, 0, 0, 0);
        border-bottom: 30.5px solid rgba(0, 0, 0, 0);
        border-left: 32px solid #1AA1FF;
        z-index: 10;
    }
    //反三角
    .triangleF{
        width: 0px;
        height: 0px;
        border-top: 28.5px solid rgba(0, 0, 0, 0);
        border-right: 0px solid rgba(0, 0, 0, 0);
        border-bottom: 28.5px solid rgba(0, 0, 0, 0);
        border-left: 32px solid #FFFFFF;
        transform: translate(32px, 0px);
        margin-left: -57px;
    }

}
</style>