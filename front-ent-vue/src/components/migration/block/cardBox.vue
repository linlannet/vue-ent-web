<template>
    <div class="cardBox">
        <div class="b-header">
            <span>{{ props.title }}</span>
            <div class="editButton" v-if="props.isEdit">
                <img src="./img/del.png" @click="handleDel()">
                <img src="./img/move.png" class="moving">
            </div>
            <slot name="header-right" v-else></slot>
        </div>
        <div class="b-body">
            <slot name="body"></slot>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from 'vue'
const props = defineProps({
    title: {
        type: String,
        default: ""
    },
    isEdit: {
        type: Boolean,
        default: false
    }
})

const emits = defineEmits(['handleDel'])

const handleDel = function () {
    emits('handleDel')
}

</script>
<style lang="scss" scoped>
.cardBox {
    height: 100%;

    .b-header {
        height: 40px;
        padding: 0 15px;
        background: #fff;
        border-radius: 12px 12px 0 0;
        display: flex;
        align-items: center;

        span {
            min-width: 100px;
            color: var(---, #333);
            font-weight: 600;
            font-size: 18px;
        }

        .editButton {
            margin-left: auto;
            display: flex;
            align-items: center;
            gap: 10px;

            img {
                cursor: pointer;
            }
        }
    }

    .b-body {
        height: calc(100% - 40px);
        margin-top: 2px;
        padding: 10px;
        background: #fff;
        border-radius: 0 0 12px 12px;
        overflow: hidden;
    }
}
</style>