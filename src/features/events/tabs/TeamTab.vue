<script lang="ts" setup>
import { SportEvent } from "@/plugins/api/v1/dtos/events";
import { Team } from "@/plugins/api/v1/dtos/globals";

defineProps<{
  event: SportEvent;
  team: Team;
}>();
</script>

<template>
  {{ team.name }}

  {{ event.id }}
</template>
