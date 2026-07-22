<!-- packages/components/Button/src/button.vue -->
<template>
  <button
    class="duyi-button"
    :class="[
      `duyi-button-${type}`,
      {
        'is-plain': plain,
        'is-round': round,
        'is-circle': circle,
        'is-disabled': disabled,
      },
    ]"
    :disabled="disabled"
    @click="clickHandle"
  >
    <!-- 图标 -->
    <i v-if="icon" :class="`duyi-icon-${icon}`"></i>
    <!-- 默认插槽 -->
    <slot></slot>
  </button>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { buttonProps } from "./button";

export default defineComponent({
  name: "DuyiButton",
  props: buttonProps,
  emits: ["click"],
  setup(_, { emit }) {
    const clickHandle = (e: Event) => {
      emit("click", e);
    };
    return { clickHandle };
  },
});
</script>
