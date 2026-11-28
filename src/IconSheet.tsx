import { ProductIcon } from './components/ProductIcon'
import { RecipeIcon } from './components/RecipeIcon'
import { MY_PRODUCTS } from './data/myProducts'
import { MY_RECIPES } from './data/myRecipes'

/** Лист для проверки иконок: открыть приложение с адресом #icons. */
const PICK = ['Перец болгарский', 'Мандарины', 'Капуста квашеная', 'Лимонная кислота', 'Огурцы солёные', 'Творожок Простоквашино', 'Творожок черника', 'Йогурт Актибио', 'Йогурт Вкуснотеево', 'Суджук', 'Стейк Мираторг', 'Котлеты', 'Яйца', 'Хлеб', 'Барилла паста', 'Мыло', 'Вареники', 'Пельмени', 'Чипсы', 'Биг Бон']
export default function IconSheet() {
  const list = MY_PRODUCTS.filter(([n]) => PICK.some((k) => n.startsWith(k)))
  return (
    <div style={{ background: '#fff', padding: 8 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
        {list.map(([n, c]) => (
          <div key={n} style={{ fontSize: 8, textAlign: 'center', lineHeight: 1.1 }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}><ProductIcon name={n} category={c} size="lg" /></div>
            {n}
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, marginTop: 12 }}>
        {MY_RECIPES.map((r) => (
          <div key={r.name} style={{ fontSize: 8, textAlign: 'center', lineHeight: 1.1 }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}><RecipeIcon recipe={r} size={64} /></div>
            {r.name}
          </div>
        ))}
      </div>
    </div>
  )
}
