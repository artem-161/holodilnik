import { Fab } from '../components/Fab'
import { RecipeIcon } from '../components/RecipeIcon'
import { actions, stockCount, useDB } from '../store'

export function Recipes({ onOpen, onAdd }: { onOpen: (id: string) => void; onAdd: () => void }) {
  const db = useDB()
  const recipes = [...db.recipes].sort((a, b) => b.cookedCount - a.cookedCount || a.name.localeCompare(b.name, 'ru'))

  return (
    <div className="screen">
      <header className="top">
        <h1>Рецепты</h1>
      </header>

      {recipes.length === 0 ? (
        <div className="empty">
          <div className="empty-emoji">🍳</div>
          <h3>Рецептов пока нет</h3>
          <p>Создай рецепт один раз — потом нажимаешь «Приготовили», и продукты сами спишутся из холодильника.</p>
          <button type="button" className="btn btn-primary" onClick={() => actions.loadMyRecipes()}>Загрузить наши рецепты</button>
        </div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((r) => {
            const missing = r.ingredients.filter((i) => {
              const have = stockCount(i.name, db.products)
              return i.mode === 'pcs' ? have < i.qty : have === 0
            })
            return (
              <button type="button" key={r.id} className="recipe-card glass" onClick={() => onOpen(r.id)}>
                <RecipeIcon recipe={r} size={58} />
                <span className="recipe-name">{r.name}</span>
                <span className={`recipe-status ${missing.length ? 'bad' : 'ok'}`}>
                  {missing.length ? `не хватает: ${missing.map((m) => m.name).join(', ')}` : 'всё есть'}
                </span>
              </button>
            )
          })}
        </div>
      )}

      <Fab label="Новый рецепт" onClick={onAdd} />
    </div>
  )
}
