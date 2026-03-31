import React from 'react';
import { connect, useSelector } from 'react-redux';

const Map = (props) => {
    const server = useSelector((state) => state.SessionReducer.server);
  return (
    <>
      <h1>Hello limited viewer!</h1>
    </>
  );
};

const mapStateToProps = (state) => {
    return {
      data: state,
    };
  };

export default connect(mapStateToProps)(Map);
