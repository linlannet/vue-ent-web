<template>
    <section class="backTabs">
        <ul>
            <li :class="index == activeIndex ? 'is-active' : ''" v-for="(tab, index) in tabsList" :key="index"
                @click="handleClick(tab, index)">
                <h3>{{ tab.title }}</h3>
                <span class="num" v-if="tab.num">{{ tab.num }}</span>
            </li>
        </ul>
        <el-button v-if="buttonShow" type="warning" icon="el-icon-back" size="small" class="backStyle"
            @click="backHandle">返回</el-button>
    </section>
</template>

<script>
export default {
    name: "backTabs",
    props: {
        tabsList: {
            type: Array,
            default: () => {
                return []
            }
        },
        buttonShow: {
            type: Boolean,
            default: true,
        },
        infoIndex: {
            type: Number,
            default: 0,
        },
    },
    data() {
        return {
            activeIndex: 0,
        }
    },
    created() {
        this.activeIndex = this.infoIndex
    },
    watch: {
        infoIndex: {
            handler(val) {
                this.activeIndex = val
            }
        }
    },
    methods: {
        handleClick(item, index) {
            this.activeIndex = index;
            this.$emit("change", item, this.activeIndex)
        },
        //返回
        backHandle() {
            this.$router.go(-1);
        },
    }
}
</script>

<style lang="less" scoped>
.backTabs {
    display: flex;
    align-items: center;
    justify-content: space-between;
    ul {
        display: flex;
        align-items: center;
        box-sizing: border-box;

        li {
            width: 160px;
            height: 46px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding-right: 20px; //解决字数过少时，居中会显得偏右
            background: url("./img/tabs_bg2.png") no-repeat;
            background-size: 100% 100%;
            box-shadow: inset 0px -7px 10px rgba(9, 10, 26, 0.02);

            h3 {
                font-family: PingFang SC;
                font-style: normal;
                font-weight: normal;
                font-size: 14px;
                color: #999999;
            }
        }

        .is-active {
            background: url("./img/tabs_bg.png") no-repeat;
            background-size: 100% 100%;
            box-shadow: unset;

            h3 {
                color: #1AA1FF;
            }

            span {
                background: #1AA1FF;
                color: #ffffff;
            }
        }
    }
}
</style>
