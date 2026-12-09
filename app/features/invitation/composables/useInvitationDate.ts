import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { formatInvitationDay, formatInvitationTime } from '../format'

/** Day and time of a game night in the current locale ("jeudi 20 novembre", "20 h"). */
export function useInvitationDate(scheduledAt: MaybeRefOrGetter<string>) {
  const { locale } = useI18n()

  const day = computed(() => formatInvitationDay(toValue(scheduledAt), locale.value))
  const time = computed(() => formatInvitationTime(toValue(scheduledAt), locale.value))

  return { day, time }
}
