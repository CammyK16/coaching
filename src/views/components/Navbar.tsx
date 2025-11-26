import { Menu, MenuItem } from './daisyjsx/Menu';
import { Navbar, NavbarEnd, NavbarStart } from './daisyjsx/Navbar';
import type { Props } from 'daisy-jsx';
import { cn } from 'daisy-jsx';
import type { User } from '@/models/schema';

export default function NavbarComponent({
  className,
  pathname,
  user,
}: {
  className: string;
  pathname: string;
  user?: User;
}) {
  const baseRoutes = [
    { path: '/', name: 'Dashboard', focus: /^\/$/ },
  ];

  const authRoute = user
    ? [
        {
          path: `/user/${user.uid}`,
          name: 'Profile',
          focus: new RegExp(`^/user/${user.uid}$`),
        },
        { path: '/user/logout', name: 'Logout', focus: /^\/logout.*/ },
      ]
    : [{ path: '/user/login', name: 'Login', focus: /^\/login.*/ }];


  const routes = [...baseRoutes, ...authRoute];

  return (
    <Navbar className={cn('bg-base-200 z-50', className)}>
      <NavbarStart className="basis-[200px] shrink-0">
        <a href="/">
          <img
            src="/static/images/img_logo.png"
            alt="social pocket"
            width={200}
          />
        </a>
      </NavbarStart>
      <NavbarEnd className="basis-full">
        {/* Desktop Menu */}
        <Menu className="longNavBar absolute flex flex-row text-lg font-bold text-primary justify-between invisible">
          <>
            {routes.map(route => {
              const isSelected = !!pathname.match(route.focus);
              return (
                <MenuItem
                  href={route.path}
                  className={isSelected ? 'text-2xl font-extrabold' : ''}
                >
                  {route.name}
                </MenuItem>
              );
            })}
          </>
        </Menu>

        {/* Mobile dropdown menu */}
        <details
          id="#navDropdown"
          class="dropdown dropdown-end py-[2px] drop-shadow-md absolute invisible"
        >
          <summary class="btn m-1 text-lg font-bold text-primary">Menu</summary>
          <ul class="menu dropdown-content bg-base-200 rounded-box z-[1000] w-52 p-2 shadow">
            <>
              {routes.map(route => {
                const isSelected = !!pathname.match(route.focus);
                return (
                  <MenuItem
                    href={route.path}
                    className={
                      isSelected
                        ? 'text-2xl font-extrabold my-1 text-primary bg-[#dfcfcf]'
                        : 'text-xl my-1 font-medium text-primary shadow bg-[#f5eeed]'
                    }
                  >
                    {route.name}
                  </MenuItem>
                );
              })}
            </>
          </ul>
          <div
            class="fixed -top-2 -right-2 w-screen h-screen"
            onclick="this.parentElement.removeAttribute('open')"
          />
        </details>
      </NavbarEnd>
    </Navbar>
  );
}
