import type { Props } from 'daisy-jsx';

type MosaicFrame = Props & {
  heading: string;
  topOffset: string;
};

export function maxLength(string: string, length: number) {
  // Return empty string if null
  if (string === null) {
    return '';
  }

  try {
    if (string.length >= length) {
      return string.substring(0, 120) + '...';
    } else {
      return string;
    }
  } catch (error) {
    // Return empty string if error
    return '';
  }
}

export const Frame = ({
  children,
  heading,
  topOffset,
  className,
}: MosaicFrame) => (
  <div
    className={`${className} w-full flex flex-col h-fit pl-[6%] pr-[6%] pt-12 pb-12 relative my-auto -md:px-0`}
    style={{ top: `${topOffset}px` }}
  >
    <div className="max-w-[1170px] w-full ml-auto mr-auto flex flex-col flex-wrap justify-between">
      <h2 className="text-2xl ml-[-40px] mb-6 text-left tracking-[1px] uppercase heading-font -xl:w-full -xl:ml-0 -xl:text-center">
        {heading}
      </h2>
      {children}
    </div>
  </div>
);

export const MosaicFrame = ({
  children,
  heading,
  topOffset,
  frameStyle,
}: MosaicFrame) => (
  <Frame heading={heading} topOffset={topOffset} frameStyle={frameStyle}>
    <div className="max-w-[1170px] ml-auto mr-auto flex flex-row flex-wrap justify-between card-container">
      {children}
    </div>
  </Frame>
);

export const PostFrame = ({
  children,
  heading,
  topOffset,
  frameStyle,
}: MosaicFrame) => (
  <Frame heading={heading} topOffset={topOffset} className={`${frameStyle}`}>
    <div className="flex flex-wrap relative justify-around -md:mx-[10px]">{children}</div>
  </Frame>
);

export const PostFrameHor = ({
  children,
  heading,
  topOffset,
  frameStyle,
}: MosaicFrame) => (
  <Frame heading={heading} topOffset={topOffset} className={`${frameStyle}`}>
    <div className="flex flex-wrap justify-between -md:mx-[10px]">{children}</div>
  </Frame>
);
