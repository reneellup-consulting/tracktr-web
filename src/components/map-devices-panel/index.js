import React, { useState } from 'react';
import { Collapse, Button, CardBody, Card } from 'reactstrap';
import { connect, useDispatch, useSelector } from 'react-redux';
import { useEffectAsync } from '../../helpers/useEffectAsync';
import { refreshDevices } from '../../redux/actions/DevicesActions';

import '../../components/map-default-panel.css'
import DevicesList from '../devices-list';

const MapDevicePanel = (props) => {
  const { visibleSideBarMenu } = props.data.SidebarMenuReducer;

  const [selectedAccordion, setSelectedAccordion] = useState([1]);

  // const [tooltipOpen, setTooltipOpen] = useState(false);

  // const toggleTooltip = () => setTooltipOpen(!tooltipOpen);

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

  const dispatch = useDispatch();

  const devices = useSelector((state) =>
    Object.values(state.DevicesReducer.devices)
  );

  useEffectAsync(async () => {
    const response = await fetch('/api/devices');
    if (response.ok) {
      dispatch(refreshDevices(await response.json()));
    }
  }, []);

  return <div className={`map-default-panel ${visibleSideBarMenu ? 'show-side' : ''}`}>
      <div className='panel-border'>
        <Button
          id='device-items'
          className={`panel-header ${accordionExist(1) ? '' : 'close'}`}
          onClick={(e) => handleRemoveAccordion(1)}
          aria-expanded={accordionExist(1)}
        >
          Assets
          <span className='panel-icons'>
            <i
              className='dropdown-icon-down'
              aria-expanded={accordionExist(1)}
            />
          </span>
        </Button>
        <Collapse id='device-items' isOpen={accordionExist(1)}>
          <Card>
            <CardBody>
              <DevicesList devices={devices} />
            </CardBody>
          </Card>
        </Collapse>
      </div>
  </div>;
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(MapDevicePanel);
