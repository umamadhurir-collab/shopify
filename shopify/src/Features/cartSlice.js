import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const itemIndex = state.products.find((item) => item.id === newItem.id);
      if (itemIndex) {
        itemIndex.quantity++;
        itemIndex.totalPrice += newItem.price;
      } else {
        state.products.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          totalPrice: newItem.price,
          quantity: 1,
          image: newItem.image,
        });
      }
      state.totalPrice = state.products.reduce(
        (sum, item) => sum + item.totalPrice,
        0
      );
      state.totalQuantity = state.products.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
    },
    delItem(state, action) {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
      state.totalPrice = state.products.reduce(
        (sum, item) => sum + item.totalPrice,
        0
      );
      state.totalQuantity = state.products.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
    },
    incQuantity(state, action) {
      const item = state.products.find((p) => p.id === action.payload);
      if (item) {
        item.quantity++;
        item.totalPrice += item.price;
      }
      state.totalPrice=state.products.reduce((sum,item)=>sum+item.totalPrice,0)
      state.totalQuantity= state.products.reduce((sum,item)=>sum+item.quantity,0)
    },
    decQuantity(state,action){
      const item=state.products.find(p=>p.id===action.payload)
      if(item && item.quantity>1){
        item.quantity--
        item.totalPrice-=item.price
      }else{
        state.products=state.products.filter(p=>p.id!==action.payload)
      }
      state.totalPrice=state.products.reduce((sum,item)=>sum+item.totalPrice,0)
      state.totalQuantity=state.products.reduce((sum,item)=>sum+item.quantity,0)
    }
  },
});

export const { addToCart, delItem,decQuantity,incQuantity } = cartSlice.actions;
export default cartSlice.reducer;
