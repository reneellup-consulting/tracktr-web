export const getHistoryFilter = (type, deviceId) => {
    let dt, day, first, from, to;

    from = new Date();
    to = new Date();

    switch (type) {
      case 'history_last_hour':
        dt = new Date();
        from = new Date(dt.setHours(dt.getHours() - 1));
        break;
      case 'history_today':
        to.setDate(to.getDate() + 1);
        break;
      case 'history_yesterday':
        from.setDate(to.getDate() - 1);
        to.setDate(to.getDate());
        break;
      case 'history_before_2_days':
        from.setDate(to.getDate() - 2);
        to.setDate(to.getDate());
        break;
      case 'history_before_3_days':
        from.setDate(to.getDate() - 3);
        to.setDate(to.getDate());
        break;
      case 'history_this_week':
        day = from.getDay();
        first = from.getDate() - day;
        from.setDate(first);
        to.setDate(first + 7);
        break;
      case 'history_last_week':
        day = from.getDay();
        first = from.getDate() - day;
        from.setDate(first - 7);
        to.setDate(first);
        break;
      case 'history_this_month':
        from.setDate(1);
        to.setDate(1);
        to.setMonth(from.getMonth() + 1);
        break;
      case 'history_last_month':
        from.setDate(1);
        from.setMonth(from.getMonth() - 1);
        to.setDate(1);
        break;
      case 'history_custom':
        to.setDate(to.getDate() + 1);
        break;
      default:
        return null;
    }

    if (type !== 'history_last_hour') {
      from.setHours(0, 0, 0, 0);
      to.setHours(0, 0, 0, 0);
    }

    if (type === 'history_custom') {
      return {
        deviceId: deviceId,
        filterType: type,
      };
    }

    return {
      deviceId: deviceId,
      filterType: type,
      from: from,
      to: to,
    };
  };

  export const getCustomHistoryFilter = (type, deviceId, from, to) => {
    return {
      deviceId: deviceId,
      filterType: type,
      from: from,
      to: to,
    };
  };