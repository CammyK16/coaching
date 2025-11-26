import { Context } from 'hono';
import { PostFrame } from '@/views/components/sections/Frames';
import {
  Sidebar,
  TextField,
  DateField,
  IntegerField,
  SidebarContainer,
  PageContent,
  MainSidebarSection,
  SecondarySidebarSection,
} from '@/views/components/filter/SideBar';
import { sightings } from '@/models/schema';
import { like, and, gte, lte } from 'drizzle-orm';
import { getDB } from '@/models/db';
import { SmallPost } from '@/views/components/SmallPost';


const DEFAULT_EVENT_IMAGE = '/static/images/event_default.webp';

const fetchAndRenderSightings = async (c: Context, data: any) => {
  const db = getDB(c.env);
  let query = db
    .select()
    .from(sightings)
    .limit(50);

  const conditions = [];
  if (data.country) {
    conditions.push(like(sightings.country, `%${data.country}%`));
  }
  if (data.state) {
    conditions.push(like(sightings.state, `%${data.state}%`));
  }
  if (data.city) {
    conditions.push(like(sightings.city, `%${data.city}%`));
  }
  if (data.time) {
    conditions.push(like(sightings.time, `%${data.time}%`));
  }
  if (data.duration) {
    conditions.push(like(sightings.duration, `%${data.duration}%`));
  }
  if (data.earlyDate) {
    conditions.push(gte(sightings.time, data.earlyDate));
  }
  if (data.laterDate) {
    conditions.push(lte(sightings.time, data.laterDate));
  }
  


  if (conditions.length > 0) {
    query = query.where(and(...conditions));
  }

  let processedResults = await query.all();
  let imageUrl = DEFAULT_EVENT_IMAGE;

  // Sort events by date
  processedResults.sort(
    (a, b) =>
      new Date(a.date).getTime() -
      new Date(b.date).getTime(),
  );

  let htmlOut: any[] = [];

  if (processedResults.length === 0) {
    return noResults("There are no events that match your search terms");
  }

  let displayedSightings: any = [];

  processedResults.forEach(sighting => {
    displayedSightings.push(
      <SmallPost
      id={sighting.id}
      date={sighting.date}
      shape={sighting.shape}
      img={sighting.img}
      country={sighting.country}
      city={sighting.city}
      state={sighting.state}
      />,
    );
  });

  htmlOut.push(
    <PostFrame
      heading={"UFO SIghtings"}
      topOffset={"-40"}
      frameStyle="-lg:flex"
    >
      {displayedSightings}
    </PostFrame>,
  );

  return <>{htmlOut}</>;
};

export const onRequestPost = async (c: Context) => {
  try {
    const data = await c.req.parseBody();
    return c.render(await fetchAndRenderSightings(c, data));
  } catch (error) {
    console.error('Error executing query:', error);
    return c.json(
      { message: 'Error executing query', error: error.message },
      500,
    );
  }
};

export const onRequestGet = async (c: Context) => {
  try {
    const data = {};
    const events = await fetchAndRenderSightings(c, data);

    return c.render(
      <>
      <SidebarContainer>
        <Sidebar>
          <MainSidebarSection title="Search Events">
            {TextField({
              label: 'Country',
              id: 'country',
              placeholder: 'Enter country',
              showLabel: true,
            })}
            {TextField({
              label: 'State / Region',
              id: 'state',
              placeholder: 'Enter state / region',
              showLabel: true,
            })}
            {TextField({
              label: 'City',
              id: 'city',
              placeholder: 'Enter City',
              showLabel: true,
            })}
          </MainSidebarSection>
          <SecondarySidebarSection title="Filters">
            {TextField({
              label: 'Time',
              placeholder: 'Enter time...',
              id: 'time',
              showLabel: true,
            })}

            {TextField({
              label: 'Duration',
              id: 'duration',
              placeholder: 'Enter Duration',
              showLabel: true,
            })}

            {DateField({
              label: 'Enter Date Range',
              id: 'earlyDate',
              showLabel: true,
            })}

            {DateField({
              label: 'Later Date Range',
              id: 'laterDate',
              showLabel: false,
            })}

            <button
              type="submit"
              class="w-full mt-4 px-4 py-2 bg-blue-500 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition mb-16"
              hx-post="/"
              hx-trigger="click"
              hx-include="#sidebar-form"
              hx-target="#pageContent"
            >
              Filter
            </button>
          </SecondarySidebarSection>
        </Sidebar>
        <PageContent>{events}</PageContent>
      </SidebarContainer>
      </>
    );
  } catch (error) {
    console.error('Error fetching events:', error);
    return c.json(
      { message: 'Error fetching events', error: error.message },
      500,
    );
  }
};
