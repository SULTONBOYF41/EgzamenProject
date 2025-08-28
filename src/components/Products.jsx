import React from 'react'
import { Categories } from '../data/data'

function Products() {
  return (
    <section className="products">
      <div className="container">
        <div className="products-wrap">
          <div className="products-categories">
            <div className="products-categories-filter">
              <h1 className="products-title">Categories</h1>
              <div className="products-categories-filter-items">

                {
                  Categories.map((item) => (
                    <div className="products-categories-filter-item">
                      <p className="categories-filter-subtitle">{item.name}</p>
                      <p className="categories-filter-count">{item.count}</p>
                    </div>
                  ))
                }



              </div>
            </div>
          </div>

          <div className="products-items">

          </div>
        </div>
      </div>
    </section>
  )
}

export default Products