import React, {useEffect} from 'react'

import './map-layout.css'

import { withRouter } from 'react-router-dom'

import { useSelector, useDispatch } from 'react-redux'

import ThemeAction from '../../redux/actions/ThemeAction'
import TopNavContainer from '../../containers/TopNavContainer'
// import TopNav from '../../components/top-nav'


const MapLayout = ({children}) => {

    const themeReducer = useSelector(state => state.ThemeReducer)

    const dispatch = useDispatch()

    useEffect(() => {
        const themeClass = localStorage.getItem('themeMode', 'theme-mode-light')

        const colorClass = localStorage.getItem('colorMode', 'theme-mode-light')

        dispatch(ThemeAction.setMode(themeClass))

        dispatch(ThemeAction.setColor(colorClass))
    }, [dispatch])

    return (
      <div className={`layout ${themeReducer.mode} ${themeReducer.color}`}>
        <div id='wrapper'>
          <div className='layout__content'>
            <div className='layout__content-main'>{children}</div>
          </div>
          <TopNavContainer />
        </div>
      </div>
    );
}

export default withRouter(MapLayout)