import React, { useState } from 'react';

import { Collapse, Button, CardBody, Card, Badge, Tooltip } from 'reactstrap';

import TopAssetsList from '../top-assets-list';

import { servicePath } from '../../constants/defaultValues';

import IntlMessages from '../../helpers/IntlMessages';

import '../../components/map-default-panel.css';
import Statistics from '../statistics';
import EventsList from '../events-list';
import { useEffectAsync } from '../../helpers/useEffectAsync';

const taUrl = `${servicePath}/top-assets`;

const statUrl = `${servicePath}/statistics`;

const eventstUrl = `${servicePath}/events`;

const MapDefaultPanel = (props) => {
  const { visibleSideBarMenu } = props.data.SidebarMenuReducer;

  const [selectedAccordion, setSelectedAccordion] = useState([1]);

  const [tooltipOpen, setTooltipOpen] = useState(false);

  // eslint-disable-next-line no-unused-vars
  const [tops, setTops] = useState([]);

  const [stats, setStats] = useState([]);

  const [events, setEvents] = useState([]);

  const toggleTooltip = () => setTooltipOpen(!tooltipOpen);

  const handleRemoveAccordion = (i) => {
    let oldSelected = [...selectedAccordion];
    let index = oldSelected.indexOf(i);

    if (index !== -1) {
      setSelectedAccordion(selectedAccordion.filter((e) => e !== i));
    } else {
      setSelectedAccordion([...selectedAccordion, i]);
    }
  };

  const accordionExist = (i) => {
    let selected = [...selectedAccordion];
    let index = selected.indexOf(i);
    return index > -1;
  };

  useEffectAsync(async () => {
    let isSubscribed = true;
    const response = await fetch(`${taUrl}`);
    if (response.ok) {
      if (isSubscribed) {
        setTops(await response.json());
      }
    }
    return () => (isSubscribed = false);
  }, []);

  useEffectAsync(async () => {
    let isSubscribed = true;
    const response = await fetch(`${statUrl}`);
    if (response.ok) {
      if (isSubscribed) {
        setStats(await response.json());
      }
    }
    return () => (isSubscribed = false);
  }, []);

  useEffectAsync(async () => {
    let isSubscribed = true;
    const response = await fetch(`${eventstUrl}`);
    if (response.ok) {
      if (isSubscribed) {
        setEvents(await response.json());
      }
    }
    return () => (isSubscribed = false);
  }, []);

  return (
    <div
      className={`map-default-panel ${visibleSideBarMenu ? 'show-side' : ''}`}
    >
      <div className='panel-border'>
        <Button
          id='most-tracked-items'
          className={`panel-header ${accordionExist(1) ? '' : 'close'}`}
          onClick={(e) => handleRemoveAccordion(1)}
          aria-expanded={accordionExist(1)}
        >
          <IntlMessages id='panel.head.assets' />
          <Badge id='hint-top-5' className='hint-badge'>
            <i className='simple-icon-question' />
          </Badge>
          <Tooltip
            placement='bottom'
            isOpen={tooltipOpen}
            autohide={false}
            target='hint-top-5'
            toggle={toggleTooltip}
          >
            <IntlMessages id='panel.fav.hint' />
          </Tooltip>
          <span className='panel-icons'>
            <i
              className='dropdown-icon-down'
              aria-expanded={accordionExist(1)}
            />
          </span>
        </Button>
        <Collapse id='most-tracked-items' isOpen={accordionExist(1)}>
          <Card>
            <CardBody>
              <TopAssetsList items={tops} />
            </CardBody>
          </Card>
        </Collapse>
      </div>
      <div className='panel-border'>
        <Button
          id='statistics'
          className={`panel-header ${accordionExist(2) ? '' : 'close'}`}
          onClick={(e) => handleRemoveAccordion(2)}
          aria-expanded={accordionExist(2)}
        >
          <IntlMessages id='panel.head.statistics' />
          <Badge pill>
            <IntlMessages id='panel.head.live' />
          </Badge>
          <span className='panel-icons'>
            <i
              className='dropdown-icon-down'
              aria-expanded={accordionExist(2)}
            />
          </span>
        </Button>
        <Collapse id='statistics' isOpen={accordionExist(2)}>
          <Card>
            <CardBody>
              <Statistics data={stats} />
            </CardBody>
          </Card>
        </Collapse>
      </div>
      <div className='panel-border'>
        <Button
          id='events'
          className={`panel-header ${accordionExist(3) ? '' : 'close'}`}
          onClick={(e) => handleRemoveAccordion(3)}
          aria-expanded={accordionExist(3)}
        >
          <IntlMessages id='panel.head.events' />
          <Badge pill>
            <IntlMessages id='panel.head.live' />
          </Badge>
          <span className='panel-icons'>
            <i
              className='dropdown-icon-down'
              aria-expanded={accordionExist(3)}
            />
          </span>
        </Button>
        <Collapse id='events' isOpen={accordionExist(3)}>
          <Card>
            <CardBody>
              <EventsList data={events} />
            </CardBody>
          </Card>
        </Collapse>
      </div>
    </div>
  );
};

export default MapDefaultPanel;
