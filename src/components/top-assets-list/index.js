import React from 'react';
import { Row } from 'reactstrap';
import AssetsDataList from '../asset-data-list';

import './top-assets-list.css';

const TopAssetsList = ({ items }) => {
  return (
    <Row>
      {items.map((asset) => {
        return <AssetsDataList key={asset.id} asset={asset} />;
      })}
    </Row>
  );
};

export default TopAssetsList
