export const ShowAddress = async (coordinates) => {
  const address = await fetch(
    `api/server/geocode?latitude=${coordinates.lat}&longitude=${coordinates.lon}`
  )
    .then((response) => response.text())
    .then((result) => {
      return result;
    });
  // dispatch(updatePositions([{ deviceId: follow, address: address }]));
  // document.getElementById("showAddress").textContent=address;
  return address;
};
