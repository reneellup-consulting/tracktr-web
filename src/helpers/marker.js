/* eslint-disable no-undef */
const svgStaticUnknown = Buffer.from(
  [
    '<svg viewBox="0 0 19 19" version="1.1" xmlns="http://www.w3.org/2000/svg">',
    '<circle cx="9.5" cy="9.5" fill="none" r="5" stroke-width="2" stroke="#FF3131" >',
    '<animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/>',
    '</circle>',
    '<circle cx="9.5" cy="9.5" r="5" fill="#1C1F22"/>',
    '<circle cx="9.5" cy="9.5" r="1.5" fill="#FF3131">',
    '</circle>',
    '</svg>',
  ].join('\n')
).toString('base64');

const svgStaticOffline = Buffer.from(
  [
    '<svg viewBox="0 0 19 19" version="1.1" xmlns="http://www.w3.org/2000/svg">',
    '<circle cx="9.5" cy="9.5" fill="none" r="5" stroke-width="2" stroke="#FF3131">',
    '<animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/>',
    '</circle>',
    '<circle cx="9.5" cy="9.5" r="5" fill="#FF3131"/>',
    '</svg>',
  ].join('\n')
).toString('base64');

const svgStaticOnline = Buffer.from(
  [
    '<svg viewBox="0 0 19 19" version="1.1" xmlns="http://www.w3.org/2000/svg">',
    '<circle cx="9.5" cy="9.5" fill="none" r="5" stroke-width="2" stroke="#0FFF50">',
    '<animate attributeName="r" from="5" to="9.5" dur="1.5s" begin="0s" repeatCount="indefinite"/>',
    '<animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/>',
    '</circle>',
    '<circle cx="9.5" cy="9.5" r="5" fill="#0FFF50"/>',
    '</svg>',
  ].join('\n')
).toString('base64');

const svgMoving = (rotation) =>
  Buffer.from(
    [
      `<svg viewBox="0 0 19 19" version="1.1" xmlns="http://www.w3.org/2000/svg" transform="rotate(${rotation})">`,
      '<g id="Group_110" data-name="Group 110" transform="translate(-837.09 169.356) rotate(-45)">',
      '<path id="Path_86" data-name="Path 86" d="M706.089,484.75h0l8.738-3.221a1.815,1.815,0,0,1,.53-.088.42.42,0,0,1,.383.176.628.628,0,0,1,.088.353,1.58,1.58,0,0,1-.118.471c-.971,2.677-2.074,6.237-3.221,8.723l-.294-.059c-.162-1.133-.382-2.4-.47-3.5a2.085,2.085,0,0,0-2.059-2.074l-3.516-.47h-.03l-.029-.279Z" fill="#0FFF50" fill-rule="evenodd"/>',
      '<path id="Path_87" data-name="Path 87" d="M718.829,483.632l-8.149,2.986,2.868.368a2.36,2.36,0,0,1,2.368,2.368l.4,2.9L719.3,484.1a.877.877,0,0,0,.089-.353c0-.088,0-.147-.029-.176,0-.029-.059-.029-.148-.029a1.161,1.161,0,0,0-.383.088Z" transform="translate(-3.884 -1.78)" fill="#0FFF50" fill-rule="evenodd"/>',
      '</g>',
      '<g id="Ellipse_4" data-name="Ellipse 4" fill="none" stroke="#0FFF50" stroke-width=".5">',
      '<circle cx="9.5" cy="9.5" r="9" fill="none">',
      '<animate attributeName="r" from="6.5" to="9" dur="1.5s" begin="0s" repeatCount="indefinite"/>',
      '<animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/>',
      '</circle>',
      '</g>',
      '</svg>',
    ].join('\n')
  ).toString('base64');

