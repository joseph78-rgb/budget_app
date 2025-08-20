<template>
  <q-page style="position: relative;">
    <div class="bg-grey-3"
      style="position: absolute; top:0; overflow-y: auto; width: 100%; height: calc(100% - 100px);">
      <q-card class="q-ma-md text-h6">
        <q-card-actions align="between" class="q-pa-none">
          <span class="q-ml-md">March
            <q-icon name="star" size="xs" color="yellow-5" />
          </span>
          <q-card-actions align="between" class="q-pa-none" style="box-sizing: border-box;">
            <p class="text-green-5 q-mr-md q-mt-md"><b>+ $6,500:00</b></p>
            <q-separator vertical :inset="false" />
            <q-btn flat icon="more_vert" style="height: 1.5em;"></q-btn>
          </q-card-actions>
        </q-card-actions>
      </q-card>
    </div>
    <div style="position:absolute; bottom: 0; width:100%" class="q-px-md">
      <q-btn color="primary" class="q-mb-sm full-width" label="Add Budget" />
      <q-separator :inset="false" />
      <div class="row justify-between">
        <p class="text-h6">All Budgets Balance:</p>
        <p class="text-h5 text-green-5"><b>+ $200</b></p>
      </div>
    </div>
  </q-page>
</template>

<script setup>
//
</script>

<style scopes>
.child1 {
  flex: 8;
  /* 80% of space */
  background: lightblue;
}

.child2 {
  flex: 2;
  /* 20% of space */
  background: lightgreen;
}
</style>
