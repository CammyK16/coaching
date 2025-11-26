import { TabProps } from '@/interfaces';

export default ({ org_id }: TabProps) => (
  <div class="flex h-screen w-full mt-8">
    <div class="flex flex-col w-[70%] h-full mr-10">
      <div class="flex h-[30vh]">
        <div class="w-[40%] mb-3 mr-5">
          <img
            src="/static/images/wildOverview.jpg"
            class="object-center w-full"
          ></img>
        </div>

        <div class="w-[60%] mb-3">
          <div
            hx-get={`/organisations/${org_id}/overview/blurb/text`}
            hx-trigger="load"
            class=""
          />
        </div>
      </div>

      <div class="flex-1 h-auto">
        <div
          hx-get={`/organisations/${org_id}/overview/bio/text`}
          hx-trigger="load"
          class=""
        />
      </div>
    </div>

    <div class="flex flex-col w-[30%] h-full mr-10">
      <div class="w-full h-[30%] mb-2">
        <iframe
          class="object-cover object-center w-full h-full"
          src="https://www.youtube.com/embed/DB8L2LohNjs?si=LKmHNzumyIOtPVqW"
          title="YouTube video player"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
      <div class="w-full h-[30%] bg-slate-500 mb-2">googlemapsAPI</div>
      <div class="flex w-full items-center text-lg mb-2">
        Wild & Kind, 60 Brook Street G40 2AB
      </div>
      <div class="flex w-full items-center">
        <a
          href="//maps.google.com/maps?q=55.851381,-4.223373"
          class="w-full text-lg bg-primary hover:bg-primary text-black py-2 px-4 rounded flex justify-center items-center"
        >
          Get directions
        </a>
      </div>
    </div>
  </div>
);
