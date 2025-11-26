import { SmallCards, MainCard, SmallCardContainer } from './Cards';
import { MosaicFrame } from '../Frames';

export default () => (
  <MosaicFrame heading="Featured Organisations" topOffset="15">
    <SmallCardContainer>
      <SmallCards
        orgname="Stitch The Gap"
        orgurl="stitchthegap"
        desc=""
        img="stitchthegap.jpg"
      />
      <SmallCards
        orgname="Wild & Kind"
        orgurl="wildandkind"
        desc=""
        img="wildandkind.jpg"
      />
    </SmallCardContainer>
    <MainCard
      orgname="Narture"
      orgurl="narture"
      desc="Set up in June 2020 during the COVID-19 pandemic, founded by artist father and daughter team Robert and Saskia Singer. The project evolved  initially from occupying empty town cen..."
      img="narture.jpg"
    />
    <SmallCardContainer>
      <SmallCards
        orgname="Girls Rock Glasgow"
        orgurl="girlsrockglasgow"
        desc=""
        img="girlsrockglasgow.jpg"
      />
      <SmallCards
        orgname="Colour Ways"
        orgurl="colourways"
        desc=""
        img="colourways.jpg"
      />
    </SmallCardContainer>
  </MosaicFrame>
);
