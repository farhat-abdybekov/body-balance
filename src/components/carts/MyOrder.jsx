import React, {useEffect} from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOneOrder, getOrders } from "../../store/cart/cartAction";
import MyOrderItem from "./MyOrderItem";
import style from '../../style/myOrder.module.css'

const MyOrderItem = () => {
    const {loading, orders} = userSelektor(state => state.cart);

    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getOrders());
    }, []);
    return (
        <div className={style.MyOrder_main}>
            <div className={style.MyOrderCotainer}>
                <h2 className={style.MyOrderHeader}>My Orders</h2>
                <ul className={style.MyOrderList}>
                    {orders.map(order => (
                        <li key={order.id} className={style.MyOrderItem}>
                            <MyOrderItem cart={order.cart}/>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default MyOrder;