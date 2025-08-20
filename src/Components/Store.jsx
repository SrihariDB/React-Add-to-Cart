import { AiOutlineShoppingCart } from 'react-icons/ai';
import Data from './ImageData';
import Card from './Card';
import { useEffect, useState } from 'react';

const Store = () => {
  const CNT_KEY = 'counter';
  const CART_KEY = 'cart';
  const DISPLAY_KEY = 'sidebar';

  const [counter, setCounter] = useState(() => {
    const savedValue = localStorage.getItem(CNT_KEY);
    return savedValue ? Number(savedValue) : 0;
  });

  const [cartDetails, setCardDetails] = useState(() => {
    const savedDetails = localStorage.getItem(CART_KEY);
    return savedDetails ? JSON.parse(savedDetails) : [];
  });

  const [isSidebar, setSidebar] = useState(() => {
    const savedState = localStorage.getItem(DISPLAY_KEY);
    return savedState ? Boolean(savedState) : false;
  });

  console.log(cartDetails);

  useEffect(() => {
    localStorage.setItem(CNT_KEY, counter);
    localStorage.setItem(
      CART_KEY,
      JSON.stringify(cartDetails)
    );
  }, [counter, cartDetails]);

  useEffect(() => {
    localStorage.setItem(DISPLAY_KEY, isSidebar);
  }, [isSidebar]);

  return (
    <>
      <header>
        <h2>React Store</h2>
        <div className="logo flex">
          <AiOutlineShoppingCart
            color="black"
            size={'1.2rem'}
            onClick={() => setSidebar((prev) => !prev)}
            style={{ cursor: 'pointer' }}
          />

          <div className="cart-cnt flex">{counter}</div>
        </div>
      </header>

      <main className="container flex">
        <div className="card-container">
          {Data.map(({ name, imgLink }, index) => (
            <Card
              imgName={imgLink}
              title={name}
              setCounter={setCounter}
              setCardDetails={setCardDetails}
              key={index}
            />
          ))}
        </div>

        <aside
          className="sidebar"
          style={{
            transform: !isSidebar
              ? 'translateX(-100%)'
              : 'translateX(0)',
          }}
        >
          {cartDetails.map(({ imgName, title }) => (
            <div className="cart-container">
              <div className="cart-details flex">
                <div>
                  <img src={imgName} alt="" />
                </div>

                <div className="title">{title}</div>
              </div>
            </div>
          ))}
        </aside>
      </main>
    </>
  );
};

export default Store;
