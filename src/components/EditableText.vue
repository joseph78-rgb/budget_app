<template>
    <div>
        <input :type="typeof input" v-if="isSelected" :value="formatInput" @input="onInput" @blur="onBlur" />
        <p v-else @click="onSelect">{{ formatText }}</p>
    </div>
</template>

<script setup>
import { computed, nextTick } from 'vue'

const input = defineModel('input')
const select = defineModel('select')
const props = defineProps(['id'])

const inputType = typeof input.value

const isExpense = (inputType == 'number' && input.value < 0)

const isSelected = computed(() => select.value?.focusedElement == props?.id + inputType)

const nf = Intl.NumberFormat()

const formatInput = computed(() => {
    if (inputType == 'number')
        return Math.abs(input.value)
    return input.value
})

const formatText = computed(() => {
    if (inputType == 'number')
        return `${isExpense ? '-' : '+'} Ksh ${nf.format(Math.abs(input.value))}`
    return input.value
})

function onBlur() {
    select.value = null
}

function onInput(e) {
    if (inputType == 'number') {
        let val = Number(e.target.value)
        input.value = isExpense ? val * -1 : val
    } else
        input.value = e.target.value
}

function onSelect(evt) {
    select.value = {
        focusedElement: props?.id + inputType
    }
    let target = evt?.target.parentNode
    nextTick(() => {
        target?.firstChild.focus()
    })
}
</script>

<style scoped>
p {
    user-select: none;
    -webkit-user-select: none;
    -ms-user-select: none;
    font-weight: bold;
    cursor: pointer;
    padding-top: 8px;
    padding-left: 12px;
}

p:hover {
    cursor: pointer;
}

input {
    padding: 12px;
    border: none;
    width: 100%;
    font-weight: bold;
}

input:focus {
    outline: none;
    border: 1px solid #747874;
    cursor: text;
    /* green border */
    box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.5);
}
</style>