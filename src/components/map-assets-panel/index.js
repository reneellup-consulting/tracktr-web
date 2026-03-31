import React, { useEffect, useState } from 'react';
import { connect, useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody } from 'reactstrap';
import PerfectScrollbar from 'react-perfect-scrollbar';
// import '../../components/map-default-panel.css';
import '../../components/map-assets-panel/map-assets-panel.css';
import '../../components/device-data-list/device-data-list.css';

import { ReactComponent as AddObject } from '../../assets/svg/add-object.svg';
import { ReactComponent as ReloadObject } from '../../assets/svg/reload-objects.svg';
import { useEffectAsync } from '../../helpers/useEffectAsync';
// import { servicePath } from '../../constants/defaultValues';
import useMousetrap from '../../hooks/use-mousetrap';
import _ from 'lodash';

import AssetRow from './asset-row';
import {
  followDevice,
  refreshDevices,
} from '../../redux/actions/DevicesActions';
import AddNewAssetModal from '../../containers/assets/AddNewAssetModal';

// eslint-disable-next-line no-unused-vars
// const assetsUrl = `${servicePath}/assets_by_group`;

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const MapAssetsPanel = (props) => {
  const { visibleSideBarMenu } = props.data.SidebarMenuReducer;
  // eslint-disable-next-line no-unused-vars
  const [assets, setAssets] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [expandedGroup, setExpandedGroup] = useState([]);
  const [lastChecked, setLastChecked] = useState(null);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const dispatch = useDispatch();

  const devices = useSelector(
    (state) => Object.values(state.DevicesReducer.devices)
  );

  const groups = useSelector(
    (state) => Object.values(state.GroupsReducer.groups)
  );

  useEffect(() => {
    const eg = JSON.parse(localStorage.getItem('expanded-group'));
    if (eg) {
      setExpandedGroup(eg);
    }

    const sa = JSON.parse(localStorage.getItem('selected-assets'));
    if (sa) {
      setSelectedAssets(sa);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('expanded-group', JSON.stringify(expandedGroup));
  }, [expandedGroup]);

  useEffect(() => {
    localStorage.setItem('selected-assets', JSON.stringify(selectedAssets));
  }, [selectedAssets]);

  const existInSearch = (i) => {
    if (search.length > 0) {
      return i.includes(search);
    } else {
      return true;
    }
  };

  const isSelected = (id) => {
    const i = getIndex('device-' + id, selectedAssets, 'id');
    return i > -1;
  };

  const GetGroupSelectedAsset = (group) => {
    const arr1 = _.filter(selectedAssets, (o) => {
      if (o.group === group.id) {
        return o;
      }
    });
    return arr1;
  };

  const isGroupIndeterminate = (group) => {
    if (selectedAssets) {
      const arr1 = _.filter(selectedAssets, (o) => {
        if (o.group === group.id) {
          return o;
        }
      });
      return arr1.length !== 0 && arr1.length < group.assets.length;
    } else {
      return false;
    }
  };

  const handleExpandAssets = (i) => {
    let oldExpandedGroup = [...expandedGroup];
    let index = oldExpandedGroup.indexOf(i);

    if (index !== -1) {
      setExpandedGroup(expandedGroup.filter((e) => e !== i));
    } else {
      setExpandedGroup([...expandedGroup, i]);
    }
  };

  const expandedAssetExist = (i) => {
    let expanded = [...expandedGroup];
    let index = expanded.indexOf(i);
    return index > -1;
  };

  const handleChangeSelectAll = (isToggle, group) => {
    dispatch(followDevice(null));
    const arr = _.filter(selectedAssets, (o) => {
      if (o.group === group.id) {
        return o;
      }
    });
    if (arr.length >= group.assets.length) {
      if (isToggle) {
        const arr1 = _.filter(selectedAssets, (o) => {
          if (o.group !== group.id) {
            return o;
          }
        });
        setSelectedAssets(arr1);
      }
    } else {
      let selectedList = [...selectedAssets];
      assets.forEach(
        (grp) =>
          grp.assets &&
          grp.assets.forEach((asset) => {
            const d = { id: 'device-' + asset.id, group: asset.groupId };
            const i = getIndex(d.id, selectedList, 'id');
            if (asset.groupId === group.id && i === -1) {
              selectedList.push(d);
            }
          })
      );
      setSelectedAssets(selectedList);
    }
  };

  const onCheckItem = (event, data) => {
    dispatch(followDevice(null));
    const d = { id: 'device-' + data.id, group: data.groupId };
    if (lastChecked == null) {
      setLastChecked(d);
    } else {
      if (!event.shiftKey) {
        setLastChecked(d);
      }
    }

    let selectedList = [...selectedAssets];
    const i = getIndex('device-' + data.id, selectedList, 'id');
    if (selectedList.includes(selectedList[i])) {
      selectedList = selectedList.filter((x) => x !== selectedList[i]);
    } else {
      selectedList.push(d);
    }

    setSelectedAssets(selectedList);

    if (event.shiftKey) {
      let newItems = [];
      assets.forEach(
        (grp) =>
          grp.assets &&
          grp.assets.forEach((asset) => {
            const a = { id: 'device-' + asset.id, group: asset.groupId };
            newItems.push(a);
          })
      );
      const start = getIndex('device-' + data.id, newItems, 'id');
      const end = getIndex(lastChecked.id, newItems, 'id');
      newItems = newItems.slice(Math.min(start, end), Math.max(start, end) + 1);
      selectedList = Array.from(new Set(newItems));
      setSelectedAssets(selectedList);
    }
  };

  useMousetrap(['ctrl+d', 'command+d'], () => {
    setLastChecked(null);
    setSelectedAssets([]);
    return false;
  });

  useEffect(() => {
    if (assets.length === 0) {
      assets.push({ id: 0, name: 'Unknown', assets: [] });
    } else {
      devices.forEach((device) => {
        const i = getIndex(device.groupId, assets, 'id');
        if (i > -1) {
          const d = getIndex(device.id, assets[i].assets, 'id');
          if (d > -1) {
            assets[i].assets[d] = device;
          } else {
            assets[i].assets.push(device);
          }
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devices]);

  useEffect(() => {
    if (groups.length > 0) {
      groups.forEach((grp) => {
        const i = getIndex(grp.id, assets, 'id');
        if (i === -1) {
          assets.push({ id: grp.id, name: grp.name, assets: [] });
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groups]);

  useEffectAsync(async () => {
    const response = await fetch('/api/devices');
    if (response.ok) {
      dispatch(refreshDevices(await response.json()));
    }
  }, []);

  return (
    <>
      <div
        className={`left-panel-container ${
          visibleSideBarMenu ? 'show-side' : ''
        } disable-text-selection`}
      >
        <Card className='panel-card'>
          <CardBody className='assets'>
            <div className='search-sm d-inline-block float-md-left mt-2 ml-3 mb-2'>
              <span>
                <i className='simple-icon-magnifier' />
              </span>
              <input
                type='text'
                name='keyword'
                id='search'
                placeholder='Search'
                autoComplete='off'
                onKeyPress={(e) => {
                  setInterval(() => {
                    setSearch(e.target.value.toLowerCase());
                  }, 1000);
                }}
              />
              <Button className='object-btn'>
                <ReloadObject className='svg-icon' />
              </Button>
              <Button className='object-btn' onClick={() => setModalOpen(true)}>
                <AddObject className='svg-icon' />
              </Button>
            </div>
            <div className='asset-list-container'>
              <div className='asset-table-header text-small'>
                <div className='head-eye text-center pt-2'>
                  <i className='simple-icon-eye' />
                </div>
                <div className='head-name pl-2 pt-2'>Assets</div>
              </div>
              <div className='asset-list-perfect-container'>
                <PerfectScrollbar
                  className='asset-table-scroll'
                  options={{ suppressScrollX: true, wheelPropagation: false }}
                >
                  {assets.length > 0 ? (
                    <table className='table table-sm text-white'>
                      <tbody>
                        {assets.map((item) => {
                          return (
                            item.assets.length !== 0 && (
                              <>
                                <AssetRow
                                  key={item.id}
                                  data={item}
                                  group
                                  handleChangeSelectAll={() => {
                                    handleChangeSelectAll(true, item);
                                  }}
                                  groupChecked={
                                    selectedAssets.length > 0
                                      ? selectedAssets
                                        ? item.assets.length > 0 &&
                                          GetGroupSelectedAsset(item).length ===
                                            item.assets.length
                                        : false
                                      : false
                                  }
                                  indeterminate={isGroupIndeterminate(item)}
                                  handleExpand={() =>
                                    handleExpandAssets(item.id)
                                  }
                                  expand={expandedAssetExist(item.id)}
                                />
                                {item.assets &&
                                  item.assets.map((asset) => {
                                    return (
                                      <AssetRow
                                        key={asset.id}
                                        data={asset}
                                        isSelect={isSelected(asset.id)}
                                        // isVisible={isVisible(asset.id)}
                                        onCheckItem={(event) =>
                                          onCheckItem(event, asset)
                                        }
                                        handleChangeSelectAll={() => {}}
                                        expand={
                                          expandedAssetExist(asset.groupId) &&
                                          existInSearch(
                                            asset.name.toLowerCase()
                                          )
                                        }
                                      />
                                    );
                                  })}
                              </>
                            )
                          );
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <>
                      <div className='text-center pt-3'>No results</div>
                    </>
                  )}
                </PerfectScrollbar>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
      <AddNewAssetModal
        toggleModal={() => setModalOpen(!modalOpen)}
        modalOpen={modalOpen}
        // addNewAssetAction={(asset) => handleAddAssetAction(asset)}
      />
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(MapAssetsPanel);
