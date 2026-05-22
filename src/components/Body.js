import React, { useEffect, useState } from 'react'
import { RestaurentCard } from './RestaurentCard'

export const Body = () => {

  const [listOfRestaurants, setListOfRestaurants] = useState()
    // [
    //   {
    //     id: 1,
    //     name: "KFC",
    //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
    //     costForTwo: 40000,
    //     deliveryTime: 36,
    //     avgRating: "3.5"
    //   },
    //   {
    //     id: 2,
    //     name: "Meghana Foods",
    //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
    //     costForTwo: 40000,
    //     deliveryTime: 36,
    //     avgRating: "3.8"
    //   },
    //   {
    //     id: 3,
    //     name: "Thirumala Bakery",
    //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
    //     costForTwo: 40000,
    //     deliveryTime: 36,
    //     avgRating: "4.0"
    //   },
    //   {
    //     id: 4,
    //     name: "Pakka Local",
    //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
    //     costForTwo: 40000,
    //     deliveryTime: 36,
    //     avgRating: "5.0"
    //   },
    //   {
    //     id: 5,
    //     name: "Tenali Foods",
    //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
    //     costForTwo: 40000,
    //     deliveryTime: 36,
    //     avgRating: "2.8"
    //   },
    //   {
    //     id: 6,
    //     name: "Andhra Spicy Chicken",
    //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
    //     costForTwo: 40000,
    //     deliveryTime: 36,
    //     avgRating: "4.8"
    //   },
    // ]
  // )

  // let listOfRestaurants = [
  //   {
  //     id: 1,
  //     name: "KFC",
  //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
  //     costForTwo: 40000,
  //     deliveryTime: 36,
  //     avgRating: "3.5"
  //   },
  //   {
  //     id: 2,
  //     name: "Meghana Foods",
  //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
  //     costForTwo: 40000,
  //     deliveryTime: 36,
  //     avgRating: "3.8"
  //   },
  //   {
  //     id: 3,
  //     name: "Thirumala Bakery",
  //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
  //     costForTwo: 40000,
  //     deliveryTime: 36,
  //     avgRating: "4.0"
  //   },
  //   {
  //     id: 4,
  //     name: "Pakka Local",
  //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
  //     costForTwo: 40000,
  //     deliveryTime: 36,
  //     avgRating: "5.0"
  //   },
  //   {
  //     id: 5,
  //     name: "Tenali Foods",
  //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
  //     costForTwo: 40000,
  //     deliveryTime: 36,
  //     avgRating: "2.8"
  //   },
  //   {
  //     id: 6,
  //     name: "Andhra Spicy Chicken",
  //     cuisines: ["Burgers", "Biryani", "Snacks", "Fast Food"],
  //     costForTwo: 40000,
  //     deliveryTime: 36,
  //     avgRating: "4.8"
  //   },
  // ]

  const fetchData = async() => {
    const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4520253&lng=78.3742678&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
    const data = await response.json();
    console.log("data------", data?.data.cards[4].card?.card?.gridElements?.infoWithStyle?.restaurants)
    setListOfRestaurants(data?.data.cards[4].card?.card?.gridElements?.infoWithStyle?.restaurants)

  }

  useEffect(() => {
    fetchData();
  }, [])


  return (
    <div className='res-body'>
        <div className='filter'>
            <button className='filter-btn' onClick={() => {
            let  filteredRestaurants = listOfRestaurants.filter(
              (res) => res.avgRating >= 4
             )
             setListOfRestaurants(filteredRestaurants)
            }}> Top rated Restaurents</button> 
        </div>
        <div className='res-container'>
            {listOfRestaurants.map((restaurant) => (
              <>
               <RestaurentCard key={restaurant.id} resData= {restaurant}/>
              </>
             
            ))}
        </div>
        
    </div>
  )
}
