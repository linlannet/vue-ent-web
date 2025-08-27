<template>
    <div class="div-edit-title">
        <div class="top">
            <slot name="title">
                <div class="title">
                    <div class="t-icon"></div>
                    {{ props.title || '' }}
                </div>
            </slot>
            <div class="right">
                <img @click="showContent = !showContent" src="../img/up.png" alt="" :class="showContent ? '' : 'down'" />
            </div>
        </div>
        <transition name="slide-fade">
            <div class="div-content" v-if="showContent">
                <slot></slot>
            </div>
        </transition>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
    title: {
        type: String
    },
    defaultShow:{
        type:Boolean,
        default:false
    }
})
const showContent = ref(props.defaultShow)
</script>

<style lang="scss" scoped>
.div-edit-title {
    .top {
        background: var(--unnamed, #F0F9FF);
        width: 100%;
        height: 52px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 16px;
        margin-bottom: 24px;
        .title {
            display: flex;
            align-items: center;
            .t-icon {
                width: 4px;
                height: 16px;
                border-radius: 1px;
                background: var(--unnamed, #1AA1FF);
                margin-right: 4px;
            }

            color: var(--b-20, #333);
            font-feature-settings: 'clig' off,
            'liga' off;
            font-family: PingFang SC;
            font-size: 16px;
            font-style: normal;
            font-weight: 600;
            line-height: 16px;
            /* 100% */
        }

        .right {
            img {
                width: 20px;
                height: 20px;
                margin-left: 13px;
                transition: all .5s ease-in-out;
                cursor: pointer;
            }

            .down {
                transition: all .5s linear;
                transform: rotate(180deg);
            }
        }
    }
}

.slide-fade-enter-active,
.slide-fade-leave-active {
    transition: all 0.3s ease-out;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
    transform: translateY(-20px);
    opacity: 0;
}</style>