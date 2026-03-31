import React, { useState } from 'react';
import { connect, useDispatch, useSelector } from 'react-redux';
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

const initialState = {
  name: '',
  uniqueId: '',
  groupId: 0,
  phone: '',
  model: '',
  contact: '',
};

const ShareAssetPosition = ({ modalOpen, toggleModal, asset }) => {
  const [state, setState] = useState(initialState);

  const dispatch = useDispatch();

  const authenticated = useSelector((state) => !!state.SessionReducer.user);

  const sharePosition = async () => {
    const shareDetails = {
      id: asset,
    };

    if (authenticated) {
      var myHeaders = new Headers();
      myHeaders.append('Accept', 'application/json');
      myHeaders.append('Content-Type', 'application/json');

      // var raw = JSON.stringify(newAsset);

      // var requestOptions = {
      //   method: 'PUT',
      //   headers: myHeaders,
      //   body: raw,
      //   redirect: 'follow',
      // };

      // const response = await fetch(`/api/devices/${asset}`, requestOptions);
      // if (response.ok) {
      //   const response = await fetch('/api/devices');
      //   if (response.ok) {
      //     dispatch(refreshDevices(await response.json()));
      //   }
      //   toggleModal();
      //   setState(newAsset);
      // } else {
      //   setState(initialState);
      //   console.log(response);
      // }
    }
  };
  
  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName='modal-right'
      backdrop='static'
    >
      <ModalHeader toggle={toggleModal}>Share Asset Position</ModalHeader>
      <ModalBody></ModalBody>
      <ModalFooter>
        <Button color='secondary' outline onClick={toggleModal}>
          Cancel
        </Button>
        <Button color='primary' onClick={() => sharePosition()}>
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

export default connect(mapStateToProps)(ShareAssetPosition);
