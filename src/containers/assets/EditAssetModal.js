import React, { useState } from 'react';
import { connect, useDispatch, useSelector } from 'react-redux';
import Select from 'react-select';
import {
  Button,
  Input,
  Label,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from 'reactstrap';

import '../../assets/css/modal.css';
import CustomSelectInput from '../../components/common/CustomSelectInput';
import { useEffectAsync } from '../../helpers/useEffectAsync';
import { refreshDevices } from '../../redux/actions/DevicesActions';

const initialState = {
  name: '',
  uniqueId: '',
  groupId: 0,
  phone: '',
  model: '',
  contact: '',
};

const EditAssetModal = ({ modalOpen, toggleModal, asset }) => {
  const groups = useSelector((state) =>
    Object.values(state.GroupsReducer.groups)
  );

  const [state, setState] = useState(initialState);

  const dispatch = useDispatch();

  const authenticated = useSelector((state) => !!state.SessionReducer.user);

  const updateAsset = async () => {
    const newAsset = {
      id: asset,
      name: state.name,
      uniqueId: state.uniqueId,
      groupId: state.groupId,
      phone: state.phone,
      model: state.model,
      contact: state.contact,
    };

    if (authenticated) {
      var myHeaders = new Headers();
      myHeaders.append('Accept', 'application/json');
      myHeaders.append('Content-Type', 'application/json');

      var raw = JSON.stringify(newAsset);

      var requestOptions = {
        method: 'PUT',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      const response = await fetch(`/api/devices/${asset}`, requestOptions);
      if (response.ok) {
        const response = await fetch('/api/devices');
        if (response.ok) {
          dispatch(refreshDevices(await response.json()));
        }
        toggleModal();
        setState(newAsset);
      } else {
        setState(initialState);
        console.log(response);
      }
    }
  };

  useEffectAsync(async () => {
    if (authenticated && asset !== undefined && asset !== null) {
      var myHeaders = new Headers();
      myHeaders.append('Accept', 'application/json');

      var requestOptions = {
        method: 'GET',
        headers: myHeaders,
        redirect: 'follow',
      };

      const response = await fetch(`/api/devices/${asset}`, requestOptions);
      if (response.ok) {
        const data = await response.json();
        const newAsset = {
          name: data.name,
          uniqueId: data.uniqueId,
          groupId: data.groupId,
          phone: data.phone,
          model: data.model,
          contact: data.contact,
        };
        setState(newAsset);
      } else {
        console.log(response);
      }
    }
  }, [asset]);

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName='modal-right'
      backdrop='static'
    >
      <ModalHeader toggle={toggleModal}>Asset Properties</ModalHeader>
      <ModalBody>
        <Label className='mt-4'>Name</Label>
        <Input
          type='text'
          value={state.name}
          onChange={(event) => setState({ ...state, name: event.target.value })}
        />
        <Label className='mt-4'>IMEI</Label>
        <Input
          type='text'
          value={state.uniqueId}
          onChange={(event) =>
            setState({ ...state, uniqueId: event.target.value })
          }
        />
        <Label className='mt-4'>Group</Label>
        <Select
          components={{ Input: CustomSelectInput }}
          className='react-select'
          classNamePrefix='react-select'
          name='form-field-name'
          options={groups.map((x, i) => {
            return { label: x, value: x, key: i };
          })}
          value={state.groupId}
          onChange={(val) => setState({ ...state, groupId: val })}
        />
        <Label className='mt-4'>SIM Card No.</Label>
        <Input
          type='text'
          value={state.phone}
          onChange={(event) =>
            setState({ ...state, phone: event.target.value })
          }
        />
        <Label className='mt-4'>GPS Device</Label>
        <Input
          type='text'
          value={state.model}
          onChange={(event) =>
            setState({ ...state, model: event.target.value })
          }
        />
      </ModalBody>
      <ModalFooter>
        <Button color='secondary' outline onClick={toggleModal}>
          Cancel
        </Button>
        <Button color='primary' onClick={() => updateAsset()}>
          Submit
        </Button>
      </ModalFooter>
    </Modal>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(EditAssetModal);
