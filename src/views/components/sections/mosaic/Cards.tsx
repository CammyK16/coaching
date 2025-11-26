import { Props } from 'daisy-jsx';
import { maxLength } from '../Frames';

type CardData = {
  orgname?: string | null;
  orgurl?: string | null;
  desc?: string | null;
  img?: string | null;
};

type CardWrapper = Props & {
  href: string;
}

type InfoBoxData = {
  orgname?: string | null;
  desc?: string | null;
};

// Safe maxLength wrapper to handle null/undefined
const safeMaxLength = (text?: string | null, length?: number) => {
  if (!text) return '';
  return maxLength(text, length || 120);
};

export const InfoBox = ({ orgname = '', desc = '' }: InfoBoxData) => (
  <div class="absolute w-full p-[--card-content-padding] transition-[--default-transition] bg-[#00000090] bottom-[0px]">
    <h6 class="text-white mb-3 text-base bold-font text-left tracking-[1px] uppercase">
      {orgname || 'Organization'}
    </h6>
    <p class="paragraph-font text-white m-3 text-base h-fit">
      {safeMaxLength(desc)}
    </p>
  </div>
);

const CardWrapper = ({href, className, children}: CardWrapper) => (
  <a href={href || '#'} class={`group overflow-hidden relative ${className}`}>
    <div
      class="mosaic_cards w-full h-full overflow-hidden relative"
      onmouseover="onHoverCard(this)"
      onmouseout="offHoverCard(this)"
    >
      {children}
    </div>
  </a>
);

export const SmallCards = ({ img, orgname, orgurl, desc }: CardData) => (
  <CardWrapper
    href={`/organisations/${orgurl || ''}`}
    className="w-full h-[--card-height] -md:h-[200px] mb-[--card-padding]"
  >
    <img
      src={img || '/static/images/placeholder.webp'}
      class="w-full h-full object-cover object-center group-hover:animate-cardOnHover [&:not(:hover)]:animate-cardOffHover"
      alt={orgname || 'Organization'}
    />
    <InfoBox orgname={orgname} desc={desc} />
  </CardWrapper>
);

export const SmallCardContainer = ({ children }: Props) => (
  <div class="flex w-[25%] -lg:w-[48%] -md:w-[100%] flex-col justify-between -md:px-[10px]">
    {children}
  </div>
);

export const MainCard = ({ img, orgname, orgurl, desc }: CardData) => (
  <CardWrapper
    href={`/organisations/${orgurl || ''}`}
    className="w-[45%] h-[calc(var(--card-height)*2+var(--card-padding))] -lg:w-full -lg:mb-6 -lg:order-[-1] -md:px-[10px]"
  >
    <img
      src={img || '/static/images/placeholder.webp'}
      class="w-full h-full object-cover object-center group-hover:animate-cardOnHover [&:not(:hover)]:animate-cardOffHover"
      alt={orgname || 'Organization'}
    />
    <InfoBox orgname={orgname} desc={desc} />
  </CardWrapper>
);

export const MajorCards = ({ img, orgname, orgurl, desc }: CardData) => (
  <a
    href={`/organisations/${orgurl || ''}`}
    className="w-[45%] -lg:w-full h-[calc(var(--card-height)*2+var(--card-padding))] mb-6"
  >
    <div
      class="mosaic_cards w-full h-full overflow-hidden relative"
      onmouseover="onHoverCard(this)"
      onmouseout="offHoverCard(this)"
    >
      <img
        src={img}
        class="w-full h-full object-cover object-center hover:animate-cardOnHover [&:not(:hover)]:animate-cardOffHover"
      />
      <InfoBox orgname={orgname} desc={maxLength(desc, 120)}></InfoBox>
    </div>
  </a>
);

export const MinorCards = ({ img, orgname, orgurl, desc }: CardData) => (
  <CardWrapper
    href={`/organisations/${orgurl || ''}`}
    className="w-[30%] -lg:w-[45%] -md:w-full h-[--card-height] -md:h-[200px] mb-[--card-padding]"
  >
    <img
      src={img || '/static/images/placeholder.webp'}
      class="w-full h-full object-cover object-center group-hover:animate-cardOnHover [&:not(:hover)]:animate-cardOffHover"
      alt={orgname || 'Organization'}
    />
    <InfoBox orgname={orgname} desc={desc} />
  </CardWrapper>
);
