import { Props } from 'daisy-jsx';

export function SidebarContainer({ children }: Props) {
  return (
    <div
      id="sideflex"
      class="relative z-40 w-screen flex flex-1 -md:flex -md:flex-col -md:relative animationPosition"
      style="top:0px;"
    >
      {children}
    </div>
  );
}

export function Sidebar({ children }: Props) {
  return (
    <div
      id="sidebar"
      class="w-1/4 h-full flex fixed z-10 -xl:left-[-350px] -xl:w-[400px] -md:h-fit -md:relative -md:w-full -md:left-0 animationPosition no-scrollbar"
      data-collapsed="0"
    >
      <div class="bg-gray-50 w-full relative z-40 -xl:w-[400px] -md:w-full xl:h-screen left-0 overflow-hidden md:max-w-[350px]">
        <div class="shadow-md h-full w-full overflow-scroll no-scrollbar -xl:overflow-hidden flex -md:flex-col justify-center animationPosition ">
          <form
            id="sidebar-form"
            class="-md:flex flex-col justify-center w-full bg-gray-100"
          >
            {children}

            <button
              class="px-4 pb-2 bg-gray-50 flex flex-col items-center justify-center top-5 drop-shadow-md md:hidden"
              aria-label="Scroll to top"
              onclick="toggleSidebar()"
            >
              <p id="collapse_text" class="bold-font text-xl relative top-2">
                Filters
              </p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                class="w-6 h-6 hidden -md:inline"
                style="transform: rotate(180deg);"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
            </button>
            <div class="h-[120px] -md:h-0" />
          </form>
        </div>
      </div>
      <button
        class="bg-base-200 w-2 h-full transition-all animationPosition animationBGColor relative z-50 pointer-events-none -xl:pointer-events-auto -xl:w-[50px] -xl:bg-gray-50 -xl:hover:bg-gray-200 -md:hidden"
        onclick="toggleSidebar()"
      >
        <div class="flex h-full -md:h-auto">
          <div class="bg-gray-50 hover:bg-gray-200 animationBGColor rounded-full p-4 absolute hidden top-24 left-4 -xl:inline">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              class="w-12 h-12"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </button>
      <div
        id="sidebar-dark-effect"
        class="h-full bg-black opacity-20 fixed z-0 animationOpacity -md:hidden"
        style="top:0px; left:0px; display:none; opacity:0;"
        onclick="toggleSidebar()"
      ></div>
    </div>
  );
}

export function PageContent({ children }: Props) {
  return (
    <div class="w-full h-full flex-1 relative -z-10 flex">
      <div class="relative -z-10 w-1/3 max-w-[400px] -xl:w-[30px] -md:w-0" />
      <div
        id="pageContent"
        class="basis-full h-full -xl:w-full -md:relative -md:w-full -md:top-0 animationPosition min-h-screen"
      >
        {children}
      </div>
    </div>
  );
}

export function MainSidebarSection({ children, title }: Props) {
  return (
    <div class="bg-[#F4EFED] w-full flex justify-center">
      <div class="px-[10%] max-w-[600px] w-full">
        <SidebarTitle title={title} />
        <div class="mb-6">{children}</div>
      </div>
    </div>
  );
}

export function SecondarySidebarSection({ children, title }: Props) {
  return (
    <div class="bg-gray-100 w-full flex justify-center overflow-hidden">
      <div class="px-[10%] max-w-[600px] w-full">
        <div
          class="space-y-4 -md:overflow-hidden animationDimensions"
          style="height:0px;"
        >
          <div
            id="sidebar_collapsable"
            class="relative animationPosition pb-6"
            style="top:-500px;"
            onload="resizeSidebar()"
          >
            <SidebarTitle title={title} />
            <form id="sidebar-form">{children}</form>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarTitle(props: { title: string }) {
  return (
    <h2 class="text-2xl font-bold text-center text-primary pt-4">
      {props.title}
    </h2>
  );
}

export function TextField(props: {
  label: string;
  placeholder: string;
  id: string;
  showLabel: boolean;
}) {
  return (
    <>
      {props.showLabel ? (
        <label class="block text-sm font-medium mb-1 mt-3">{props.label}</label>
      ) : (
        <div class="h-3" />
      )}
      <input
        type="text"
        id={props.id}
        name={props.id}
        class="overflow-visible z-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary"
        placeholder={props.placeholder}
      />
    </>
  );
}

export function SelectField(props: {
  label: string;
  options: { value: string; label: string }[];
  id: string;
  showLabel: boolean;
}) {
  return (
    <>
      {props.showLabel ? (
        <label class="block text-sm font-medium mb-1 mt-3">{props.label}</label>
      ) : null}
      <select
        id={props.id}
        name={props.id}
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary"
      >
        {props.options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </>
  );
}

export function DateField(props: {
  label: string;
  id: string;
  showLabel: boolean;
}) {
  return (
    <>
      {props.showLabel ? (
        <label class="block text-sm font-medium mb-1 mt-3">{props.label}</label>
      ) : null}
      <input
        type="date"
        id={props.id}
        name={props.id}
        class="overflow-visible z-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary"
      />
    </>
  );
}

export function IntegerField(props: {
  label: string;
  id: string;
  min: number;
  max: number;
  step: number;
  showLabel: boolean;
}) {
  return (
    <>
      {props.showLabel ? (
        <label class="block text-sm font-medium mb-1 mt-3">{props.label}</label>
      ) : null}
      <input
        type="number"
        id={props.id}
        name={props.id}
        min={props.min}
        max={props.max}
        step={props.step}
        class="overflow-visible z-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-primary"
      />
    </>
  );
}
