import { DeleteButton } from '../../DeleteButton';
import { EditButton } from '../../EditButton';
import { maxLength } from '../Frames';

type PostData = {
  pubdate: string;
  img: string;
  title: string;
  desc: string;
  authorName: string;
  authorPFP: string;
  link: string;
  editingData: Array<any>
};

// editing data is an array of 4 elements
// [isEditing, itemId, itemType, org_id]
// For example: [true, '1', 'blog', '2']

function displayEditingButtons(editingData: Array<any>) {
  if (editingData[0] === true) {
    return (
      <div class="w-full h-fit absolute">
        <div class="absolute top-4 left-4 flex gap-2 z-10">
          <EditButton itemId={editingData[1]} itemType={editingData[2]} ></EditButton>
          <DeleteButton
            action={`/${editingData[2]}?org_id=${editingData[3]}&edit=true`}
            itemId={editingData[1]}
            itemType={editingData[2]}
            target="#orgContent"
          ></DeleteButton>
        </div>
      </div>
    )
  }
}

export const LargePostHor = ({
  pubdate,
  img,
  title,
  desc,
  authorName,
  authorPFP,
  link,
  editingData = [false, '', '', ''],
}: PostData, ) => (
  <div class="group mr-4 ml-4 mb-16 no-underline flex flex-row w-full h-[300px] -lg:h-[250px] -md:h-auto">
    {displayEditingButtons(editingData)}
    <a href={link} class="w-full">
      <div class="flex flex-row w-full justify-between -md:flex-col h-full">
        <div class="overflow-hidden relative w-[50%] -xl:w-[45%] -md:w-full">
          <div class="absolute bg-[#ffffffd0] rounded-sm top-4 right-4 leading-[1px] pl-2 pr-2 pt-3.5 pb-3.5 text-[#000000] z-[5] text-base bold-font w-max h-max">
            {pubdate}
          </div>
          <img
            src={img}
            class="bg-center w-full h-full object-cover overflow-hidden group-hover:animate-scaleOnHover [&:not(:hover)]:animate-scaleOffHover -md:h-[200px]"
          ></img>
        </div>
        <div class="flex flex-col my-5 h-fit gap-2 w-[45%] -xl:my-3 -xl:gap-1 -xl:w-[50%] -md:w-full justify-between">
          <div>
            <h6 class="text-[32px] pb-3 -xl:text-[25px] -xl:pb-2  transition-[--default-transition] bold-font group-hover:animate-greenOnHover [&:not(:hover)]:animate-greenOffHover">
              {maxLength(title, 32)}
            </h6>
            <p class="paragraph-font text-[25px] -xl:text-2xl text-[#000000AA]">
              {maxLength(desc, 120)}
            </p>
          </div>
          <div class="flex items-center relative">
            <img
              src={authorPFP}
              class="w-12 h-12 flex justify-center items-center rounded-full overflow-hidden object-cover object-center"
            ></img>
            <p class="text-base text-[#000000AA] ml-3">By {authorName}</p>
          </div>
        </div>
      </div>
    </a>
  </div>
);

export const SmallPostHor = ({
  pubdate,
  img,
  title,
  desc,
  authorName,
  authorPFP,
  link,
}: PostData, editingData: Array<any> = [false, '', '', '']) => (
  <div class="group w-full mx-4 -lg:mx-2 mb-8 no-underline flex flex-row h-[250px] -xl:h-[225px] -lg:h-auto -md:h-[400px]] -lg:w-[45%] -md:w-full">
    <a
      href={link}
      class="flex flex-row w-full -lg:flex-col justify-between -lg:justify-normal"
    >
      {displayEditingButtons(editingData)}
      <div class="overflow-hidden relative w-[50%] -xl:w-[45%] -lg:w-[100%] -lg:h-[200px]">
        <div class="absolute bg-[#ffffffd0] rounded-sm top-4 left-4 leading-[1px] pl-2 pr-2 pt-3.5 pb-3.5 text-[#000000] z-[5] text-base bold-font w-max h-max">
          {pubdate}
        </div>
        <img
          src={img}
          class="object-cover w-full h-full object-center group-hover:animate-scaleOnHover [&:not(:hover)]:animate-scaleOffHover"
        ></img>
      </div>
      <div class="flex flex-col my-3 gap-2 w-[45%] -xl:my-2 -xl:gap-1 -xl:w-[50%] -lg:w-[100%] justify-between">
        <div>
          <h6 class="text-2xl pb-3 -xl:text-xl -xl:pb-2 transition-[--default-transition] bold-font group-hover:animate-greenOnHover [&:not(:hover)]:animate-greenOffHover">
            {maxLength(title, 32)}
          </h6>
          <p class="paragraph-font text-xl -xl:text-base text-[#000000AA]">
            {maxLength(desc, 120)}
          </p>
        </div>
        <div class="flex items-center relative">
          <img
            src={authorPFP}
            class="w-12 h-12 flex justify-center items-center rounded-full overflow-hidden object-cover object-center"
          ></img>
          <p class="text-base text-[#000000AA] ml-3">By {authorName}</p>
        </div>
      </div>
    </a>
  </div>
);
