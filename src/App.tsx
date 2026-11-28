import { useState } from 'react'
import { IconBook, IconCart, IconChart, IconFridge } from './components/Icons'
import { RecipeDetail } from './components/RecipeDetail'
import { RecipeForm } from './components/RecipeForm'
import { Recipes } from './screens/Recipes'
import { ProductDetail } from './components/ProductDetail'
import { ProductForm } from './components/ProductForm'
import { QuickAdd } from './components/QuickAdd'
import { actions, useDB } from './store'
import { Products, type Segment } from './screens/Products'
import { Settings } from './screens/Settings'
import { Shopping } from './screens/Shopping'
import { Stats } from './screens/Stats'

type Tab = 'products' | 'recipes' | 'shopping' | 'stats' | 'settings'
type Modal =
  | { kind: 'add'; location?: string }
  | { kind: 'edit'; id: string }
  | { kind: 'detail'; id: string }
  | { kind: 'missing' }
  | { kind: 'shopping' }
  | { kind: 'recipe'; id: string }
  | { kind: 'recipeForm'; id?: string }
  | null

export default function App() {
  const db = useDB()
  const [tab, setTab] = useState<Tab>('products')
  const [segment, setSegment] = useState<Segment>('have')
  const [modal, setModal] = useState<Modal>(null)
  const close = () => setModal(null)
  const go = (t: Tab) => {
    setTab(t)
    window.scrollTo(0, 0)
  }
  const editing = modal?.kind === 'edit' ? db.products.find((p) => p.id === modal.id) : undefined

  return (
    <>
      <div className="backdrop" aria-hidden />
      <main>
        {tab === 'products' && (
          <Products
            segment={segment}
            onSegment={setSegment}
            onOpen={(id) => setModal({ kind: 'detail', id })}
            onAdd={(location) => setModal({ kind: 'add', location })}
            onAddMissing={() => setModal({ kind: 'missing' })}
            onSettings={() => go('settings')}
          />
        )}
        {tab === 'recipes' && <Recipes onOpen={(id) => setModal({ kind: 'recipe', id })} onAdd={() => setModal({ kind: 'recipeForm' })} />}
        {tab === 'shopping' && <Shopping onAdd={() => setModal({ kind: 'shopping' })} />}
        {tab === 'stats' && <Stats />}
        {tab === 'settings' && <Settings onBack={() => go('products')} />}
      </main>

      <nav className="tabbar glass">
        <TabButton active={tab === 'products' || tab === 'settings'} onClick={() => go('products')} icon={<IconFridge />} label="Продукты" />
        <TabButton active={tab === 'recipes'} onClick={() => go('recipes')} icon={<IconBook />} label="Рецепты" />
        <TabButton active={tab === 'shopping'} onClick={() => go('shopping')} icon={<IconCart />} label="Покупки" badge={db.shopping.length} />
        <TabButton active={tab === 'stats'} onClick={() => go('stats')} icon={<IconChart />} label="Анализ" />
      </nav>

      {modal?.kind === 'add' && <ProductForm defaultLocation={modal.location} onClose={close} />}
      {modal?.kind === 'edit' && editing && <ProductForm product={editing} onClose={() => setModal({ kind: 'detail', id: editing.id })} />}
      {modal?.kind === 'detail' && <ProductDetail key={modal.id} id={modal.id} onClose={close} onEdit={(id) => setModal({ kind: 'edit', id })} />}
      {modal?.kind === 'recipe' && (
        <RecipeDetail key={modal.id} id={modal.id} onClose={close} onEdit={(id) => setModal({ kind: 'recipeForm', id })} />
      )}
      {modal?.kind === 'recipeForm' && (
        <RecipeForm
          recipe={modal.id ? db.recipes.find((r) => r.id === modal.id) : undefined}
          onClose={(saved) => setModal(saved ? { kind: 'recipe', id: saved } : modal.id ? { kind: 'recipe', id: modal.id } : null)}
        />
      )}
      {modal?.kind === 'missing' && (
        <QuickAdd title="Не хватает" placeholder="Чего нет дома?" onSubmit={(n) => actions.addMissing(n)} onClose={close} />
      )}
      {modal?.kind === 'shopping' && (
        <QuickAdd
          title="Купить"
          placeholder="Что купить?"
          withQuantity
          withNote
          onSubmit={(n, q, note) => actions.addShopping(n, q, note)}
          onClose={close}
        />
      )}
    </>
  )
}

function TabButton(props: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; badge?: number }) {
  return (
    <button type="button" className={`tab ${props.active ? 'on' : ''}`} onClick={props.onClick}>
      <span className="tab-icon">
        {props.icon}
        {!!props.badge && <span className="tab-badge">{props.badge}</span>}
      </span>
      <span>{props.label}</span>
    </button>
  )
}
