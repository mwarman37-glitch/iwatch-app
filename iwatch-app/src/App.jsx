import React, { useState } from 'react'

export default function App() {
  const [watchlist, setWatchlist] = useState([])
  const [watched, setWatched] = useState([])
  const [title, setTitle] = useState('')

  const addItem = () => {
    if (!title) return
    setWatchlist([...watchlist, { id: Date.now(), title }])
    setTitle('')
  }

  const removeItem = (id) => {
    setWatchlist(watchlist.filter(i => i.id !== id))
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>▶ I Watch</h1>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Add movie or series"
      />
      <button onClick={addItem}>Add</button>

      <h2>Watchlist</h2>
      {watchlist.map(item => (
        <div key={item.id}>
          {item.title}
          <button onClick={() => removeItem(item.id)}>X</button>
        </div>
      ))}

      <h2>Watched</h2>
      <p>(Upgrade ready for ratings + notes next)</p>
    </div>
  )
}
