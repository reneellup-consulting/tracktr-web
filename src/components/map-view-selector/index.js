import React, { useState } from 'react';

import {
  Dropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from 'reactstrap';

import IntlMessages from '../../helpers/IntlMessages';

import './map-view-selector.css';

const MapViewSelector = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggle = () => setDropdownOpen((prevState) => !prevState);

  return (
    <div className='map-view-selector'>
      <Dropdown className='map-selector' isOpen={dropdownOpen} toggle={toggle}>
        <DropdownToggle className='map-selector-toggle'>
          <span className='map-view-text'>
            <IntlMessages id='floating.selector.view' />
          </span>
          <span className='map-view-type-text'>
            <IntlMessages id='floating.selector.map' />
          </span>
          <span className='caret-icon'>
            <i
              className='map-view-icon dropdown-icon-down'
              aria-expanded={dropdownOpen}
            />
          </span>
        </DropdownToggle>
        <DropdownMenu className='mt-2' right>
          <div className='map-view-menu'>
            <div>
              <DropdownItem className='map-view-header' header>
                <div>
                  <IntlMessages id='floating.selector.listview' />
                </div>
              </DropdownItem>
              <div className='divider' />
              <DropdownItem className='map-view'>
                <IntlMessages id='floating.selector.list' />
              </DropdownItem>
              <div className='divider' />
              <DropdownItem className='map-view'>
                <IntlMessages id='floating.selector.pois' />
              </DropdownItem>
              <div className='divider' />
              <DropdownItem className='map-view'>
                <IntlMessages id='floating.selector.assets' />
              </DropdownItem>
            </div>

            <div>
              <DropdownItem className='map-view-header' header>
                <div>
                  <IntlMessages id='floating.selector.mapview' />
                </div>
              </DropdownItem>
              <div className='divider' />
              <DropdownItem className='map-view selected'>
                <IntlMessages id='floating.selector.mapdefault' />
              </DropdownItem>
              <div className='divider' />
              <DropdownItem className='map-view'>
                <IntlMessages id='floating.selector.multiselect' />
              </DropdownItem>
              <div className='divider' />
              <DropdownItem className='map-view' disabled></DropdownItem>
            </div>
          </div>
        </DropdownMenu>
      </Dropdown>
    </div>
  );
};

export default MapViewSelector;
