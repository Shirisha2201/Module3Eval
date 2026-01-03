import { useState } from "react";

const RestaurantForm = ({initialData = {}, onSubmit})=>{
    const[form, setForm] = useState({
        restaurantName: initialData.restaurantName ||"",
        address: initialData.address || "",
        type: initialData.type || "",
        parkingLot: initialData.parkingLot ?? "",
        image: initialData.image||"https://coding-platform.s3.amazonaws.com/dev/lms/tickets/7524df6e-46fa-4506-8766-eca8da47c2f1/2izhqnTaNLdenHYF.jpeg"
    });

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

    const submit = ()=>{
        if(Object.values(form).some(v=>v==="")) return alert("Fill all fields");
        onSubmit(form);
    };
    return(
        <div>
            <input name="restaurantName" value={form.restaurantName} onChange={handleChange} placeholder="Name" />
            <input name="address" value={form.address} onChange={handleChange} placeholder="Address" />
            <select name="type" value={form.type} onChange={handleChange}>
                <option value="">Select Type</option>
                <option>Rajasthani</option>
                <option>Gujarati</option>
                <option>Mughlai</option>
                <option>Jain</option>
                <option>Thai</option>
                <option>North Indian</option>
                <option>South Indian</option>
            </select>
            <button onClick={submit}>Submit</button>
        </div>
    );
};