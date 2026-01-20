import { createContext, useState,useEffect } from "react";

export const Context=createContext(null)

const ContextProvider=({children})=>{
  const [item_list, setItemList] = useState([]);
  const[cartItems,setCartItems]=useState({});
  
  useEffect(() => {
  fetch("http://localhost:8080/products")
    .then(res => res.json())
    .then(data => {
      const mapped = data.map(item => ({
        pid: item.pid,
        pname: item.pname,
        price: item.price,
        description: item.description,
        category: item.category,
        status: item.status,
        image: `http://localhost:8080${item.image}` 
      }));
      setItemList(mapped);
    })
    .catch(err => console.error(err));
}, []);

  const addToCart = async(itemId) => {
  const product = item_list.find(item => item.pid === itemId);
  const customerId=localStorage.getItem("customerId");
  if(!customerId){
    alert("Please Login First");
    return;
  }

  await fetch(`http://localhost:8080/cart/add/${customerId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      productId: product.pid,
      productName: product.pname,
      price: product.price,
      quantity: 1
    })
  });
  setCartItems(prev => ({...prev,[itemId]: prev[itemId] ? prev[itemId] + 1 : 1}));
};
    // const removeFromCart=(itemId)=>{
    //     setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
    // }

    const removeFromCart = async (itemId) => {
      const customerId=localStorage.getItem("customerId");
      await fetch(`http://localhost:8080/cart/remove/${customerId}/${itemId}`, {
      method: "DELETE",
    });
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
   };

    const getTotalCartAmount=()=>{
        let totalAmount=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
              let itemInfo=item_list.find((product)=>product.pid===Number(item));
            totalAmount+=itemInfo.price*cartItems[item]; 
            }           
        }
        return totalAmount;
    }
    const contextValue={
        item_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount
    }
    return(
    <Context.Provider value={contextValue}>
        {children}
    </Context.Provider>
    )
}
export default ContextProvider;