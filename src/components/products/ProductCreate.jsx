import React, {useState} from "react"
import { useDispatch } from "react-redux" 
import { useNavigate } from "react-router-dom"
import { createProduct } from "../../store/products/productsAction"
import style from '../../style/productCreate.module.css'

const productCreate = () => {
    const [product, setProduct] = useState({
        name: '',
        description: '',
        picture: '',
        price: '',
    });
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <div className={style.productCreate_main}>
            <div className={style.productCreateContainer}>
                <div className={style.productCreateForm}>
                    <h3>Create Card</h3>
                    <input
                    type="text"
                    placeholder="Name"
                    onChange={(e) => setProduct({ ...product, name:
                        e.target.value})}
                        />
                        <input
                        type="text"
                        placeholder="Description"
                        onChange={(e) => setProduct({...product,description: e.target.value})
                    }
                    />
                    <input
                    type="text"
                    placeholder="Picture"
                    onChange={(e) => setProduct({ ...product, picture: e.target.value})}
                    />
                    <input
                    type="number"
                    placeholder="Price"
                    onChange={(e) => setProduct({ ...product, price: e.target.value})}
                    />
                    <input
                    type="text"
                    placeholder="Category"
                    onChange={(e) =>
                        setProduct({ ...product, category: e.target.value.toLocaleLowerCase()})
                    }
                    />
                    <button 
                    onClick={() => {
                        dispatch(createProduct(product));
                        navigate('/products')
                    }}
                    >
                        Create
                    </button>
                </div>
            </div>
        </div>
    )
}

export default productCreate;