export const GetMarker = (feature) => {
  // console.log(feature);
  switch (feature.motion) {
    case true:
      if (feature.status === 'online') {
        return {
          url:
            'data:image/svg+xml;charset=UTF-8;base64,' +
            svgMoving(feature.bearing),
          scaledSize: new google.maps.Size(35, 35),
          anchor: new google.maps.Point(20, 20),
        };
      } else if (feature.status === 'offline') {
        return {
          url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticOffline,
          scaledSize: new google.maps.Size(35, 35),
          anchor: new google.maps.Point(20, 20),
        };
      } else if (feature.status === 'unknown') {
        return {
          url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticUnknown,
          scaledSize: new google.maps.Size(35, 35),
          anchor: new google.maps.Point(20, 20),
        };
      } else {
        return {
          url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticUnknown,
          scaledSize: new google.maps.Size(35, 35),
          anchor: new google.maps.Point(20, 20),
        };
      }
    case false:
      switch (feature.status) {
        case 'online':
          return {
            url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticOnline,
            scaledSize: new google.maps.Size(35, 35),
            anchor: new google.maps.Point(20, 20),
          };
        case 'offline':
          return {
            url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticOffline,
            scaledSize: new google.maps.Size(35, 35),
            anchor: new google.maps.Point(20, 20),
          };
        case 'unknown':
          return {
            url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticUnknown,
            scaledSize: new google.maps.Size(35, 35),
            anchor: new google.maps.Point(20, 20),
          };
        default:
          return {
            url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgStaticUnknown,
            scaledSize: new google.maps.Size(35, 35),
            anchor: new google.maps.Point(20, 20),
          };
      }
    default:
      break;
  }
};

const svgAlarmEvent = Buffer.from(
  [
    '<svg xmlns="http://www.w3.org/2000/svg" width="11.174" height="16.104" viewBox="0 0 11.174 16.104">',
    '<g id="Group_175" data-name="Group 175" transform="translate(-537.826 -780.342)">',
    '<g id="Group_174" data-name="Group 174" transform="translate(1.883 2.714)">',
    '<path id="Path_162" data-name="Path 162" d="M547.655,252.789a5.587,5.587,0,0,0-2.5,10.582l2.5,5.521,2.5-5.521a5.587,5.587,0,0,0-2.5-10.582Zm0,9.531a3.944,3.944,0,1,1,3.944-3.944A3.944,3.944,0,0,1,547.655,262.32Z" transform="translate(-6.125 524.84)" fill="#f20721"/>',
    '<ellipse id="Ellipse_10" data-name="Ellipse 10" cx="2.479" cy="2.479" rx="2.479" ry="2.479" transform="translate(539.017 780.686)" fill="#fff"/>',
    '</g>',
    '</g>',
    '</svg>',
  ].join('\n')
).toString('base64');

const svgParkEvent = Buffer.from(
  [
    `<svg id="Group_173" data-name="Group 173" xmlns="http://www.w3.org/2000/svg" width="14.108" height="20.012" viewBox="0 0 14.108 20.012">`,
    `<g id="Group_167" data-name="Group 167" transform="translate(0 0)">`,
    `<g id="Group_143" data-name="Group 143" transform="translate(4.737 17.214)">`,
    `<path id="Path_134" data-name="Path 134" d="M210.542,738.219a.479.479,0,0,1-.34-.141l-1.836-1.836a.481.481,0,1,1,.68-.68l1.5,1.5,1.5-1.5a.481.481,0,0,1,.68.68l-1.836,1.836A.478.478,0,0,1,210.542,738.219Z" transform="translate(-208.225 -735.421)" fill="#006df5"/>`,
    `</g>`,
    `<g id="Group_144" data-name="Group 144">`,
    `<path id="Path_135" data-name="Path 135" d="M196.531,678.162a.848.848,0,0,1-.7-.373l-6.2-9.177a.849.849,0,0,1,.7-1.325h12.408a.849.849,0,0,1,.7,1.325l-6.2,9.176A.848.848,0,0,1,196.531,678.162Zm-5.993-9.913,5.993,8.864,5.993-8.864Z" transform="translate(-189.477 -667.287)" fill="#006df5"/>`,
    `</g>`,
    `<g id="Group_145" data-name="Group 145" transform="translate(6.573 9.973)">`,
    `<path id="Path_136" data-name="Path 136" d="M215.975,716.107a.481.481,0,0,1-.481-.481v-8.384a.481.481,0,1,1,.962,0v8.384A.481.481,0,0,1,215.975,716.107Z" transform="translate(-215.494 -706.761)" fill="#006df5"/>`,
    `</g>`,
    `</g>`,
    `<path id="Path_161" data-name="Path 161" d="M3.832,0,7.762,5.587H0Z" transform="translate(10.935 7.777) rotate(180)" fill="#fff"/>`,
    `</svg>`,
  ].join('\n')
).toString('base64');

