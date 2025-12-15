import data from "./data.js"
import "./index.css"
import React from 'react';
import PropTypes from 'prop-types';

function ShopData({data}) {
    return (
        <>
            <h1>Electronics Shop</h1>
            <ul>
                {data.map((el) => {
                    return (
                        <li>
                            <h3>{el.name}</h3>
                            <p>{el.model}</p>
                            <img src={el.image} alt="" width={300}/>
                            <p>{el.data_release}</p>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}
ShopData.propTypes = {
    image: PropTypes.string,
    name: PropTypes.string,
}
export default ShopData