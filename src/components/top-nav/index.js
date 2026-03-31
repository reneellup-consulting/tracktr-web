import { useEffect } from 'react';
import Logo from '../../assets/svg/logo.svg';
import {
  Nav,
  NavItem,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';
import { Sling as Hamburger } from 'hamburger-react';
import { NavLink } from 'react-router-dom';

import menuItems from '../../constants/menu';

import IntlMessages from '../../helpers/IntlMessages';

import './top-nav.css';

const TopNav = (props) => {
  const { visibleSideBarMenu } = props.data.SidebarMenuReducer;

  const getWidth = () =>
    window.innerWidth ||
    document.documentElement.clientWidth ||
    document.body.clientWidth;

  useEffect(() => {
    const setSideNav = () => {
      if (getWidth() > 1300) {
        props.onShowSideBarMenu(false);
      }
    };
    const resizeListener = () => {
      setTimeout(() => {
        if (getWidth() > 1300) {
          props.onShowSideBarMenu(false);
        }
      }, 1000);
    };
    window.addEventListener('resize', resizeListener);
    setSideNav();

    return () => {
      window.removeEventListener('resize', resizeListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className='top-nav map'>
      <div className='top-nav__container'>
        <div className='top-nav__left'>
          <div className='sling d-none'>
            <Hamburger
              toggled={visibleSideBarMenu}
              toggle={() => props.onShowSideBarMenu(!visibleSideBarMenu)}
            />
          </div>
          <NavLink className='top-nav__logo' to='#'>
            <img src={Logo} alt='Logo' />
          </NavLink>
          <div className='nav-links_container'>
            <Nav className='nav'>
              {menuItems.map((item) => {
                return (
                  <NavItem key={item.id}>
                    <NavLink className='nav-link' to={item.to}>
                      <i className={item.icon} />
                      <span>
                        <IntlMessages id={item.Label} />
                      </span>
                    </NavLink>
                  </NavItem>
                );
              })}
            </Nav>
          </div>
        </div>
        <div className='top-nav__right'>
          <div className='user-link__container'>
            <nav className='user-nav'>
              <UncontrolledDropdown>
                <DropdownToggle className='user-btn__container'>
                  <i className='iconsminds-male-2' />
                  <div className='user-text pt-3'>
                    <span>rlllup</span>
                    <p>Administrator</p>
                  </div>
                </DropdownToggle>
                <DropdownMenu className='mt-0' right>
                  <DropdownItem className='email-holder'>
                    <div className='fw-bolder'>
                      <IntlMessages id='user.menu.email' />
                    </div>
                    <span className='email-text pt-1'>
                      demo@gavellogistics.com
                    </span>
                  </DropdownItem>
                  <DropdownItem>
                    <IntlMessages id='user.menu.account' />
                  </DropdownItem>
                  <DropdownItem className='account-action-holder'>
                    <span className='change-password-btn'>
                      <IntlMessages id='user.menu.change-password' />
                    </span>
                    <NavLink to='/auth/login' className='logout-btn'>
                      <span>
                        <IntlMessages id='user.menu.logout' />
                      </span>
                    </NavLink>
                  </DropdownItem>
                  <DropdownItem divider />
                  <DropdownItem>
                    <IntlMessages id='user.menu.use-management' />
                  </DropdownItem>
                  <DropdownItem>
                    <IntlMessages id='user.menu.geo-management' />
                  </DropdownItem>
                  <DropdownItem>
                    <IntlMessages id='user.menu.drivers-list' />
                  </DropdownItem>
                  <DropdownItem>
                    <IntlMessages id='user.menu.points-interest' />
                  </DropdownItem>
                  <DropdownItem divider />
                  <DropdownItem>
                    <IntlMessages id='user.menu.settings' />
                  </DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            </nav>
          </div>
          <div className='headerDivider' />
          <div className='utc-time__container'>
            <span className='fs-6 pt-1'>UTC</span>
            <span className='fs-4 px-1'>22:15</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
