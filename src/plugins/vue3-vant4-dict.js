import {
  DynamicComponents,
  Field,
  Button,
  Cascader,
  Buttons,
  Cells,
  DropdownItem,
  Select,
  Date,
} from 'vue3-vant4-dict'
import 'vant/es/icon/style'
import 'vant/es/field/style'
import 'vant/es/button/style'
import 'vant/es/cell/style'
import 'vant/es/popup/style'
import 'vant/es/picker/style'
import 'vant/es/date-picker/style'
import 'vant/es/dropdown-item/style'
const registerDictComponents = (app) => {
  app.use(DynamicComponents)
  app.use(Field)
  app.use(Cells)
  app.use(Cascader)
  app.use(Button)
  app.use(Buttons)
  app.use(Select)
  app.use(Date)
  app.use(DropdownItem)
}
export default registerDictComponents
