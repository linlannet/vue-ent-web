<template>
    <section class="title">
        <div class="card-title" :style="cardStyle" @click="changeStatus">
            <div class="title">
                <img v-if="icon" class="icon-img" :style="iconStyle" :src="icon" alt="">
                <!--<div v-else class="icon"></div>-->
                <div class="indexIcon" v-if="indexNum!=0">{{indexNum}}</div>
                <i v-else></i>
                {{title}}
            </div>
            <div v-if="isFold" class="arrow" :class="showSlot?'open':''">
                <img src="./img/down2.png" alt="">
            </div>
        </div>
        <transition name="slide-fade">
            <slot v-if="showSlot"></slot>
        </transition>
    </section>
</template>

<script>
    export default {
        name: "wioc-title",
        props: {
            title: {//标题
                type: String
            },
            icon: {//title图标
                type: String
            },
            isFold: {//是否可展开
                type: Boolean,
                default: true
            },
            iconStyle: {
                type: Object
            },
            cardStyle: {
                type: Object
            },
            defaultShowSlot: {
                type: Boolean,
                default: false
            },
            indexNum: {
                type: String,
                default: "0"
            }
        },
        data() {
            return {
                showSlot: false
            }
        },
        methods: {
            changeStatus() {
                if (!this.isFold) {
                    return
                }
                this.showSlot = !this.showSlot
            }
        },
        watch: {
            defaultShowSlot: {
                handler(newVal, oldVal) {
                    this.showSlot = newVal
                },
                deep: true,
                immediate: true
            }
        }
    }
</script>

<style lang="less" scoped>
    .card-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 52px;
        background: #F0F9FF;
        padding: 0 24px;
        .title {
            display: flex;
            align-items: center;
            font-style: normal;
            font-family: PingFang SC;
            line-height: 18px;
            font-size: 16px;
            color: #333333;
            font-weight: 600;
            .indexIcon {
                width: 18px;
                height: 18px;
                background: #1AA1FF;
                border-radius: 99px;
                font-size: 12px;
                line-height: 18px;
                text-align: center;
                font-weight: normal;
                color: #FFFFFF;
                margin-right: 5px;
            }
            i{
                width: 4px;
                height: 16px;
                background: #1AA1FF;
                border-radius: 1px;
                margin-right: 5px;
            }
            .icon {
                width: 4px;
                height: 16px;
                background: #1AA1FF;
                border-radius: 1px;
                margin-right: 3px;
            }
            .icon-img {
                width: 22px;
                height: 22px;
                margin-right: 3px;
            }
        }
        .arrow {
            transition: all .3s ease-in-out;
            img {
                width: 100%;
                height: 100%;
            }
            transform: rotate(180deg);
        }
        .open {
            transition: all .3s linear;
            transform: rotate(0deg);
        }
    }

    .slide-fade-enter-active {
        transition: all .3s linear;
    }

    .slide-fade-leave-active {
        transition: all .3s linear;
    }

    .slide-fade-enter, .slide-fade-leave-to,
    .slide-fade-leave-active {
        transform: translateY(-.1rem);
        opacity: 0;
    }
</style>
