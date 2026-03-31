import React, { useState } from 'react';
import { Input } from 'reactstrap';
import { injectIntl } from 'react-intl';

import './floating-search.css';

const FloatingSearch = ({intl}) => {
  const { messages } = intl;
  const [searchKeyword, setSearchKeyword] = useState('');
  return (
    <div className='floating-search'>
      <Input
        name='searchKeyword'
        id='searchKeyword'
        placeholder={messages['floating.search']}
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
      />

      <span className='search-icon'>
        <i className='simple-icon-magnifier' />
      </span>
    </div>
  );
};

export default injectIntl(FloatingSearch);
