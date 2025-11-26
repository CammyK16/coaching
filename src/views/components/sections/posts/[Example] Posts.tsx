import { LargePost, SmallPost } from './Posts';
import { PostFrame } from '../Frames';

export default () => (
  <PostFrame heading="Featured Organisations" topOffset="15">
    <LargePost
      pubdate="April 7th, 2022"
      img="/static/images/hp_temp_anatterwithdoyenne.webp"
      title="A Natter with Doyenne"
      desc="Wild & Kind sit down with Doyenne; a skateboarding brand run by women, founded in 2017 in Glasgow, Scotland. Doyenne design inclusive gender neutral clothing and skateboards, made..."
      authorName="Rachel Watson"
      authorPFP="/static/images/hp_temp_rachel.webp"
    />
    <SmallPost
      pubdate="Feb 11th, 2022"
      img="/static/images/hp_temp_startingYourOwnEthicalClothingBrandIn2022.png"
      title="Starting your own Ethical Clothing Brand in 2022"
      desc="The COVID-19 health crisis and changing economic climate have seen the rebirth of the side hustle. Wild & Kind's Rachel Watson explains how to launch your own clothing brand ethically in 2022."
      authorName="Rachel Watson"
      authorPFP="/static/images/hp_temp_rachel.webp"
    />
    <SmallPost
      pubdate="Jan 28th, 2022"
      img="/static/images/hp_temp_goingGreenNotJustForTheBigBrands.png"
      title="Going Green Not Just For The Big Brands"
      desc="For consumers, sustainability has also become an increasingly significant factor when purchasing goods and services. More so than ever, people are looking to buy from brands that can prove their environmental and social impact."
      authorName="Trudi Donahue"
      authorPFP="/static/images/hp_temp_trudi.webp"
    />
  </PostFrame>
);
