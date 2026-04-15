import { useState, useEffect } from 'react'

const SearchUI = () => {
	const [searchTerm, setSearchTerm] = useState('')
	const [products, setProducts] = useState([])
	const [fetched, setFetched] = useState(false)

	useEffect(() => {
		if (!fetched) {
			return
		}

		// 1. Starta timern (Debounce)
		const timer = setTimeout(async () => {
			try {
				const req = await fetch(`https://dummyjson.com/products/search?q=${searchTerm}`)

				if (!req.ok) {
					throw new Error('fel')
				}

				const data = await req.json()

				setProducts(data.products)
				console.log(data.products)
			} catch (error) {
				console.log('något gick fel', error)
			}
		}, 3000)

		// 2. CLEANUP: Avbryt timern
		return () => {
			clearTimeout(timer)
			setFetched(false)
		}
	}, [searchTerm])

	return (
		<div>
			<h2 style={{ color: 'black' }}>Smart sök</h2>
			<input
				type="text"
				placeholder="Skriv för att söka..."
				value={searchTerm}
				onChange={e => {
					setSearchTerm(e.target.value)
					setFetched(true)
				}}
			/>

			<ul style={{ display: 'flex' }}>
				{products.map(item => (
					<div key={item.id} className="card" style={{ width: '18rem', border: '2px red solid' }}>
						<img className="card-img-top" src={item.images[1]} alt="Card image cap" width={100} />
						<div className="card-body">
							<h5 className="card-title">{item.title}</h5>
							<p className="card-text">{item.description}</p>
						</div>
					</div>
				))}
			</ul>
		</div>
	)
}

export default SearchUI
