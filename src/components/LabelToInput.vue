<template>
    <div>
        <slot @click="clickedLabel"></slot>
    </div>
</template>

<script setup>
//const props = defineProps(['input-type', 'input-value'])

function clickedLabel() {
    console.log('label clicked')
}
</script>