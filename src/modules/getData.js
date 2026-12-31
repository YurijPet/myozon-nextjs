const getData = (str) => {
  return fetch(
    `https://myozon-f19af-default-rtdb.firebaseio.com/goods.json?${str ? `search=${str}` : ""}`,
  )
    .then((response) => {
      return response.json()
  })
}

export default getData
