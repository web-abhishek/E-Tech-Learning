import React from "react";
import "./Products.css";
import ProductsCard from "../ProductsCard";

const proList = [
  {
    info: {
      id: "834076",
      name: "Cheesecakes By CakeZone",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/5/15/d34542fc-f2c0-40cc-ba0e-44195f292148_834076.jpg",
      locality: "KALINDI HOUSING ESTATE",
      areaName: "Kestopur",
      costForTwo: "₹200 for two",
      cuisines: [
        "Bakery",
        "Desserts",
        "Beverages",
        "Ice Cream",
        "Sweets",
        "Juices",
        "Bengali",
      ],
      avgRating: 4.8,
    },
  },
  {
    info: {
      id: "707773",
      name: "McDonald's",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/9/88004a0f-90eb-4cd3-ba69-542ed97d11cb_707773.JPG",
      locality: "Kankurgachhi",
      areaName: "Kankurgachhi",
      costForTwo: "₹400 for two",
      cuisines: ["American", "Fast Food"],
      avgRating: 4.4,
    },
  },
  {
    info: {
      id: "834788",
      name: "ENSO - Sourdough Pizza by Nomad",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/9/47284a4d-870a-42eb-b838-b854fab0334e_834788.jpg",
      locality: "KALINDI HOUSING ESTATE",
      areaName: "South Dum Dum",
      costForTwo: "₹850 for two",
      cuisines: ["Pizzas", "Fast Food", "Desserts", "Salads", "Beverages"],
      avgRating: 4.3,
    },
  },
  {
    info: {
      id: "834772",
      name: "Nomad Pizza - Traveller Series",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/5/5/0458a1cf-1735-4d77-a53e-fa5088023682_834772.jpg",
      locality: "KALINDI HOUSING ESTATE",
      areaName: "SOUTH DUM DUM",
      costForTwo: "₹850 for two",
      cuisines: ["Pizzas", "Fast Food", "Desserts", "Beverages"],
      avgRating: 4.4,
    },
  },
  {
    info: {
      id: "834074",
      name: "The Dessert Heaven - Pastry, Brownie and Cakes",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/8/3f99b7bb-81f6-42d4-ad6e-e5fec9dd6d80_834074.JPG",
      locality: "KALINDI HOUSING ESTATE",
      areaName: "Kestopur",
      costForTwo: "₹200 for two",
      cuisines: [
        "Bakery",
        "Desserts",
        "Beverages",
        "Ice Cream",
        "Sweets",
        "Juices",
        "Bengali",
      ],
      avgRating: 4.5,
    },
  },
  {
    info: {
      id: "830536",
      name: "Crusto's - Cheese Burst Pizza By Olio",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/26/9ecbf4a6-a9ed-4853-ad48-94a7ffd9434e_830536.jpg",
      locality: "Kalindi Housing",
      areaName: "Mayurakshi Apartment",
      costForTwo: "₹300 for two",
      cuisines: [
        "Pizzas",
        "Pastas",
        "Italian",
        "Fast Food",
        "Snacks",
        "Beverages",
        "Desserts",
      ],
      avgRating: 4.5,
    },
  },
  {
    info: {
      id: "834779",
      name: "Mexican Burritos By Nomad",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/1/9/3d559c94-5148-4186-9e78-8f62fbcadf80_834779.JPG",
      locality: "KALINDI HOUSING ESTATE",
      areaName: "SOUTH DUM DUM",
      costForTwo: "₹500 for two",
      cuisines: ["Mexican", "Desserts", "Beverages"],
      avgRating: 4.3,
    },
  }
];
const Products = (props) => {
  return (
    <div className="category-main">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h5>{props.title}</h5>
            <h2>{props.subTitle}</h2>
          </div>
        </div>
        <div className="row">
            {/* <ProductsCard key={proList[0].info.id} resData={proList[0]}/> */}
            {
               proList.map((item)=>{
                    return(<ProductsCard key={item.info.id} resData={item}/>)
               }) 
            }
          {/* proList[0].info.name */}
        </div>
      </div>
    </div>
  );
};

export default Products;
