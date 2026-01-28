import React from 'react'
import './Category.css'
import card1 from '../../assets/card1.jpg'

const Category = ({title, subTitle}) => {
  return (
    <div className='category-main'>
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h5>{title}</h5>
            <h2>{subTitle}</h2>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4">
            <div className="category">
                <div className="category-img">
                    <img src={card1} alt="" />
                </div>
                <div className="category-text">
                    <h3>Development</h3>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate, alias.</p>
                </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="category">
                <div className="category-img">
                    <img src={card1} alt="" />
                </div>
                <div className="category-text">
                    <h3>Development</h3>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate, alias.</p>
                </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="category">
                <div className="category-img">
                    <img src={card1} alt="" />
                </div>
                <div className="category-text">
                    <h3>Development</h3>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Voluptate, alias.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Category
