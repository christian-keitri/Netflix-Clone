import { Link } from "react-router"
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css"
import { useEffect, useState } from "react";


const CardList = ({ title, category }) => {
  const [data, setData] = useState([]);
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3MjNlNzgzNjMyZjI1YTMyY2QxOWUxZTU3NzgwNzNiYSIsIm5iZiI6MTc1Njc5MDg5MC43MzUwMDAxLCJzdWIiOiI2OGI2ODA2YTM5YTIxMTVhYjgxZjJmNDQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.O13OTE9XskSJBwMbne99UKNVTjLi9Ffk5RQJ4BXG3Ec'
    }
  };
  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setData(res.results))
      .catch(err => console.error(err));

  }, [])




  return (
    <div className="text-white md:px-4">
      <h2 className="pt-10 pb-5 text-lg font-medium">
        {title}
      </h2>
      <Swiper slidesPerView={"auto"} spaceBetween={10} className="mySwiper">
        {data.map((item, index) => (
          <SwiperSlide key={index} className="max-w-72">
            <Link to={`/movie/${item.id}`}>



              <img src={`https://image.tmdb.org/t/p/w500${item.backdrop_path}`}
                alt=""
                className="h-44 w-full object-center object-cover" />
              <p className="text-center pt-2"> {item.original_title}</p>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default CardList