type PostData = {
  id: string;
  date: string;
  shape: string;
  img: string;
  country: string;
  city: string;
  state: string;

};

export const SmallPost = ({
  id,
  date,
  shape,
  img,
  country,
  city,
  state,
}: PostData) => (
  <div class="group mr-4 ml-4 mb-8 no-underline flex flex-col -2xl:w-[calc((100%/4)-(16px*2))] -xl:w-[calc((100%/3)-(16px*2))] -lg:w-[calc((100%/2)-32px)] -md:w-[calc(100%-32px)]">
    <Post
      id={id}
      date={date}
      shape={shape}
      img={img}
      country={country}
      city={city}
      state={state}
    />
  </div>
);

export const Post = ({
  id,
  date,
  shape,
  img,
  country,
  city,
  state,
}: PostData) => (
  <a href={`ufo/${id}`}>
    <div class="aspect-square flex-1 overflow-hidden relative">
      <div class="absolute bg-[#ffffffd0] rounded-sm top-4 left-4 leading-[1px] pl-2 pr-2 pt-3.5 pb-3.5 text-[#000000] z-[5] text-base bold-font w-max h-max">
        {date}
      </div>
      <div>

      </div>
      <img
        src={img}
        class="bg-center w-full h-full object-cover overflow-hidden group-hover:animate-scaleOnHover [&:not(:hover)]:animate-scaleOffHover"
      ></img>
    </div>
    <div class="flex flex-col mt-5 gap-2 ">
      <h6 class="text-2xl transition-[--default-transition] bold-font group-hover:animate-greenOnHover [&:not(:hover)]:animate-greenOffHover">
        {(shape ? shape + ", ": "")}
        {(city ? city + ", ": "")}
        {(state ? state + ", ": "")}
        {(country ? country + ", ": "")}
      </h6>
    </div>
  </a>
);
