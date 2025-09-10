import React, {  useState } from 'react'
import './Add.css'
import { assets } from '../../assets/assets'
import axios from "axios"
import { toast } from 'react-toastify'
const Add = ({url}) => {
    


    const [image,setImage]= useState(false);

    const [data,setData]= useState({
        name:"",
        description:"",
        price:"",
        category:"Salad"
    })
    
    const onChangeHandler = (event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]:value}))
    }

        const onSumbitHandler = async(event)=>{
            event.preventDefalut();
            const formData = new FormData();
            FormData.append("name",data.name)
            FormData.append("description",data.description)
            FormData.append("price",Number(data.price))
            FormData.append("category",data.category)
            FormData.append("image",image)
            const response = await axios.post(`${url}/api/food/add`,formData);
            if(response.data.success){
                setData({name:"",
                    description:"",
                    price:"",
                    category:"Salad"})
                    setImage(false)
                    toast.success(response.data.message)
            }
        
            else{
                toast.error(response.data.message)

            }
        }
        
    

  return (
    <div className='add'>
        <form  className='flex-col' onSubmit={onSumbitHandler}>
            <div className="add-img-upload flex-col">
                <p>Upload Image</p>
                <label htmlFor="image">
                    <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
                </label>
                <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" hidden required/>
            </div>
            <div className="add-product-name flex-col">
                <p>Product Name</p>
                <input onChange={onChangeHandler} value={data.name} type="text" name='name' placeholder='Type here' />
            </div>
            <div className="add-product-description flex-col">
                <p>Product Description</p>
                <textarea  onChange={onChangeHandler} value={data.description}  name="description" rows={6}  placeholder='write content here' required> </textarea>
            </div>
            <div className="add-category-price">
                <div className="add-category flex-col">
                    <p>Product Category</p>
                    <select  onChange={onChangeHandler} name="category">
                        <option value="Biryani">Biryani</option>
                        <option value="Rolls">Rolls</option>
                        <option value="Burger">Burger</option>
                        <option value="Sandvich">Sandwitch</option>
                        <option value="Chilli Potato">Chilli Potato</option>
                        <option value="Momos">Momos</option>
                        <option value="Pasta">Pasta</option>
                        <option value="Noodles">Noodles</option>
                    </select>
                </div>
                <div className="add-price flex-col">
                    <p>Product price</p>
                    <input onChange={onChangeHandler} value={data.price} type="Number" name='price' placeholder='₹40' />
                </div>
            </div>
            <button type='submit' className='add-btn' >ADD</button>
        </form>
         
      
    </div>
  )
}

export default Add
