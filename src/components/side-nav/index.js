import React from 'react';
import { NavLink, withRouter } from 'react-router-dom';
import { Nav, NavItem } from 'reactstrap';

import menuItems from '../../constants/menu';

import IntlMessages from '../../helpers/IntlMessages';

import './side-nav.css';

const SideNav = (props) => {
  const { visibleSideBarMenu } = props.data.SidebarMenuReducer;
  return (
    <div
      className={`side-nav__container map ${!visibleSideBarMenu ? 'hide' : ''}`}
    >
      <div className='side-nav-menu__container'>
        <Nav>
          {menuItems.map((item) => {
            return (
              <NavItem key={item.id}>
                <NavLink className='nav-link' to={item.to}>
                  <i className={item.icon} />
                  <IntlMessages id={item.Label} />
                </NavLink>
              </NavItem>
            );
          })}
        </Nav>
      </div>
    </div>
  );
};

export default withRouter(SideNav);