const svgTripStartEvent = Buffer.from(
  [
    `<svg id="Group_172" data-name="Group 172" xmlns="http://www.w3.org/2000/svg" width="11.537" height="20.771" viewBox="0 0 11.537 20.771">`,
    '<g id="Group_166" data-name="Group 166" transform="translate(0)">',
    '<g id="Group_151" data-name="Group 151" transform="translate(3.451 17.973)">',
    '<path id="Path_140" data-name="Path 140" d="M146.383,738.219a.479.479,0,0,1-.34-.141l-1.836-1.836a.481.481,0,0,1,.68-.68l1.5,1.5,1.5-1.5a.481.481,0,0,1,.68.68l-1.836,1.836A.479.479,0,0,1,146.383,738.219Z" transform="translate(-144.066 -735.421)" fill="#70e000"/>',
    '</g>',
    '<g id="Group_152" data-name="Group 152" transform="translate(5.288 10.733)">',
    '<path id="Path_141" data-name="Path 141" d="M151.816,716.107a.481.481,0,0,1-.481-.481v-8.384a.481.481,0,0,1,.962,0v8.384A.481.481,0,0,1,151.816,716.107Z" transform="translate(-151.335 -706.761)" fill="#70e000"/>',
    '</g>',
    '<g id="Group_153" data-name="Group 153">',
    '<path id="Path_142" data-name="Path 142" d="M136.174,675.817a5.768,5.768,0,1,1,5.768-5.768A5.775,5.775,0,0,1,136.174,675.817Zm0-10.575a4.807,4.807,0,1,0,4.807,4.807A4.812,4.812,0,0,0,136.174,665.241Z" transform="translate(-130.405 -664.28)" fill="#70e000"/>',
    '</g>',
    '</g>',
    '<ellipse id="Ellipse_9" data-name="Ellipse 9" cx="3.197" cy="3.197" rx="3.197" ry="3.197" transform="translate(2.571 2.546)" fill="#fff"/>',
    '</svg>',
  ].join('\n')
).toString('base64');

const svgEndEvent = Buffer.from(
  [
    '<svg id="Group_171" data-name="Group 171" xmlns="http://www.w3.org/2000/svg" width="11.537" height="20.771" viewBox="0 0 11.537 20.771">',
    '<g id="Group_165" data-name="Group 165" transform="translate(0)">',
    '<g id="Group_147" data-name="Group 147" transform="translate(3.451 17.973)">',
    '<path id="Path_137" data-name="Path 137" d="M81.21,738.219a.478.478,0,0,1-.34-.141l-1.836-1.836a.481.481,0,1,1,.68-.68l1.5,1.5,1.5-1.5a.481.481,0,0,1,.68.68l-1.836,1.836A.479.479,0,0,1,81.21,738.219Z" transform="translate(-78.893 -735.421)" fill="#f20722"/>',
    '</g>',
    '<g id="Group_148" data-name="Group 148" transform="translate(5.288 10.733)">',
    '<path id="Path_138" data-name="Path 138" d="M86.642,716.107a.481.481,0,0,1-.481-.481v-8.384a.481.481,0,0,1,.962,0v8.384A.481.481,0,0,1,86.642,716.107Z" transform="translate(-86.161 -706.761)" fill="#f20722"/>',
    '</g>',
    '<g id="Group_149" data-name="Group 149">',
    '<path id="Path_139" data-name="Path 139" d="M76.288,675.817H65.713a.481.481,0,0,1-.481-.481V664.761a.481.481,0,0,1,.481-.481H76.288a.481.481,0,0,1,.481.481v10.575A.481.481,0,0,1,76.288,675.817Zm-10.094-.962h9.614v-9.614H66.194Z" transform="translate(-65.232 -664.28)" fill="#f20722"/>',
    '</g>',
    '</g>',
    '<rect id="Rectangle_490" data-name="Rectangle 490" width="5.862" height="6.395" transform="translate(2.832 2.44)" fill="#fff"/>',
    '</svg>',
  ].join('\n')
).toString('base64');

export const getEventMarker = (type) => {
  switch (type) {
    case 'alarm':
      return {
        url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgAlarmEvent,
        scaledSize: new google.maps.Size(35, 35),
        anchor: new google.maps.Point(17, 36),
      };
    case 'park':
      return {
        url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgParkEvent,
        scaledSize: new google.maps.Size(35, 35),
        anchor: new google.maps.Point(17, 36),
      };
    case 'geofence':
      break;

    case 'trip-start':
      return {
        url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgTripStartEvent,
        scaledSize: new google.maps.Size(35, 35),
        anchor: new google.maps.Point(17, 36),
      };
    case 'trip-end':
      break;

    case 'end':
      return {
        url: 'data:image/svg+xml;charset=UTF-8;base64,' + svgEndEvent,
        scaledSize: new google.maps.Size(35, 35),
        anchor: new google.maps.Point(17, 36),
      };
    default:
      break;
  }
};
