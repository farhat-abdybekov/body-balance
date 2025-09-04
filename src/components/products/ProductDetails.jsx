import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getOneProduct } from "../../store/products/productsAction";
import { clearOneProductState } from "../../store/products/productsSlice";
import style from '../../style/productDetails.module.css';

const ProductDetails = () => {
  const { loading, oneProduct } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    dispatch(getOneProduct({ id }));
    return () => {
      dispatch(clearOneProductState());
    };
  }, [dispatch, id]);

  return (
    <>
      {loading ? (
        <h3>Loading...</h3>
      ) : (
        <>
          {oneProduct && (
            <div className={style.productDetails_main}>
                <div className={style.ProductDetailsContainer}>
                    <img
                    className={style.productImage}
                    src={style.productImage}
                    alt=""
                    width="350"
                    height="350"
                    />
                    <h3 className={style.productName}>{oneProduct.name}</h3>
                    <h3 className={style.productPrice}>
                        {oneProduct.price} USD</h3>
                        <p className={style.productDescription}>
                            {oneProduct.description}</p>
                     </div>
              
            </div>
          )}
        </>
      )}
    </>
  );
};

export default ProductDetails;