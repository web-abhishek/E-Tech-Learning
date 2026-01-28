import React from 'react'
import "../components/Products/Products.css";

const ProductsCard = ({resData}) => {
  return (
    <div className="col-md-4">
        <div className="category">
            <div className="category-img">
                <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+
                    resData.info.cloudinaryImageId} alt="" />
            </div>
            <div className="category-text">
                <div className="d-flex align-items-center justify-content-between">
                <h3 className="text-center">{resData.info.name}</h3>
                
                <h5 className="text-center">{resData.info.costForTwo}</h5>
                </div>
                <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Voluptate, alias.
                </p>
            </div>
        </div>
    </div>
  )
}

export default ProductsCard;
