// import { addressActiontypes } from './addressActionTypes'

// export const addAddress = (payload) => (dispatch) => {
//   dispatch({
//     type: addressActiontypes.ADD_ADDRESS,
//     payload,
//   })
// }

// export const setCurrentAddress = (payload) => (dispatch) => {
//   dispatch({
//     type: addressActiontypes.SET_CURRENT_ADDRESS,
//     payload,
//   })
// }

// export const setAddresses = (payload) => (dispatch) => {
//   dispatch({
//     type: addressActiontypes.SET_ADDRESSES,
//     payload,
//   })
// }

// export const setYandexKey = (payload) => (dispatch) => {
//   dispatch({
//     type: addressActiontypes.SET_YANDEX_KEY,
//     payload,
//   })
// }

// export const setOpenAddress = () => (dispatch) => {
//   dispatch({
//     type: addressActiontypes.OPEN_MODAL,
//   })
// }




import { addressActiontypes } from './addressActionTypes'

export const addAddress = (payload) => (dispatch) => {
  dispatch({ type: addressActiontypes.ADD_ADDRESS, payload })
}

export const setCurrentAddress = (payload) => (dispatch) => {
  dispatch({ type: addressActiontypes.SET_CURRENT_ADDRESS, payload })
}

export const setAddresses = (payload) => (dispatch) => {
  dispatch({ type: addressActiontypes.SET_ADDRESSES, payload })
}

export const setYandexKey = (payload) => (dispatch) => {
  dispatch({ type: addressActiontypes.SET_YANDEX_KEY, payload })
}

export const setOpenAddress = () => (dispatch) => {
  dispatch({ type: addressActiontypes.OPEN_MODAL })
}

// ✅ O'chirish: Redux + localStorage ga geo saqlanadi
export const removeAddress = (payload) => (dispatch) => {
  // O'chirilgan geo ni localStorage ga yozamiz
  try {
    const key = 'evos_removed_geos'
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    if (!list.includes(payload.geo)) {
      localStorage.setItem(key, JSON.stringify([...list, payload.geo]))
    }
  } catch {}

  dispatch({ type: addressActiontypes.REMOVE_ADDRESS, payload })
}

