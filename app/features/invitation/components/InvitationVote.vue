<script setup lang="ts">
import type { InvitationGame } from '../types'

interface Props {
  games: InvitationGame[]
  hostName: string
  /** The guest is not coming: no vote. */
  disabled?: boolean
}

const { games, hostName, disabled = false } = defineProps<Props>()
const voteGameId = defineModel<string | null>({ required: true })
const { t } = useI18n()

/** Tints of the cover placeholder, by position (as in the design). */
const PLACEHOLDER_TINTS = ['bg-sand-line', 'bg-lp-success-tint', 'bg-lp-tint']

const options = computed(() =>
  games.map((game, index) => ({
    ...game,
    selected: voteGameId.value === game.id,
    tint: PLACEHOLDER_TINTS[index % PLACEHOLDER_TINTS.length],
  })),
)
const hint = computed(() =>
  disabled
    ? t('invitation.voteNotComing')
    : t('invitation.voteHint', { host: hostName, count: games.length }, games.length),
)

function toggle(gameId: string) {
  voteGameId.value = voteGameId.value === gameId ? null : gameId
}
</script>

<template>
  <fieldset class="m-0 flex flex-col gap-2.5 border-0 p-0" :disabled="disabled">
    <legend class="mb-1 p-0 text-base font-semibold">{{ t('invitation.voteLegend') }}</legend>
    <p class="text-lp-ink-2 m-0 text-[14.5px] lg:text-[15px]">{{ hint }}</p>
    <div class="flex flex-col gap-2 lg:grid lg:grid-cols-3 lg:gap-3.5" :class="{ 'opacity-50': disabled }">
      <button
        v-for="game in options"
        :key="game.id"
        type="button"
        :aria-pressed="game.selected"
        class="text-lp-ink relative flex items-center gap-3 rounded-2xl bg-white py-2.5 pr-3 pl-2.5 text-left disabled:cursor-not-allowed lg:flex-col lg:items-stretch lg:gap-2.5 lg:rounded-[18px] lg:p-3"
        :class="game.selected ? 'border-lp-primary border-2' : 'border border-lp-line'"
        @click="toggle(game.id)"
      >
        <img
          v-if="game.imageUrl"
          :src="game.imageUrl"
          alt=""
          class="size-13 shrink-0 rounded-xl object-cover lg:h-21 lg:w-full"
        />
        <span v-else aria-hidden="true" class="size-13 shrink-0 rounded-xl lg:h-21 lg:w-full" :class="game.tint" />
        <span class="flex-1 text-[16.5px] font-semibold">{{ game.name }}</span>
        <span
          v-if="game.selected"
          class="bg-lp-primary flex size-6.5 shrink-0 items-center justify-center rounded-full text-white lg:absolute lg:top-2.5 lg:right-2.5"
        >
          <UiBaseIcon name="check" :size="14" :stroke-width="3" />
        </span>
        <span
          v-else
          aria-hidden="true"
          class="border-lp-line box-border size-6.5 shrink-0 rounded-full border-2 lg:hidden"
        />
      </button>
    </div>
  </fieldset>
</template>
