import { getRestaurants } from "../utils/storage";

const CustomerDashboard =()=> {
    const restaurants = getRestaurants();
    return(
        <div style={{padding:20}}>
            <h2>Customer Dashboard</h2>

            {restaurants.length ===0 && <p>No restaurants available</p>}
            {restaurants.map((r)=>(
                <div key={r.id}>
                    <h4>{r.name}</h4>
                    <p>{r.location}</p>
                </div>
            ))}
        </div>
    );
};
export default CustomerDashboard;