import { AiOutlineShoppingCart } from 'react-icons/ai';

const Card = ({
  imgName,
  title,
  setCounter,
  setCardDetails,
  index,
}) => {
  const cardCnt = () => {
    setCounter((prevCnt) => prevCnt + 1);
  };

  const addDetails = (imgName, title) => {
    setCardDetails((prevCard) => [
      ...prevCard,
      { imgName: imgName, title: title },
    ]);
  };

  return (
    <div className="Card-card" key={index}>
      <img src={imgName} alt="" />

      <div className="Card-content">
        <div>
          <h2>{title}</h2>
        </div>

        <div className="details flex">
          <div className="price">₹120</div>
          <button
            onClick={() => {
              cardCnt();
              addDetails(imgName, title);
            }}
          >
            <AiOutlineShoppingCart /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
