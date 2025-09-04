import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {getOneProduct, editProduct} from "../../store/products/productsAction";
import {clearOneProductState} from "../../store/products/productSlice";
import style from '../../style/productEdit.module.css'

const productEdit = () => {
    const {loading, getOneProduct} = useSelector((state) => state.products);
    const [product, setProduct] = useState(oneProduct);
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        dispatchEvent(getOneProduct({id}));
        return () => dispatchEvent(clearOneProductState());
            }, []);

            useEffect(() => {
                if(oneProduct) {setProduct(oneProduct)}
            }, [oneProduct])
}