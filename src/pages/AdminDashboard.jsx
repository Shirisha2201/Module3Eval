import { useState } from "react";
import { RestaurantForm } from "../components/RestaurantForm";
import { RestaurantCard } from "../components/RestaurantCard";
import{ getRestaurants, saveRestaurants} from "../utils/storage";

const AdminDashboard =()=>{
    const [restaurants, setRestaurants]= useState(getRestaurants());

    const addRestaurant = (restaurant) => {
        const updated = [...restaurants, restaurant];
        setRestaurants(updated);
        saveRestaurants(updated);
    };
    const deleteRestaurant = (id) => {
        const updated = restaurants.filter((r)=>r.id!==id);
        setRestaurants(updated);
        saveRestaurants(updated);
    }; 
    return(
        <div style={{padding: 20}}>
            <h2>Admin Dashboard</h2>
            <RestaurantForm addRestaurant={addRestaurant}/>

            {restaurants.map((r)=>(
                <RestaurantCard key={r.id} restaurant={r} isAdmin deleteRestaurant={deleteRestaurant}/>
            ))}
        </div>
    );
};
export default AdminDashboard;