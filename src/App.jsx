import './App.css';
import { useState, useEffect } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from './components/Image';
import axios from 'axios';

function App() {
  const [MyProduct, setMyProduct] = useState([]);

  useEffect(() => {
    async function all() {
      try {
        const res = await axios.get("https://pallabmridha.github.io/Demo-API/data/index.json");
        setMyProduct(res.data.data); 
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    all();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000
  };

  return (
    <div className="py-6">
      <div className="max-w-[1170px] m-auto">
        <h1 className="pb-5">My API Project</h1>
         <Slider {...settings} className={``}>
      
         
          {MyProduct.map((item) => (
            <div key={item.id} className={``}>
              <Image className={`h-[164px] `} src={item.image} />
              <h1 className=''>{item.name}</h1>
              <h2>{`${item.price}$`}</h2>
            </div>
          ))}
      
        
          </Slider>
      </div>
    </div>
  );
}

export default App;
