import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [query, setQuery] = useState("")
  const [search, setSearch] = useState([])

  const axiosProducts = async (query) => {

    if (!query.trim()) {
      setSearch([])
      return
    }
    try {
      const res = await axios.get(`http://localhost:3333/products?search=${query}`)
      setSearch(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    axiosProducts(query)
  }, [query])



  return (
    <>
      <input type="text"
        placeholder='Cerca...'
        value={query}
        onChange={e => setQuery(e.target.value)} />
      {search.length > 0 && (
        <div>
          {search.map(p => {
            return <p key={p.id}>{p.name}</p>
          })}
        </div>
      )}
    </>
  )
}

export default App
