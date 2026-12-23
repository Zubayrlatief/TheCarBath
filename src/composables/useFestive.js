import { onMounted, ref } from 'vue'
import { festiveRuns } from '../data/festive'

/**
 * Whether to show the Christmas special. The pre-rendered page has no "today", so it is shown there
 * and checked against the date once the page is in the browser.
 */
export function useFestive() {
  const on = ref(true)
  onMounted(() => { on.value = festiveRuns() })
  return on
}
