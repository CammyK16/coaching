import {
  Sidebar,
  TextField,
  SelectField,
  SidebarContainer,
  PageContent,
  MainSidebarSection,
  SecondarySidebarSection,
} from './SideBar';

export default () => (
  <SidebarContainer>
    <Sidebar>
      <MainSidebarSection title="Search">
        {TextField({
          label: 'Search',
          placeholder: 'Enter Organisation...',
          id: 'search',
          showLabel: false,
        })}
      </MainSidebarSection>
      <SecondarySidebarSection title="Filters">
        {SelectField({
          label: 'Leadership',
          options: [
            { value: '', label: 'Select...' },
            { value: 'women_led', label: 'Women Led' },
            { value: 'disabled_led', label: 'Disabled Led' },
          ],
          id: 'leadership',
          showLabel: true,
        })}

        {SelectField({
          label: 'Beneficiaries',
          options: [
            { value: '', label: 'Select...' },
            { value: 'children', label: 'Children' },
            { value: 'animals', label: 'Animals' },
            {
              value: 'poverty_people',
              label: 'People Experiencing Poverty',
            },
          ],
          id: 'beneficiaries',
          showLabel: true,
        })}

        {SelectField({
          label: 'Legal Structure',
          options: [
            { value: '', label: 'Select...' },
            { value: 'cic', label: 'CIC' },
            { value: 'charity', label: 'Charity' },
          ],
          id: 'legalStructure',
          showLabel: true,
        })}
      </SecondarySidebarSection>
    </Sidebar>
    <PageContent>Page Content goes here!</PageContent>
  </SidebarContainer>
);
