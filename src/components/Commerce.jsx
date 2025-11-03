import React from "react";

const Commerce = ({ title, price, discountPrice }) => {
  return (
    <div>
      {discountPrice && (
        <div>
          <p>{title}</p>
          <del>
            <p>{price}</p>
          </del>
          <p>Discount Price: {discountPrice}</p>
        </div>
      )}
      {!discountPrice && (
        <div>
          <p>{title}</p>
          <p>{price}</p>
        </div>
      )}
      {/* <p>{title}</p>
      <p>{price}</p>
      <button>Add to cart</button> */}
    </div>
  );
};

export default Commerce;
