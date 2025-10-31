import { Button, DropdownItem, Select, Date } from '@/lib/vue3-vant4-dict'
import 'vant/es/icon/style'
import 'vant/es/field/style'
import 'vant/es/button/style'
import 'vant/es/popup/style'
import 'vant/es/picker/style'
import 'vant/es/date-picker/style'
import 'vant/es/dropdown-item/style'
const registerDictComponents = (app) => {
  app.use(Button)
  app.use(Select)
  app.use(Date)
  app.use(DropdownItem)
}
export default registerDictComponents
