import { createPinia } from 'pinia'
import piniaPluginPersist  from 'pinia-plugin-persist'
const store = createPinia()
store.use(piniaPluginPersist)
import { useUserStore } from './user'
import { useSiteStore } from './site'
import { useComStore } from './com'
export {
    store,
    useUserStore,
    useSiteStore,
    useComStore
}