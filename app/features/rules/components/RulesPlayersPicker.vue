<script setup lang="ts">
import { formatPlayerCounts, type PlayerOption } from '../sheet'

interface Props {
  options: readonly PlayerOption[]
  /** Small trigger for the sticky reading bar (icon and count only). */
  compact?: boolean
}

const { options, compact = false } = defineProps<Props>()
/** Chosen player count (the first count of an option), or null to show all the rules. */
const players = defineModel<number | null>('players', { required: true })
const { t } = useI18n()

const open = ref(false)
const root = useTemplateRef<HTMLElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const panelId = useId()

const hasSpecial = computed(() => options.some((option) => option.special))
const items = computed(() =>
  options.map((option) => {
    const counts = formatPlayerCounts(option.counts) ?? ''
    const label =
      option.counts.length === 1
        ? t('rules.game.players', { n: option.counts[0] }, option.counts[0]!)
        : t('rules.players.count', { counts })
    return {
      value: option.counts[0]!,
      counts,
      label: !option.special && hasSpecial.value ? t('rules.players.other', { counts }) : label,
      selectedLabel: label,
      hint: option.special ? t('rules.players.special') : t('rules.players.standard'),
    }
  }),
)
const selected = computed(() => items.value.find((item) => item.value === players.value) ?? null)
const valueLabel = computed(() => selected.value?.selectedLabel ?? t('rules.players.all'))

function choose(value: number | null) {
  players.value = value
  close()
}

function close() {
  if (!open.value) return
  open.value = false
  trigger.value?.focus()
}

function onDocumentClick(event: MouseEvent) {
  if (open.value && root.value && !root.value.contains(event.target as Node)) open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
})
</script>

<template>
  <div ref="root" class="relative" @keydown.esc="close">
    <button
      ref="trigger"
      type="button"
      :aria-expanded="open"
      :aria-controls="panelId"
      :aria-label="compact ? t('rules.players.change', { label: valueLabel }) : undefined"
      class="text-lp-primary flex items-center bg-white whitespace-nowrap shadow-[inset_0_0_0_1.5px_var(--color-lp-line)]"
      :class="compact ? 'h-9 gap-1 rounded-[10px] px-2.5 text-[14.5px] font-bold' : 'h-12 w-full gap-2 rounded-[14px] px-3'"
      @click="open = !open"
    >
      <UiBaseIcon name="players" :size="18" />
      <template v-if="compact">{{ selected?.counts ?? '' }}</template>
      <template v-else>
        <span v-if="selected" class="text-lp-ink-2 text-[15px]">{{ t('rules.players.prefix') }}</span>
        <span class="flex-1 text-left text-[16.5px] font-bold">{{ valueLabel }}</span>
        <UiBaseIcon name="chevronDown" :size="18" />
      </template>
    </button>

    <div
      v-show="open"
      :id="panelId"
      class="absolute top-[calc(100%+8px)] right-0 z-40 flex flex-col rounded-[18px] bg-white p-1.5 shadow-[0_2px_6px_rgba(27,36,51,0.10),0_18px_48px_rgba(27,36,51,0.22)]"
      :class="compact ? 'w-72' : 'left-0'"
    >
      <span class="text-lp-ink-2 px-3 pt-2 pb-1.5 text-[13px] font-bold tracking-[0.4px] uppercase">
        {{ t('rules.players.listLabel') }}
      </span>
      <ul class="m-0 flex list-none flex-col p-0">
        <li v-for="item in items" :key="item.value">
          <button
            type="button"
            :aria-pressed="item.value === players"
            class="hover:bg-lp-bg flex min-h-13.5 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left"
            :class="{ 'bg-lp-meepy hover:bg-lp-meepy': item.value === players }"
            @click="choose(item.value)"
          >
            <span class="flex flex-1 flex-col leading-[1.3]">
              <span class="text-lp-primary text-[16.5px] font-bold">{{ item.label }}</span>
              <span class="text-lp-ink-2 text-sm">{{ item.hint }}</span>
            </span>
            <UiBaseIcon v-if="item.value === players" name="check" :size="20" class="text-lp-primary" />
          </button>
        </li>
        <li aria-hidden="true" class="bg-sand-line mx-3 my-1.5 h-px" />
        <li>
          <button
            type="button"
            :aria-pressed="players === null"
            class="hover:bg-lp-bg flex min-h-13.5 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left"
            :class="{ 'bg-lp-meepy hover:bg-lp-meepy': players === null }"
            @click="choose(null)"
          >
            <span class="flex flex-1 flex-col leading-[1.3]">
              <span class="text-lp-primary text-[16.5px] font-bold">{{ t('rules.players.all') }}</span>
              <span class="text-lp-ink-2 text-sm">{{ t('rules.players.allHint') }}</span>
            </span>
            <UiBaseIcon v-if="players === null" name="check" :size="20" class="text-lp-primary" />
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>
