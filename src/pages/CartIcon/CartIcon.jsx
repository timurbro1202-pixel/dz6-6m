import { Link } from "react-router-dom";
import { cartStore } from "../../store/store";
import './CartIcon.scss'
import image from './image.png'

const CartIcon = () => {
  const cartList = cartStore((s) => s.cartList);

  const totalCount = cartList.reduce((acc, item) => acc + item.count, 0);


  const visibleCount = totalCount > 9 ? "9+" : totalCount;

  return (
    <Link to="/cart" className="cart-icon">
      <img src={image} alt="cart" className="cart-img" />
      {totalCount > 0 && (
        <span className="cart-count">{visibleCount}</span>
      )}
    </Link>
  );
};

export default CartIcon;
