import {describe,it,expect} from 'vitest';
import {cartReducer,initialCart} from './cartReducer';

describe('cartReducer',()=>{
 it('adds and increments an item without exceeding stock',()=>{const item={product:'p1',quantity:1,stock:2};let state=cartReducer(initialCart,{type:'ADD_ITEM',item});state=cartReducer(state,{type:'ADD_ITEM',item});expect(state.items[0].quantity).toBe(2);state=cartReducer(state,{type:'INCREMENT_QUANTITY',product:'p1'});expect(state.items[0].quantity).toBe(2)});
 it('removes an item and clears the cart',()=>{let state={items:[{product:'p1',quantity:1}]};state=cartReducer(state,{type:'REMOVE_ITEM',product:'p1'});expect(state.items).toHaveLength(0);expect(cartReducer({items:[{product:'p1'}]},{type:'CLEAR_CART'})).toEqual(initialCart)});
});
