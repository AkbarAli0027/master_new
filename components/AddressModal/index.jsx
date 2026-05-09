// // import { useEffect, useState } from 'react'
// // import { Box, Typography, Dialog } from '@mui/material'
// // import cls from './style.module.scss'
// // import Input from '../Input/Input'
// // import { getGeoCodeAddressList } from '../../utils/yandex.js'
// // import { btnText, menu } from '../../mock/menu'
// // import { useRouter } from 'next/router'
// // import NumberInput from '../NumberInput/NumberInput'
// // import MapDropDown from '../MapDropDown/MapDropDown'
// // import Map from '../Map/Map.jsx'
// // import { useFormik } from 'formik'
// // import { setCookie } from 'nookies'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// // import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// // import { requestV2 } from '../../utils/axios.js'
// // import { toast } from 'react-toastify'
// // import useDebounce from '../../utils/usedebounce.js'

// // export default function AddressModal({ open }) {
// //   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
// //   const [address, setAddress] = useState('')
// //   const [addressList, setAddressList] = useState([])
// //   const [confirmAddress, setConfirmAddress] = useState(false)
// //   const [placemarkGeometry, setPlacemarkGeometry] = useState([])

// //   const debouncedValue = useDebounce(address, 700)
// //   const { locale, replace } = useRouter()
// //   const dispatch = useDispatch()
// //   const { yandexKey } = useSelector((state) => state.address)

// //   useEffect(() => {
// //     if (!open) {
// //       setAddress('')
// //       setData({ lat: 41.311081, long: 69.240562 })
// //       setPlacemarkGeometry([])
// //       setAddressList([])
// //       setConfirmAddress(false)
// //       formik.resetForm()
// //     }
// //   }, [open])

// //   useEffect(() => {
// //     if (open) {
// //       let count = 0
// //       async function getYandexKeys() {
// //         try {
// //           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
// //           const keyData = await response.json()
// //           const keys = keyData?.data
// //           async function checkKeys() {
// //             if (!keys || count === keys.length) {
// //               dispatch(setYandexKey(process.env.MAP_API_KEY))
// //               return
// //             }
// //             const currentKey = keys[count]?.attributes?.key
// //             const result = await fetch(`https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`)
// //             if (result.ok) {
// //               dispatch(setYandexKey(currentKey))
// //             } else {
// //               count++; checkKeys()
// //             }
// //           }
// //           checkKeys()
// //         } catch (e) {
// //           dispatch(setYandexKey(process.env.MAP_API_KEY))
// //         }
// //       }
// //       getYandexKeys()
// //     }
// //   }, [open])

// //   const formik = useFormik({
// //     initialValues: {
// //       flatOrOffice: '', intercom: '', entrance: '', floor: '', address: '', comment: '',
// //     },
// //     onSubmit: async (values) => {
// //       const coords = [data.lat, data.long].join(',')
// //       try {
// //         const nearby = await requestV2({
// //           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
// //           method: 'POST',
// //           data: { geo: coords },
// //           headers: { token: process.env.TOKEN_V2 },
// //         })
// //         if (nearby?.data?.polygon?.[0]?.id) {
// //           dispatch(addAddress({
// //             address: address,
// //             comment: values.comment,
// //             entrance: values.entrance,
// //             floor: values.floor,
// //             geo: coords,
// //             house: values.flatOrOffice,
// //             code: values.intercom,
// //           }))
// //           setCookie({}, 'geoLocation', coords, { path: '/', maxAge: 30 * 24 * 60 * 60 })
// //           dispatch(setOpenAddress())
// //           toast.success('Manzil saqlandi')
// //           setTimeout(() => replace('/'), 500)
// //         } else {
// //           toast.error('Bu hududga yetkazib berish mavjud emas')
// //         }
// //       } catch (err) {
// //         toast.error('Xatolik yuz berdi')
// //       }
// //     },
// //   })

// //   useEffect(() => {
// //     if (debouncedValue && !confirmAddress) {
// //       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
// //         if (res.status === 200) {
// //           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(item => ({
// //             label: item?.GeoObject?.name,
// //             value: item?.GeoObject?.Point?.pos,
// //             description: item?.GeoObject?.description,
// //             location: item?.GeoObject?.Point?.pos,
// //           }))
// //           setAddressList(list || [])
// //         }
// //       })
// //     }
// //   }, [debouncedValue, yandexKey])

// //   return (
// //     <Dialog
// //       open={open}
// //       onClose={() => dispatch(setOpenAddress())}
// //       fullWidth
// //       maxWidth="lg"
// //       PaperProps={{
// //         style: {
// //           borderRadius: 20,
// //           overflow: 'hidden',
// //           margin: 16,
// //           height: '90vh',
// //           maxHeight: 700,
// //         }
// //       }}
// //     >
// //       {/* Yopish tugmasi */}
// //       <button
// //         type="button"
// //         onClick={() => dispatch(setOpenAddress())}
// //         style={{
// //           position: 'absolute',
// //           top: 14,
// //           right: 14,
// //           zIndex: 10,
// //           background: '#f5f5f5',
// //           border: 'none',
// //           borderRadius: '50%',
// //           width: 36,
// //           height: 36,
// //           display: 'flex',
// //           alignItems: 'center',
// //           justifyContent: 'center',
// //           cursor: 'pointer',
// //         }}
// //       >
// //         <CloseRoundedIcon style={{ fontSize: 20, color: '#555' }} />
// //       </button>

// //       <form onSubmit={formik.handleSubmit} style={{ height: '100%' }}>
// //         <div style={{
// //           display: 'grid',
// //           gridTemplateColumns: '460px 1fr',
// //           height: '100%',
// //         }}>

// //           {/* CHAP — Inputlar */}
// //           <div style={{
// //             padding: '32px 28px 24px',
// //             height: '100%',
// //             boxSizing: 'border-box',
// //             overflowY: 'auto',
// //             display: 'flex',
// //             flexDirection: 'column',
// //             justifyContent: 'space-between',
// //             backgroundColor: '#fff',
// //           }}>
// //             <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
// //               <Typography variant="h5" style={{ fontWeight: 700, fontSize: 20, color: '#111', marginBottom: 4 }}>
// //                 {menu[locale].deliveryAddress}
// //               </Typography>

// //               {/* Manzil inputi */}
// //               <Box position="relative">
// //                 <input
// //                   className={cls.personalInput}
// //                   name="address"
// //                   placeholder={menu[locale].address}
// //                   value={address}
// //                   onChange={(e) => { setAddress(e.target.value); setConfirmAddress(false) }}
// //                   required
// //                   style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                 />
// //                 {!confirmAddress && addressList.length > 0 && (
// //                   <MapDropDown
// //                     options={addressList}
// //                     setAddressList={setAddressList}
// //                     setAddress={setAddress}
// //                     setData={setData}
// //                     setPlacemarkGeometry={setPlacemarkGeometry}
// //                     setConfirmAddress={setConfirmAddress}
// //                   />
// //                 )}
// //               </Box>

// //               {/* 2x2 grid inputlar */}
// //               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
// //                 <input
// //                   className={cls.personalInput}
// //                   name="flatOrOffice"
// //                   placeholder={menu[locale].flatOrOffice}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.flatOrOffice}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //                 <input
// //                   className={cls.personalInput}
// //                   name="intercom"
// //                   type="number"
// //                   placeholder={menu[locale].intercom}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.intercom}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //                 <input
// //                   className={cls.personalInput}
// //                   name="entrance"
// //                   type="number"
// //                   placeholder={menu[locale].entrance}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.entrance}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //                 <input
// //                   className={cls.personalInput}
// //                   name="floor"
// //                   type="number"
// //                   placeholder={menu[locale].floor}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.floor}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //               </div>

// //               {/* Izoh */}
// //               <input
// //                 className={cls.personalInput}
// //                 name="comment"
// //                 placeholder={menu[locale].comment}
// //                 onChange={formik.handleChange}
// //                 value={formik.values.comment}
// //                 style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //               />
// //             </div>

// //             {/* Saqlash tugmasi — har doim pastda */}
// //             <button type="submit" className={cls.button} style={{ marginTop: 24 }}>
// //               {btnText[locale].save}
// //             </button>
// //           </div>

// //           {/* O'NG — Yandex xarita: to'liq balandlikni egallaydi */}
// //           <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
// //             {/* Yandex controls ni CSS bilan yashirish */}
// //             <style>{`
// //               .ymaps-hide-controls [class*="ymaps-2"][class*="-controls__toolbar"] { display: none !important; }
// //               .ymaps-hide-controls [class*="ymaps-2"][class*="-searchbox"] { display: none !important; }
// //               .ymaps-hide-controls [class*="ymaps-2"][class*="-float-button"] { display: none !important; }
// //             `}</style>
// //             <div
// //               className="ymaps-hide-controls"
// //               style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
// //             >
// //               <Map
// //                 placemarkGeometry={placemarkGeometry}
// //                 setPlacemarkGeometry={setPlacemarkGeometry}
// //                 setAddress={setAddress}
// //                 data={data}
// //                 setData={setData}
// //                 cls={cls}
// //               />
// //             </div>
// //           </div>

// //         </div>
// //       </form>
// //     </Dialog>
// //   )
// // }








// // // import { useEffect, useState } from 'react'
// // // import { Box, Typography, Dialog } from '@mui/material'
// // // import cls from './style.module.scss'
// // // import CardWrapper from '../CardWrapper/CardWrapper'
// // // import Input from '../Input/Input'
// // // import { getGeoCodeAddressList } from '../../utils/yandex.js'
// // // import { btnText, menu } from '../../mock/menu'
// // // import { useRouter } from 'next/router'
// // // import NumberInput from '../NumberInput/NumberInput'
// // // import MapDropDown from '../MapDropDown/MapDropDown'
// // // import Map from '../Map/Map.jsx'
// // // import { useFormik } from 'formik'
// // // import { setCookie } from 'nookies'
// // // import { useDispatch, useSelector } from 'react-redux'
// // // import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// // // import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// // // import { requestV2 } from '../../utils/axios.js'
// // // import { toast } from 'react-toastify'
// // // import useDebounce from '../../utils/usedebounce.js'

// // // export default function AddressModal({ open }) {
// // //   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
// // //   const [address, setAddress] = useState('')
// // //   const [addressList, setAddressList] = useState([])
// // //   const [confirmAddress, setConfirmAddress] = useState(false)
// // //   const [placemarkGeometry, setPlacemarkGeometry] = useState([])

// // //   const debouncedValue = useDebounce(address, 700)
// // //   const { locale, replace } = useRouter()
// // //   const dispatch = useDispatch()
// // //   const { yandexKey } = useSelector((state) => state.address)

// // //   useEffect(() => {
// // //     if (!open) {
// // //       setAddress('')
// // //       setData({ lat: 41.311081, long: 69.240562 })
// // //       setPlacemarkGeometry([])
// // //       setAddressList([])
// // //       setConfirmAddress(false)
// // //       formik.resetForm()
// // //     }
// // //   }, [open])

// // //   useEffect(() => {
// // //     if (open) {
// // //       let count = 0
// // //       async function getYandexKeys() {
// // //         try {
// // //           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
// // //           const keyData = await response.json()
// // //           const keys = keyData?.data
// // //           async function checkKeys() {
// // //             if (!keys || count === keys.length) {
// // //               dispatch(setYandexKey(process.env.MAP_API_KEY))
// // //               return
// // //             }
// // //             const currentKey = keys[count]?.attributes?.key
// // //             const result = await fetch(`https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`)
// // //             if (result.ok) {
// // //               dispatch(setYandexKey(currentKey))
// // //             } else {
// // //               count++; checkKeys()
// // //             }
// // //           }
// // //           checkKeys()
// // //         } catch (e) {
// // //           dispatch(setYandexKey(process.env.MAP_API_KEY))
// // //         }
// // //       }
// // //       getYandexKeys()
// // //     }
// // //   }, [open])

// // //   const formik = useFormik({
// // //     initialValues: {
// // //       flatOrOffice: '', intercom: '', entrance: '', floor: '', address: '', comment: '',
// // //     },
// // //     onSubmit: async (values) => {
// // //       const coords = [data.lat, data.long].join(',')
// // //       try {
// // //         const nearby = await requestV2({
// // //           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
// // //           method: 'POST',
// // //           data: { geo: coords },
// // //           headers: { token: process.env.TOKEN_V2 },
// // //         })
// // //         if (nearby?.data?.polygon?.[0]?.id) {
// // //           dispatch(addAddress({
// // //             address: address,
// // //             comment: values.comment,
// // //             entrance: values.entrance,
// // //             floor: values.floor,
// // //             geo: coords,
// // //             house: values.flatOrOffice,
// // //             code: values.intercom,
// // //           }))
// // //           setCookie({}, 'geoLocation', coords, { path: '/', maxAge: 30 * 24 * 60 * 60 })
// // //           dispatch(setOpenAddress())
// // //           toast.success('Manzil saqlandi')
// // //           setTimeout(() => replace('/'), 500)
// // //         } else {
// // //           toast.error('Bu hududga yetkazib berish mavjud emas')
// // //         }
// // //       } catch (err) {
// // //         toast.error('Xatolik yuz berdi')
// // //       }
// // //     },
// // //   })

// // //   useEffect(() => {
// // //     if (debouncedValue && !confirmAddress) {
// // //       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
// // //         if (res.status === 200) {
// // //           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(item => ({
// // //             label: item?.GeoObject?.name,
// // //             value: item?.GeoObject?.Point?.pos,
// // //             description: item?.GeoObject?.description,
// // //             location: item?.GeoObject?.Point?.pos,
// // //           }))
// // //           setAddressList(list || [])
// // //         }
// // //       })
// // //     }
// // //   }, [debouncedValue, yandexKey])

// // //   return (
// // //     <Dialog
// // //       open={open}
// // //       onClose={() => dispatch(setOpenAddress())}
// // //       fullWidth
// // //       maxWidth="lg"
// // //       PaperProps={{
// // //         style: {
// // //           borderRadius: 20,
// // //           overflow: 'hidden',
// // //           margin: 16,
// // //           height: 560,
// // //         }
// // //       }}
// // //     >
// // //       {/* Yopish tugmasi */}
// // //       <button
// // //         type="button"
// // //         onClick={() => dispatch(setOpenAddress())}
// // //         style={{
// // //           position: 'absolute',
// // //           top: 14,
// // //           right: 14,
// // //           zIndex: 10,
// // //           background: '#f5f5f5',
// // //           border: 'none',
// // //           borderRadius: '50%',
// // //           width: 36,
// // //           height: 36,
// // //           display: 'flex',
// // //           alignItems: 'center',
// // //           justifyContent: 'center',
// // //           cursor: 'pointer',
// // //         }}
// // //       >
// // //         <CloseRoundedIcon style={{ fontSize: 20, color: '#555' }} />
// // //       </button>

// // //       <form onSubmit={formik.handleSubmit}>
// // //         <div style={{
// // //           display: 'grid',
// // //           gridTemplateColumns: '520px 1fr',
// // //           height: 560,
// // //         }}>

// // //           {/* CHAP — Inputlar */}
// // //           <div className={cls.form_section} style={{ height: '100%', boxSizing: 'border-box', overflowY: 'auto' }}>
// // //             <div>
// // //               <Typography variant="h5" className={cls.title}>
// // //                 {menu[locale].deliveryAddress}
// // //               </Typography>

// // //               {/* Manzil inputi — to'liq kenglikda */}
// // //               <Box position="relative" mb={2}>
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="address"
// // //                   placeholder={menu[locale].address}
// // //                   value={address}
// // //                   onChange={(e) => { setAddress(e.target.value); setConfirmAddress(false) }}
// // //                   required
// // //                   style={{ width: '100%', boxSizing: 'border-box' }}
// // //                 />
// // //                 {!confirmAddress && addressList.length > 0 && (
// // //                   <MapDropDown
// // //                     options={addressList}
// // //                     setAddressList={setAddressList}
// // //                     setAddress={setAddress}
// // //                     setData={setData}
// // //                     setPlacemarkGeometry={setPlacemarkGeometry}
// // //                     setConfirmAddress={setConfirmAddress}
// // //                   />
// // //                 )}
// // //               </Box>

// // //               {/* 2x2 grid inputlar */}
// // //               <div className={cls.adress_form}>
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="flatOrOffice"
// // //                   placeholder={menu[locale].flatOrOffice}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.flatOrOffice}
// // //                 />
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="intercom"
// // //                   type="number"
// // //                   placeholder={menu[locale].intercom}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.intercom}
// // //                 />
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="entrance"
// // //                   type="number"
// // //                   placeholder={menu[locale].entrance}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.entrance}
// // //                 />
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="floor"
// // //                   type="number"
// // //                   placeholder={menu[locale].floor}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.floor}
// // //                 />
// // //               </div>

// // //               {/* Izoh */}
// // //               <Box mt={2}>
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="comment"
// // //                   placeholder={menu[locale].comment}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.comment}
// // //                   style={{ width: '100%', boxSizing: 'border-box' }}
// // //                 />
// // //               </Box>
// // //             </div>

// // //             {/* Saqlash tugmasi */}
// // //             <button type="submit" className={cls.button}>
// // //               {btnText[locale].save}
// // //             </button>
// // //           </div>

// // //           {/* O'NG — Yandex xarita: to'liq joy egallaydi */}
// // //           <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
// // //             <div style={{ width: '100%', height: '100%' }} className={cls.map}>
// // //               <Map
// // //                 placemarkGeometry={placemarkGeometry}
// // //                 setPlacemarkGeometry={setPlacemarkGeometry}
// // //                 setAddress={setAddress}
// // //                 data={data}
// // //                 setData={setData}
// // //                 cls={cls}
// // //               />
// // //             </div>
// // //           </div>

// // //         </div>
// // //       </form>
// // //     </Dialog>
// // //   )
// // // }














// // // import { useEffect, useState } from 'react'
// // // import { Box, Typography, Dialog } from '@mui/material'
// // // import cls from './style.module.scss'
// // // import CardWrapper from '../CardWrapper/CardWrapper'
// // // import Input from '../Input/Input'
// // // import { getGeoCodeAddressList } from '../../utils/yandex.js'
// // // import { btnText, menu } from '../../mock/menu'
// // // import { useRouter } from 'next/router'
// // // import NumberInput from '../NumberInput/NumberInput'
// // // import MapDropDown from '../MapDropDown/MapDropDown'
// // // import Map from '../Map/Map.jsx'
// // // import { useFormik } from 'formik'
// // // import { setCookie } from 'nookies'
// // // import { useDispatch, useSelector } from 'react-redux'
// // // import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// // // import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// // // import { requestV2 } from '../../utils/axios.js'
// // // import { toast } from 'react-toastify'
// // // import useDebounce from '../../utils/usedebounce.js'

// // // export default function AddressModal({ open }) {
// // //   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
// // //   const [address, setAddress] = useState('')
// // //   const [addressList, setAddressList] = useState([])
// // //   const [confirmAddress, setConfirmAddress] = useState(false)
// // //   const [placemarkGeometry, setPlacemarkGeometry] = useState([])

// // //   const debouncedValue = useDebounce(address, 700)
// // //   const { locale, replace } = useRouter()
// // //   const dispatch = useDispatch()
// // //   const { yandexKey } = useSelector((state) => state.address)

// // //   useEffect(() => {
// // //     if (!open) {
// // //       setAddress('')
// // //       setData({ lat: 41.311081, long: 69.240562 })
// // //       setPlacemarkGeometry([])
// // //       setAddressList([])
// // //       setConfirmAddress(false)
// // //       formik.resetForm()
// // //     }
// // //   }, [open])

// // //   useEffect(() => {
// // //     if (open) {
// // //       let count = 0
// // //       async function getYandexKeys() {
// // //         try {
// // //           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
// // //           const keyData = await response.json()
// // //           const keys = keyData?.data
// // //           async function checkKeys() {
// // //             if (!keys || count === keys.length) {
// // //               dispatch(setYandexKey(process.env.MAP_API_KEY))
// // //               return
// // //             }
// // //             const currentKey = keys[count]?.attributes?.key
// // //             const result = await fetch(`https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`)
// // //             if (result.ok) {
// // //               dispatch(setYandexKey(currentKey))
// // //             } else {
// // //               count++; checkKeys()
// // //             }
// // //           }
// // //           checkKeys()
// // //         } catch (e) {
// // //           dispatch(setYandexKey(process.env.MAP_API_KEY))
// // //         }
// // //       }
// // //       getYandexKeys()
// // //     }
// // //   }, [open])

// // //   const formik = useFormik({
// // //     initialValues: {
// // //       flatOrOffice: '', intercom: '', entrance: '', floor: '', address: '', comment: '',
// // //     },
// // //     onSubmit: async (values) => {
// // //       const coords = [data.lat, data.long].join(',')
// // //       try {
// // //         const nearby = await requestV2({
// // //           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
// // //           method: 'POST',
// // //           data: { geo: coords },
// // //           headers: { token: process.env.TOKEN_V2 },
// // //         })
// // //         if (nearby?.data?.polygon?.[0]?.id) {
// // //           dispatch(addAddress({
// // //             address: address,
// // //             comment: values.comment,
// // //             entrance: values.entrance,
// // //             floor: values.floor,
// // //             geo: coords,
// // //             house: values.flatOrOffice,
// // //             code: values.intercom,
// // //           }))
// // //           setCookie({}, 'geoLocation', coords, { path: '/', maxAge: 30 * 24 * 60 * 60 })
// // //           dispatch(setOpenAddress())
// // //           toast.success('Manzil saqlandi')
// // //           setTimeout(() => replace('/'), 500)
// // //         } else {
// // //           toast.error('Bu hududga yetkazib berish mavjud emas')
// // //         }
// // //       } catch (err) {
// // //         toast.error('Xatolik yuz berdi')
// // //       }
// // //     },
// // //   })

// // //   useEffect(() => {
// // //     if (debouncedValue && !confirmAddress) {
// // //       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
// // //         if (res.status === 200) {
// // //           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(item => ({
// // //             label: item?.GeoObject?.name,
// // //             value: item?.GeoObject?.Point?.pos,
// // //             description: item?.GeoObject?.description,
// // //             location: item?.GeoObject?.Point?.pos,
// // //           }))
// // //           setAddressList(list || [])
// // //         }
// // //       })
// // //     }
// // //   }, [debouncedValue, yandexKey])

// // //   return (
// // //     <Dialog
// // //       open={open}
// // //       onClose={() => dispatch(setOpenAddress())}
// // //       fullWidth
// // //       maxWidth="lg"
// // //       PaperProps={{
// // //         style: {
// // //           borderRadius: 20,
// // //           overflow: 'hidden',
// // //           margin: 16,
// // //           height: '90vh',
// // //           maxHeight: 700,
// // //         }
// // //       }}
// // //     >
// // //       {/* Yopish tugmasi */}
// // //       <button
// // //         type="button"
// // //         onClick={() => dispatch(setOpenAddress())}
// // //         style={{
// // //           position: 'absolute',
// // //           top: 14,
// // //           right: 14,
// // //           zIndex: 10,
// // //           background: '#f5f5f5',
// // //           border: 'none',
// // //           borderRadius: '50%',
// // //           width: 36,
// // //           height: 36,
// // //           display: 'flex',
// // //           alignItems: 'center',
// // //           justifyContent: 'center',
// // //           cursor: 'pointer',
// // //         }}
// // //       >
// // //         <CloseRoundedIcon style={{ fontSize: 20, color: '#555' }} />
// // //       </button>

// // //       <form onSubmit={formik.handleSubmit} style={{ height: '100%' }}>
// // //         <div style={{
// // //           display: 'grid',
// // //           gridTemplateColumns: '460px 1fr',
// // //           height: '100%',
// // //           minHeight: 0,
// // //         }}>

// // //           {/* CHAP — Inputlar */}
// // //           <div style={{
// // //             padding: '32px 28px 28px',
// // //             display: 'flex',
// // //             flexDirection: 'column',
// // //             justifyContent: 'space-between',
// // //             height: '100%',
// // //             boxSizing: 'border-box',
// // //             overflowY: 'auto',
// // //             backgroundColor: '#fff',
// // //           }}>
// // //             <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
// // //               <Typography variant="h5" style={{ fontWeight: 700, fontSize: 20, color: '#111', marginBottom: 4 }}>
// // //                 {menu[locale].deliveryAddress}
// // //               </Typography>

// // //               {/* Manzil inputi */}
// // //               <Box position="relative">
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="address"
// // //                   placeholder={menu[locale].address}
// // //                   value={address}
// // //                   onChange={(e) => { setAddress(e.target.value); setConfirmAddress(false) }}
// // //                   required
// // //                   style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// // //                 />
// // //                 {!confirmAddress && addressList.length > 0 && (
// // //                   <MapDropDown
// // //                     options={addressList}
// // //                     setAddressList={setAddressList}
// // //                     setAddress={setAddress}
// // //                     setData={setData}
// // //                     setPlacemarkGeometry={setPlacemarkGeometry}
// // //                     setConfirmAddress={setConfirmAddress}
// // //                   />
// // //                 )}
// // //               </Box>

// // //               {/* 2x2 grid inputlar */}
// // //               <div style={{
// // //                 display: 'grid',
// // //                 gridTemplateColumns: '1fr 1fr',
// // //                 gap: 12,
// // //               }}>
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="flatOrOffice"
// // //                   placeholder={menu[locale].flatOrOffice}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.flatOrOffice}
// // //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// // //                 />
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="intercom"
// // //                   type="number"
// // //                   placeholder={menu[locale].intercom}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.intercom}
// // //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// // //                 />
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="entrance"
// // //                   type="number"
// // //                   placeholder={menu[locale].entrance}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.entrance}
// // //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// // //                 />
// // //                 <input
// // //                   className={cls.personalInput}
// // //                   name="floor"
// // //                   type="number"
// // //                   placeholder={menu[locale].floor}
// // //                   onChange={formik.handleChange}
// // //                   value={formik.values.floor}
// // //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// // //                 />
// // //               </div>

// // //               {/* Izoh */}
// // //               <input
// // //                 className={cls.personalInput}
// // //                 name="comment"
// // //                 placeholder={menu[locale].comment}
// // //                 onChange={formik.handleChange}
// // //                 value={formik.values.comment}
// // //                 style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// // //               />
// // //             </div>

// // //             {/* Saqlash tugmasi — har doim pastda */}
// // //             <button
// // //               type="submit"
// // //               className={cls.button}
// // //               style={{ marginTop: 24, marginBottom: 0 }}
// // //             >
// // //               {btnText[locale].save}
// // //             </button>
// // //           </div>

// // //           {/* O'NG — Yandex xarita */}
// // //           <div style={{ position: 'relative', height: '100%', overflow: 'hidden', minHeight: 0 }}>
// // //             <style>{`
// // //               .map-full [class*="ymaps"] { height: 100% !important; }
// // //               .map-full [class*="ymaps-2"][class*="-controls"] { display: none !important; }
// // //               .map-full [class*="ymaps-2"][class*="-searchbox"] { display: none !important; }
// // //               .map-full button[class*="ymaps"] { display: none !important; }
// // //             `}</style>
// // //             <div className="map-full" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
// // //               <Map
// // //                 placemarkGeometry={placemarkGeometry}
// // //                 setPlacemarkGeometry={setPlacemarkGeometry}
// // //                 setAddress={setAddress}
// // //                 data={data}
// // //                 setData={setData}
// // //                 cls={cls}
// // //               />
// // //             </div>
// // //           </div>

// // //         </div>
// // //       </form>
// // //     </Dialog>
// // //   )
// // // }







// // import { useEffect, useState } from 'react'
// // import { Box, Typography, Dialog } from '@mui/material'
// // import cls from './style.module.scss'
// // import Input from '../Input/Input'
// // import { getGeoCodeAddressList } from '../../utils/yandex.js'
// // import { btnText, menu } from '../../mock/menu'
// // import { useRouter } from 'next/router'
// // import NumberInput from '../NumberInput/NumberInput'
// // import MapDropDown from '../MapDropDown/MapDropDown'
// // import Map from '../Map/Map.jsx'
// // import { useFormik } from 'formik'
// // import { setCookie } from 'nookies'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// // import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// // import { requestV2 } from '../../utils/axios.js'
// // import { toast } from 'react-toastify'
// // import useDebounce from '../../utils/usedebounce.js'

// // export default function AddressModal({ open }) {
// //   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
// //   const [address, setAddress] = useState('')
// //   const [addressList, setAddressList] = useState([])
// //   const [confirmAddress, setConfirmAddress] = useState(false)
// //   const [placemarkGeometry, setPlacemarkGeometry] = useState([])

// //   const debouncedValue = useDebounce(address, 700)
// //   const { locale, replace } = useRouter()
// //   const dispatch = useDispatch()
// //   const { yandexKey } = useSelector((state) => state.address)

// //   useEffect(() => {
// //     if (!open) {
// //       setAddress('')
// //       setData({ lat: 41.311081, long: 69.240562 })
// //       setPlacemarkGeometry([])
// //       setAddressList([])
// //       setConfirmAddress(false)
// //       formik.resetForm()
// //     }
// //   }, [open])

// //   useEffect(() => {
// //     if (open) {
// //       let count = 0
// //       async function getYandexKeys() {
// //         try {
// //           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
// //           const keyData = await response.json()
// //           const keys = keyData?.data
// //           async function checkKeys() {
// //             if (!keys || count === keys.length) {
// //               dispatch(setYandexKey(process.env.MAP_API_KEY))
// //               return
// //             }
// //             const currentKey = keys[count]?.attributes?.key
// //             const result = await fetch(`https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`)
// //             if (result.ok) {
// //               dispatch(setYandexKey(currentKey))
// //             } else {
// //               count++; checkKeys()
// //             }
// //           }
// //           checkKeys()
// //         } catch (e) {
// //           dispatch(setYandexKey(process.env.MAP_API_KEY))
// //         }
// //       }
// //       getYandexKeys()
// //     }
// //   }, [open])

// //   const formik = useFormik({
// //     initialValues: {
// //       flatOrOffice: '', intercom: '', entrance: '', floor: '', address: '', comment: '',
// //     },
// //     onSubmit: async (values) => {
// //       const coords = [data.lat, data.long].join(',')
// //       try {
// //         const nearby = await requestV2({
// //           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
// //           method: 'POST',
// //           data: { geo: coords },
// //           headers: { token: process.env.TOKEN_V2 },
// //         })
// //         if (nearby?.data?.polygon?.[0]?.id) {
// //           dispatch(addAddress({
// //             address: address,
// //             comment: values.comment,
// //             entrance: values.entrance,
// //             floor: values.floor,
// //             geo: coords,
// //             house: values.flatOrOffice,
// //             code: values.intercom,
// //           }))
// //           setCookie({}, 'geoLocation', coords, { path: '/', maxAge: 30 * 24 * 60 * 60 })
// //           dispatch(setOpenAddress())
// //           toast.success('Manzil saqlandi')
// //           setTimeout(() => replace('/'), 500)
// //         } else {
// //           toast.error('Bu hududga yetkazib berish mavjud emas')
// //         }
// //       } catch (err) {
// //         toast.error('Xatolik yuz berdi')
// //       }
// //     },
// //   })

// //   useEffect(() => {
// //     if (debouncedValue && !confirmAddress) {
// //       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
// //         if (res.status === 200) {
// //           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(item => ({
// //             label: item?.GeoObject?.name,
// //             value: item?.GeoObject?.Point?.pos,
// //             description: item?.GeoObject?.description,
// //             location: item?.GeoObject?.Point?.pos,
// //           }))
// //           setAddressList(list || [])
// //         }
// //       })
// //     }
// //   }, [debouncedValue, yandexKey])

// //   return (
// //     <Dialog
// //       open={open}
// //       onClose={() => dispatch(setOpenAddress())}
// //       fullWidth
// //       maxWidth="lg"
// //       PaperProps={{
// //         style: {
// //           borderRadius: 20,
// //           overflow: 'hidden',
// //           margin: 'clamp(0px, 2vw, 16px)',
// //           height: '95vh',
// //           maxHeight: 700,
// //           width: '100%',
// //         }
// //       }}
// //     >
// //       {/* Yopish tugmasi */}
// //       <button
// //         type="button"
// //         onClick={() => dispatch(setOpenAddress())}
// //         style={{
// //           position: 'absolute',
// //           top: 14,
// //           right: 14,
// //           zIndex: 10,
// //           background: '#f5f5f5',
// //           border: 'none',
// //           borderRadius: '50%',
// //           width: 36,
// //           height: 36,
// //           display: 'flex',
// //           alignItems: 'center',
// //           justifyContent: 'center',
// //           cursor: 'pointer',
// //         }}
// //       >
// //         <CloseRoundedIcon style={{ fontSize: 20, color: '#555' }} />
// //       </button>

// //       <form onSubmit={formik.handleSubmit} style={{ height: '100%' }}>
// //         <div style={{
// //           display: 'grid',
// //           gridTemplateColumns: 'min(460px, 100%) 1fr',
// //           height: '100%',
// //         }}>

// //           {/* CHAP — Inputlar */}
// //           <div style={{
// //             padding: 'clamp(16px, 4vw, 32px) clamp(16px, 4vw, 28px) 24px',
// //             height: '100%',
// //             boxSizing: 'border-box',
// //             overflowY: 'auto',
// //             display: 'flex',
// //             flexDirection: 'column',
// //             justifyContent: 'space-between',
// //             backgroundColor: '#fff',
// //           }}>
// //             <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
// //               <Typography variant="h5" style={{ fontWeight: 700, fontSize: 20, color: '#111', marginBottom: 4 }}>
// //                 {menu[locale].deliveryAddress}
// //               </Typography>

// //               {/* Manzil inputi */}
// //               <Box position="relative">
// //                 <input
// //                   className={cls.personalInput}
// //                   name="address"
// //                   placeholder={menu[locale].address}
// //                   value={address}
// //                   onChange={(e) => { setAddress(e.target.value); setConfirmAddress(false) }}
// //                   required
// //                   style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                 />
// //                 {!confirmAddress && addressList.length > 0 && (
// //                   <MapDropDown
// //                     options={addressList}
// //                     setAddressList={setAddressList}
// //                     setAddress={setAddress}
// //                     setData={setData}
// //                     setPlacemarkGeometry={setPlacemarkGeometry}
// //                     setConfirmAddress={setConfirmAddress}
// //                   />
// //                 )}
// //               </Box>

// //               {/* 2x2 grid inputlar */}
// //               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
// //                 <input
// //                   className={cls.personalInput}
// //                   name="flatOrOffice"
// //                   placeholder={menu[locale].flatOrOffice}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.flatOrOffice}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //                 <input
// //                   className={cls.personalInput}
// //                   name="intercom"
// //                   type="number"
// //                   placeholder={menu[locale].intercom}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.intercom}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //                 <input
// //                   className={cls.personalInput}
// //                   name="entrance"
// //                   type="number"
// //                   placeholder={menu[locale].entrance}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.entrance}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //                 <input
// //                   className={cls.personalInput}
// //                   name="floor"
// //                   type="number"
// //                   placeholder={menu[locale].floor}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.floor}
// //                   style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                 />
// //               </div>

// //               {/* Izoh */}
// //               <input
// //                 className={cls.personalInput}
// //                 name="comment"
// //                 placeholder={menu[locale].comment}
// //                 onChange={formik.handleChange}
// //                 value={formik.values.comment}
// //                 style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //               />
// //             </div>

// //             {/* Saqlash tugmasi — har doim pastda */}
// //             <button type="submit" className={cls.button} style={{ marginTop: 24 }}>
// //               {btnText[locale].save}
// //             </button>
// //           </div>

// //           {/* O'NG — Yandex xarita: to'liq balandlikni egallaydi, mobilda yashiq */}
// //           <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}
// //             className="address-map-col">
// //             <style>{`
// //               @media (max-width: 600px) { .address-map-col { display: none !important; } }
// //             `}</style>
// //             {/* Yandex controls ni CSS bilan yashirish */}
// //             <style>{`
// //               .ymaps-hide-controls [class*="ymaps-2"][class*="-controls__toolbar"] { display: none !important; }
// //               .ymaps-hide-controls [class*="ymaps-2"][class*="-searchbox"] { display: none !important; }
// //               .ymaps-hide-controls [class*="ymaps-2"][class*="-float-button"] { display: none !important; }
// //             `}</style>
// //             <div
// //               className="ymaps-hide-controls"
// //               style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
// //             >
// //               <Map
// //                 placemarkGeometry={placemarkGeometry}
// //                 setPlacemarkGeometry={setPlacemarkGeometry}
// //                 setAddress={setAddress}
// //                 data={data}
// //                 setData={setData}
// //                 cls={cls}
// //               />
// //             </div>
// //           </div>

// //         </div>
// //       </form>
// //     </Dialog>
// //   )
// // }




















// // import { useEffect, useState } from 'react'
// // import { Box, Typography, Dialog } from '@mui/material'
// // import cls from './style.module.scss'
// // import { getGeoCodeAddressList } from '../../utils/yandex.js'
// // import { btnText, menu } from '../../mock/menu'
// // import { useRouter } from 'next/router'
// // import MapDropDown from '../MapDropDown/MapDropDown'
// // import Map from '../Map/Map.jsx'
// // import { useFormik } from 'formik'
// // import { setCookie } from 'nookies'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// // import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// // import { requestV2 } from '../../utils/axios.js'
// // import { toast } from 'react-toastify'
// // import useDebounce from '../../utils/usedebounce.js'

// // export default function AddressModal({ open }) {
// //   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
// //   const [address, setAddress] = useState('')
// //   const [addressList, setAddressList] = useState([])
// //   const [confirmAddress, setConfirmAddress] = useState(false)
// //   const [placemarkGeometry, setPlacemarkGeometry] = useState([])

// //   const debouncedValue = useDebounce(address, 700)
// //   const { locale, replace } = useRouter()
// //   const dispatch = useDispatch()
// //   const { yandexKey } = useSelector((state) => state.address)

// //   useEffect(() => {
// //     if (!open) {
// //       setAddress('')
// //       setData({ lat: 41.311081, long: 69.240562 })
// //       setPlacemarkGeometry([])
// //       setAddressList([])
// //       setConfirmAddress(false)
// //       formik.resetForm()
// //     }
// //   }, [open])

// //   useEffect(() => {
// //     if (open) {
// //       let count = 0
// //       async function getYandexKeys() {
// //         try {
// //           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
// //           const keyData = await response.json()
// //           const keys = keyData?.data
// //           async function checkKeys() {
// //             if (!keys || count === keys.length) {
// //               dispatch(setYandexKey(process.env.MAP_API_KEY))
// //               return
// //             }
// //             const currentKey = keys[count]?.attributes?.key
// //             const result = await fetch(`https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`)
// //             if (result.ok) {
// //               dispatch(setYandexKey(currentKey))
// //             } else {
// //               count++; checkKeys()
// //             }
// //           }
// //           checkKeys()
// //         } catch (e) {
// //           dispatch(setYandexKey(process.env.MAP_API_KEY))
// //         }
// //       }
// //       getYandexKeys()
// //     }
// //   }, [open])

// //   const formik = useFormik({
// //     initialValues: {
// //       flatOrOffice: '', intercom: '', entrance: '', floor: '', address: '', comment: '',
// //     },
// //     onSubmit: async (values) => {
// //       const coords = [data.lat, data.long].join(',')
// //       try {
// //         const nearby = await requestV2({
// //           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
// //           method: 'POST',
// //           data: { geo: coords },
// //           headers: { token: process.env.TOKEN_V2 },
// //         })
// //         if (nearby?.data?.polygon?.[0]?.id) {
// //           dispatch(addAddress({
// //             address: address,
// //             comment: values.comment,
// //             entrance: values.entrance,
// //             floor: values.floor,
// //             geo: coords,
// //             house: values.flatOrOffice,
// //             code: values.intercom,
// //           }))
// //           setCookie({}, 'geoLocation', coords, { path: '/', maxAge: 30 * 24 * 60 * 60 })
// //           dispatch(setOpenAddress())
// //           toast.success('Manzil saqlandi')
// //           setTimeout(() => replace('/'), 500)
// //         } else {
// //           toast.error('Bu hududga yetkazib berish mavjud emas')
// //         }
// //       } catch (err) {
// //         toast.error('Xatolik yuz berdi')
// //       }
// //     },
// //   })

// //   useEffect(() => {
// //     if (debouncedValue && !confirmAddress) {
// //       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
// //         if (res.status === 200) {
// //           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(item => ({
// //             label: item?.GeoObject?.name,
// //             value: item?.GeoObject?.Point?.pos,
// //             description: item?.GeoObject?.description,
// //             location: item?.GeoObject?.Point?.pos,
// //           }))
// //           setAddressList(list || [])
// //         }
// //       })
// //     }
// //   }, [debouncedValue, yandexKey])

// //   const handleClose = () => dispatch(setOpenAddress())

// //   return (
// //     <Dialog
// //       open={open}
// //       onClose={handleClose}
// //       fullWidth
// //       maxWidth="lg"
// //       PaperProps={{
// //         style: {
// //           borderRadius: 20,
// //           // ✅ overflow: visible — header tashqariga chiqmasin
// //           overflow: 'visible',
// //           margin: 'clamp(0px, 2vw, 16px)',
// //           maxHeight: 'calc(95vh)',
// //           width: '100%',
// //           // ✅ flex column — header + content ajralsin
// //           display: 'flex',
// //           flexDirection: 'column',
// //         }
// //       }}
// //       // ✅ overflow: visible bo'lsa ham backdrop ishlashi uchun
// //       sx={{
// //         '& .MuiDialog-container': {
// //           alignItems: 'center',
// //         },
// //         '& .MuiPaper-root': {
// //           overflow: 'visible !important',
// //         }
// //       }}
// //     >
// //       {/* ✅ HEADER — sarlavha + X tugmasi, DOIM YUQORIDA */}
// //       <div style={{
// //         display: 'flex',
// //         alignItems: 'center',
// //         justifyContent: 'space-between',
// //         padding: '14px 20px',
// //         borderBottom: '1px solid #f0f0f0',
// //         backgroundColor: '#fff',
// //         borderRadius: '20px 20px 0 0',
// //         // ✅ flexShrink: 0 — content uzaysa ham header o'lchami o'zgarmaydi
// //         flexShrink: 0,
// //       }}>
// //         <Typography style={{
// //           fontWeight: 700,
// //           fontSize: 17,
// //           color: '#111',
// //           fontFamily: '"Open Sans", sans-serif',
// //         }}>
// //           {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
// //         </Typography>

// //         {/* ✅ X TUGMASI */}
// //         <button
// //           type="button"
// //           onClick={handleClose}
// //           style={{
// //             background: '#f0f0f0',
// //             border: 'none',
// //             borderRadius: '50%',
// //             width: 36,
// //             height: 36,
// //             minWidth: 36,
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'center',
// //             cursor: 'pointer',
// //             transition: 'background 0.2s',
// //           }}
// //           onMouseEnter={e => e.currentTarget.style.background = '#ddd'}
// //           onMouseLeave={e => e.currentTarget.style.background = '#f0f0f0'}
// //         >
// //           <CloseRoundedIcon style={{ fontSize: 20, color: '#444' }} />
// //         </button>
// //       </div>

// //       {/* ✅ CONTENT — scroll bo'ladi, header emas */}
// //       <div style={{ flex: 1, overflow: 'hidden', minHeight: 0, height: 'clamp(300px, 70vh, 640px)' }}>
// //         <form onSubmit={formik.handleSubmit} style={{ height: '100%' }}>
// //           <div style={{
// //             display: 'grid',
// //             gridTemplateColumns: 'min(460px, 100%) 1fr',
// //             height: '100%',
// //           }}>

// //             {/* CHAP — Inputlar */}
// //             <div style={{
// //               padding: 'clamp(16px, 4vw, 28px) clamp(16px, 4vw, 28px) 20px',
// //               height: '100%',
// //               boxSizing: 'border-box',
// //               overflowY: 'auto',
// //               display: 'flex',
// //               flexDirection: 'column',
// //               justifyContent: 'space-between',
// //               backgroundColor: '#fff',
// //               borderRadius: '0 0 0 20px',
// //             }}>
// //               <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

// //                 <Box position="relative">
// //                   <input
// //                     className={cls.personalInput}
// //                     name="address"
// //                     placeholder={menu[locale].address}
// //                     value={address}
// //                     onChange={(e) => { setAddress(e.target.value); setConfirmAddress(false) }}
// //                     required
// //                     style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                   />
// //                   {!confirmAddress && addressList.length > 0 && (
// //                     <MapDropDown
// //                       options={addressList}
// //                       setAddressList={setAddressList}
// //                       setAddress={setAddress}
// //                       setData={setData}
// //                       setPlacemarkGeometry={setPlacemarkGeometry}
// //                       setConfirmAddress={setConfirmAddress}
// //                     />
// //                   )}
// //                 </Box>

// //                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
// //                   <input
// //                     className={cls.personalInput}
// //                     name="flatOrOffice"
// //                     placeholder={menu[locale].flatOrOffice}
// //                     onChange={formik.handleChange}
// //                     value={formik.values.flatOrOffice}
// //                     style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                   />
// //                   <input
// //                     className={cls.personalInput}
// //                     name="intercom"
// //                     type="number"
// //                     placeholder={menu[locale].intercom}
// //                     onChange={formik.handleChange}
// //                     value={formik.values.intercom}
// //                     style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                   />
// //                   <input
// //                     className={cls.personalInput}
// //                     name="entrance"
// //                     type="number"
// //                     placeholder={menu[locale].entrance}
// //                     onChange={formik.handleChange}
// //                     value={formik.values.entrance}
// //                     style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                   />
// //                   <input
// //                     className={cls.personalInput}
// //                     name="floor"
// //                     type="number"
// //                     placeholder={menu[locale].floor}
// //                     onChange={formik.handleChange}
// //                     value={formik.values.floor}
// //                     style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                   />
// //                 </div>

// //                 <input
// //                   className={cls.personalInput}
// //                   name="comment"
// //                   placeholder={menu[locale].comment}
// //                   onChange={formik.handleChange}
// //                   value={formik.values.comment}
// //                   style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                 />
// //               </div>

// //               <button type="submit" className={cls.button} style={{ marginTop: 24 }}>
// //                 {btnText[locale].save}
// //               </button>
// //             </div>

// //             {/* O'NG — Xarita */}
// //             <div
// //               style={{ position: 'relative', height: '100%', overflow: 'hidden', borderRadius: '0 0 20px 0' }}
// //               className="address-map-col"
// //             >
// //               <style>{`
// //                 @media (max-width: 600px) { .address-map-col { display: none !important; } }
// //                 .ymaps-hide-controls [class*="ymaps-2"][class*="-controls__toolbar"] { display: none !important; }
// //                 .ymaps-hide-controls [class*="ymaps-2"][class*="-searchbox"] { display: none !important; }
// //                 .ymaps-hide-controls [class*="ymaps-2"][class*="-float-button"] { display: none !important; }
// //               `}</style>
// //               <div
// //                 className="ymaps-hide-controls"
// //                 style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
// //               >
// //                 <Map
// //                   placemarkGeometry={placemarkGeometry}
// //                   setPlacemarkGeometry={setPlacemarkGeometry}
// //                   setAddress={setAddress}
// //                   data={data}
// //                   setData={setData}
// //                   cls={cls}
// //                 />
// //               </div>
// //             </div>

// //           </div>
// //         </form>
// //       </div>
// //     </Dialog>
// //   )
// // }







// // import { useEffect, useState } from 'react'
// // import { Box, Typography, Dialog } from '@mui/material'
// // import cls from './style.module.scss'
// // import { getGeoCodeAddressList } from '../../utils/yandex.js'
// // import { btnText, menu } from '../../mock/menu'
// // import { useRouter } from 'next/router'
// // import MapDropDown from '../MapDropDown/MapDropDown'
// // import Map from '../Map/Map.jsx'
// // import { useFormik } from 'formik'
// // import { setCookie } from 'nookies'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// // import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// // import { requestV2 } from '../../utils/axios.js'
// // import { toast } from 'react-toastify'
// // import useDebounce from '../../utils/usedebounce.js'

// // export default function AddressModal({ open }) {
// //   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
// //   const [address, setAddress] = useState('')
// //   const [addressList, setAddressList] = useState([])
// //   const [confirmAddress, setConfirmAddress] = useState(false)
// //   const [placemarkGeometry, setPlacemarkGeometry] = useState([])
// //   // ✅ Ekran kengligini state da saqlaymiz
// //   const [isMobile, setIsMobile] = useState(false)

// //   const debouncedValue = useDebounce(address, 700)
// //   const { locale, replace } = useRouter()
// //   const dispatch = useDispatch()
// //   const { yandexKey } = useSelector((state) => state.address)

// //   // ✅ Ekran kengligini kuzatamiz
// //   useEffect(() => {
// //     const check = () => setIsMobile(window.innerWidth <= 600)
// //     check()
// //     window.addEventListener('resize', check)
// //     return () => window.removeEventListener('resize', check)
// //   }, [])

// //   useEffect(() => {
// //     if (!open) {
// //       setAddress('')
// //       setData({ lat: 41.311081, long: 69.240562 })
// //       setPlacemarkGeometry([])
// //       setAddressList([])
// //       setConfirmAddress(false)
// //       formik.resetForm()
// //     }
// //   }, [open])

// //   useEffect(() => {
// //     if (open) {
// //       let count = 0
// //       async function getYandexKeys() {
// //         try {
// //           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
// //           const keyData = await response.json()
// //           const keys = keyData?.data
// //           async function checkKeys() {
// //             if (!keys || count === keys.length) {
// //               dispatch(setYandexKey(process.env.MAP_API_KEY))
// //               return
// //             }
// //             const currentKey = keys[count]?.attributes?.key
// //             const result = await fetch(
// //               `https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`
// //             )
// //             if (result.ok) {
// //               dispatch(setYandexKey(currentKey))
// //             } else {
// //               count++
// //               checkKeys()
// //             }
// //           }
// //           checkKeys()
// //         } catch (e) {
// //           dispatch(setYandexKey(process.env.MAP_API_KEY))
// //         }
// //       }
// //       getYandexKeys()
// //     }
// //   }, [open])

// //   const formik = useFormik({
// //     initialValues: {
// //       flatOrOffice: '',
// //       intercom: '',
// //       entrance: '',
// //       floor: '',
// //       address: '',
// //       comment: '',
// //     },
// //     onSubmit: async (values) => {
// //       const coords = [data.lat, data.long].join(',')
// //       try {
// //         const nearby = await requestV2({
// //           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
// //           method: 'POST',
// //           data: { geo: coords },
// //           headers: { token: process.env.TOKEN_V2 },
// //         })
// //         if (nearby?.data?.polygon?.[0]?.id) {
// //           dispatch(addAddress({
// //             address: address,
// //             comment: values.comment,
// //             entrance: values.entrance,
// //             floor: values.floor,
// //             geo: coords,
// //             house: values.flatOrOffice,
// //             code: values.intercom,
// //           }))
// //           setCookie({}, 'geoLocation', coords, {
// //             path: '/',
// //             maxAge: 30 * 24 * 60 * 60,
// //           })
// //           dispatch(setOpenAddress())
// //           toast.success('Manzil saqlandi')
// //           setTimeout(() => replace('/'), 500)
// //         } else {
// //           toast.error('Bu hududga yetkazib berish mavjud emas')
// //         }
// //       } catch (err) {
// //         toast.error('Xatolik yuz berdi')
// //       }
// //     },
// //   })

// //   useEffect(() => {
// //     if (debouncedValue && !confirmAddress) {
// //       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
// //         if (res.status === 200) {
// //           const list =
// //             res?.data?.response?.GeoObjectCollection?.featureMember?.map(
// //               (item) => ({
// //                 label: item?.GeoObject?.name,
// //                 value: item?.GeoObject?.Point?.pos,
// //                 description: item?.GeoObject?.description,
// //                 location: item?.GeoObject?.Point?.pos,
// //               })
// //             )
// //           setAddressList(list || [])
// //         }
// //       })
// //     }
// //   }, [debouncedValue, yandexKey])

// //   const handleClose = () => dispatch(setOpenAddress())

// //   const mapKey = open ? 'map-open' : 'map-closed'

// //   // ✅ Map komponenti — qayta ishlatamiz
// //   const MapBlock = ({ id }) => (
// //     <div
// //       style={{ width: '100%', height: '100%' }}
// //       className="ymaps-hide"
// //     >
// //       <Map
// //         key={`${id}-${mapKey}`}
// //         placemarkGeometry={placemarkGeometry}
// //         setPlacemarkGeometry={setPlacemarkGeometry}
// //         setAddress={setAddress}
// //         data={data}
// //         setData={setData}
// //         cls={cls}
// //       />
// //     </div>
// //   )

// //   return (
// //     <>
// //       <style>{`
// //         .ymaps-hide [class*="ymaps-2"][class*="-controls__toolbar"],
// //         .ymaps-hide [class*="ymaps-2"][class*="-searchbox"],
// //         .ymaps-hide [class*="ymaps-2"][class*="-float-button"] {
// //           display: none !important;
// //         }
// //       `}</style>

// //       <Dialog
// //         open={open}
// //         onClose={handleClose}
// //         fullWidth
// //         maxWidth={false}
// //         sx={{
// //           // ✅ Modal tepadan boshlansin — nav tagida
// //           '& .MuiDialog-container': {
// //             alignItems: 'flex-start',
// //             justifyContent: 'center',
// //             paddingTop: '60px',
// //             paddingBottom: '70px',
// //           },
// //           '& .MuiPaper-root': {
// //             borderRadius: '20px',
// //             overflow: 'hidden',
// //             margin: '0 12px',
// //             maxWidth: '760px',
// //             width: '100%',
// //             maxHeight: 'calc(100vh - 140px)',
// //             display: 'flex',
// //             flexDirection: 'column',
// //             boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
// //           },
// //         }}
// //       >
// //         {/* ── HEADER ── */}
// //         <div style={{
// //           display: 'flex',
// //           alignItems: 'center',
// //           justifyContent: 'space-between',
// //           padding: '12px 18px',
// //           borderBottom: '1px solid #f0f0f0',
// //           backgroundColor: '#fff',
// //           flexShrink: 0,
// //         }}>
// //           <Typography style={{
// //             fontWeight: 700,
// //             fontSize: 16,
// //             color: '#111',
// //             fontFamily: '"Open Sans", sans-serif',
// //           }}>
// //             {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
// //           </Typography>

// //           <button
// //             type="button"
// //             onClick={handleClose}
// //             style={{
// //               background: '#f0f0f0',
// //               border: 'none',
// //               borderRadius: '50%',
// //               width: 34,
// //               height: 34,
// //               minWidth: 34,
// //               display: 'flex',
// //               alignItems: 'center',
// //               justifyContent: 'center',
// //               cursor: 'pointer',
// //               transition: 'background 0.2s',
// //               flexShrink: 0,
// //             }}
// //             onMouseEnter={(e) => (e.currentTarget.style.background = '#ddd')}
// //             onMouseLeave={(e) => (e.currentTarget.style.background = '#f0f0f0')}
// //           >
// //             <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
// //           </button>
// //         </div>

// //         {/* ── CONTENT ── */}
// //         <div style={{
// //           flex: 1,
// //           minHeight: 0,
// //           overflow: 'hidden',
// //           display: 'flex',
// //           flexDirection: 'column',
// //         }}>
// //           <form
// //             onSubmit={formik.handleSubmit}
// //             style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
// //           >
// //             {isMobile ? (
// //               // ══════════════════════════════════
// //               // ✅ MOBIL LAYOUT — ustma-ust, scroll
// //               // ══════════════════════════════════
// //               <div style={{
// //                 display: 'flex',
// //                 flexDirection: 'column',
// //                 overflowY: 'auto',
// //                 WebkitOverflowScrolling: 'touch',
// //                 flex: 1,
// //               }}>
// //                 {/* Inputlar */}
// //                 <div style={{
// //                   padding: '16px',
// //                   display: 'flex',
// //                   flexDirection: 'column',
// //                   gap: 10,
// //                   flexShrink: 0,
// //                 }}>
// //                   {/* Manzil */}
// //                   <Box position="relative">
// //                     <input
// //                       className={cls.personalInput}
// //                       name="address"
// //                       placeholder={menu[locale].address}
// //                       value={address}
// //                       onChange={(e) => {
// //                         setAddress(e.target.value)
// //                         setConfirmAddress(false)
// //                       }}
// //                       required
// //                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                     />
// //                     {!confirmAddress && addressList.length > 0 && (
// //                       <MapDropDown
// //                         options={addressList}
// //                         setAddressList={setAddressList}
// //                         setAddress={setAddress}
// //                         setData={setData}
// //                         setPlacemarkGeometry={setPlacemarkGeometry}
// //                         setConfirmAddress={setConfirmAddress}
// //                       />
// //                     )}
// //                   </Box>

// //                   {/* 2x2 grid inputlar */}
// //                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
// //                     <input
// //                       className={cls.personalInput}
// //                       name="flatOrOffice"
// //                       placeholder={menu[locale].flatOrOffice}
// //                       onChange={formik.handleChange}
// //                       value={formik.values.flatOrOffice}
// //                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                     />
// //                     <input
// //                       className={cls.personalInput}
// //                       name="intercom"
// //                       type="number"
// //                       placeholder={menu[locale].intercom}
// //                       onChange={formik.handleChange}
// //                       value={formik.values.intercom}
// //                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                     />
// //                     <input
// //                       className={cls.personalInput}
// //                       name="entrance"
// //                       type="number"
// //                       placeholder={menu[locale].entrance}
// //                       onChange={formik.handleChange}
// //                       value={formik.values.entrance}
// //                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                     />
// //                     <input
// //                       className={cls.personalInput}
// //                       name="floor"
// //                       type="number"
// //                       placeholder={menu[locale].floor}
// //                       onChange={formik.handleChange}
// //                       value={formik.values.floor}
// //                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                     />
// //                   </div>

// //                   {/* Izoh */}
// //                   <input
// //                     className={cls.personalInput}
// //                     name="comment"
// //                     placeholder={menu[locale].comment}
// //                     onChange={formik.handleChange}
// //                     value={formik.values.comment}
// //                     style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                   />
// //                 </div>

// //                 {/* ✅ MOBIL MAP — inputlar tagida, to'liq ko'rinadi */}
// //                 <div style={{
// //                   width: '100%',
// //                   height: 260,
// //                   flexShrink: 0,
// //                   overflow: 'hidden',
// //                 }}>
// //                   <MapBlock id="mobile" />
// //                 </div>

// //                 {/* Saqlash tugmasi */}
// //                 <div style={{ padding: '12px 16px', flexShrink: 0 }}>
// //                   <button
// //                     type="submit"
// //                     className={cls.button}
// //                     style={{ marginTop: 0 }}
// //                   >
// //                     {btnText[locale].save}
// //                   </button>
// //                 </div>
// //               </div>
// //             ) : (
// //               // ══════════════════════════════════
// //               // ✅ DESKTOP LAYOUT — yonma-yon
// //               // ══════════════════════════════════
// //               <div style={{
// //                 display: 'grid',
// //                 gridTemplateColumns: '300px 1fr',
// //                 flex: 1,
// //                 minHeight: 0,
// //                 overflow: 'hidden',
// //               }}>
// //                 {/* Chap — inputlar */}
// //                 <div style={{
// //                   display: 'flex',
// //                   flexDirection: 'column',
// //                   overflowY: 'auto',
// //                   padding: '16px',
// //                   background: '#fff',
// //                   borderRight: '1px solid #f0f0f0',
// //                   boxSizing: 'border-box',
// //                   justifyContent: 'space-between',
// //                 }}>
// //                   <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
// //                     <Box position="relative">
// //                       <input
// //                         className={cls.personalInput}
// //                         name="address"
// //                         placeholder={menu[locale].address}
// //                         value={address}
// //                         onChange={(e) => {
// //                           setAddress(e.target.value)
// //                           setConfirmAddress(false)
// //                         }}
// //                         required
// //                         style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                       />
// //                       {!confirmAddress && addressList.length > 0 && (
// //                         <MapDropDown
// //                           options={addressList}
// //                           setAddressList={setAddressList}
// //                           setAddress={setAddress}
// //                           setData={setData}
// //                           setPlacemarkGeometry={setPlacemarkGeometry}
// //                           setConfirmAddress={setConfirmAddress}
// //                         />
// //                       )}
// //                     </Box>

// //                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
// //                       <input
// //                         className={cls.personalInput}
// //                         name="flatOrOffice"
// //                         placeholder={menu[locale].flatOrOffice}
// //                         onChange={formik.handleChange}
// //                         value={formik.values.flatOrOffice}
// //                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                       />
// //                       <input
// //                         className={cls.personalInput}
// //                         name="intercom"
// //                         type="number"
// //                         placeholder={menu[locale].intercom}
// //                         onChange={formik.handleChange}
// //                         value={formik.values.intercom}
// //                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                       />
// //                       <input
// //                         className={cls.personalInput}
// //                         name="entrance"
// //                         type="number"
// //                         placeholder={menu[locale].entrance}
// //                         onChange={formik.handleChange}
// //                         value={formik.values.entrance}
// //                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                       />
// //                       <input
// //                         className={cls.personalInput}
// //                         name="floor"
// //                         type="number"
// //                         placeholder={menu[locale].floor}
// //                         onChange={formik.handleChange}
// //                         value={formik.values.floor}
// //                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
// //                       />
// //                     </div>

// //                     <input
// //                       className={cls.personalInput}
// //                       name="comment"
// //                       placeholder={menu[locale].comment}
// //                       onChange={formik.handleChange}
// //                       value={formik.values.comment}
// //                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
// //                     />
// //                   </div>

// //                   <button
// //                     type="submit"
// //                     className={cls.button}
// //                     style={{ marginTop: 16, flexShrink: 0 }}
// //                   >
// //                     {btnText[locale].save}
// //                   </button>
// //                 </div>

// //                 {/* O'ng — desktop xarita */}
// //                 <div style={{ position: 'relative', overflow: 'hidden' }}>
// //                   <div style={{ position: 'absolute', inset: 0 }}>
// //                     <MapBlock id="desktop" />
// //                   </div>
// //                 </div>
// //               </div>
// //             )}
// //           </form>
// //         </div>
// //       </Dialog>
// //     </>
// //   )
// // }



// import { useEffect, useState } from 'react'
// import { Box, Typography, Dialog } from '@mui/material'
// import cls from './style.module.scss'
// import { getGeoCodeAddressList } from '../../utils/yandex.js'
// import { btnText, menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import MapDropDown from '../MapDropDown/MapDropDown'
// import Map from '../Map/Map.jsx'
// import { useFormik } from 'formik'
// import { setCookie } from 'nookies'
// import { useDispatch, useSelector } from 'react-redux'
// import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// import { requestV2 } from '../../utils/axios.js'
// import { toast } from 'react-toastify'
// import useDebounce from '../../utils/usedebounce.js'

// export default function AddressModal({ open }) {
//   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
//   const [address, setAddress] = useState('')
//   const [addressList, setAddressList] = useState([])
//   const [confirmAddress, setConfirmAddress] = useState(false)
//   const [placemarkGeometry, setPlacemarkGeometry] = useState([])
//   // ✅ Ekran kengligini state da saqlaymiz
//   const [isMobile, setIsMobile] = useState(false)

//   const debouncedValue = useDebounce(address, 700)
//   const { locale, replace } = useRouter()
//   const dispatch = useDispatch()
//   const { yandexKey } = useSelector((state) => state.address)

//   // ✅ Ekran kengligini kuzatamiz
//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth <= 600)
//     check()
//     window.addEventListener('resize', check)
//     return () => window.removeEventListener('resize', check)
//   }, [])

//   useEffect(() => {
//     if (!open) {
//       setAddress('')
//       setData({ lat: 41.311081, long: 69.240562 })
//       setPlacemarkGeometry([])
//       setAddressList([])
//       setConfirmAddress(false)
//       formik.resetForm()
//     }
//   }, [open])

//   useEffect(() => {
//     if (open) {
//       let count = 0
//       async function getYandexKeys() {
//         try {
//           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
//           const keyData = await response.json()
//           const keys = keyData?.data
//           async function checkKeys() {
//             if (!keys || count === keys.length) {
//               dispatch(setYandexKey(process.env.MAP_API_KEY))
//               return
//             }
//             const currentKey = keys[count]?.attributes?.key
//             const result = await fetch(
//               `https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`
//             )
//             if (result.ok) {
//               dispatch(setYandexKey(currentKey))
//             } else {
//               count++
//               checkKeys()
//             }
//           }
//           checkKeys()
//         } catch (e) {
//           dispatch(setYandexKey(process.env.MAP_API_KEY))
//         }
//       }
//       getYandexKeys()
//     }
//   }, [open])

//   const formik = useFormik({
//     initialValues: {
//       flatOrOffice: '',
//       intercom: '',
//       entrance: '',
//       floor: '',
//       address: '',
//       comment: '',
//     },
//     onSubmit: async (values) => {
//       const coords = [data.lat, data.long].join(',')
//       try {
//         const nearby = await requestV2({
//           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
//           method: 'POST',
//           data: { geo: coords },
//           headers: { token: process.env.TOKEN_V2 },
//         })
//         if (nearby?.data?.polygon?.[0]?.id) {
//           dispatch(addAddress({
//             address: address,
//             comment: values.comment,
//             entrance: values.entrance,
//             floor: values.floor,
//             geo: coords,
//             house: values.flatOrOffice,
//             code: values.intercom,
//           }))
//           setCookie({}, 'geoLocation', coords, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           dispatch(setOpenAddress())
//           toast.success('Manzil saqlandi')
//           setTimeout(() => replace('/'), 500)
//         } else {
//           toast.error('Bu hududga yetkazib berish mavjud emas')
//         }
//       } catch (err) {
//         toast.error('Xatolik yuz berdi')
//       }
//     },
//   })

//   useEffect(() => {
//     if (debouncedValue && !confirmAddress) {
//       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
//         if (res.status === 200) {
//           const list =
//             res?.data?.response?.GeoObjectCollection?.featureMember?.map(
//               (item) => ({
//                 label: item?.GeoObject?.name,
//                 value: item?.GeoObject?.Point?.pos,
//                 description: item?.GeoObject?.description,
//                 location: item?.GeoObject?.Point?.pos,
//               })
//             )
//           setAddressList(list || [])
//         }
//       })
//     }
//   }, [debouncedValue, yandexKey])

//   const handleClose = () => dispatch(setOpenAddress())

//   const mapKey = open ? 'map-open' : 'map-closed'

//   // ✅ Map komponenti — qayta ishlatamiz
//   const MapBlock = ({ id }) => (
//     <div
//       style={{ width: '100%', height: '100%' }}
//       className="ymaps-hide"
//     >
//       <Map
//         key={`${id}-${mapKey}`}
//         placemarkGeometry={placemarkGeometry}
//         setPlacemarkGeometry={setPlacemarkGeometry}
//         setAddress={setAddress}
//         data={data}
//         setData={setData}
//         cls={cls}
//       />
//     </div>
//   )

//   return (
//     <>
//       <style>{`
//         .ymaps-hide [class*="ymaps-2"][class*="-controls__toolbar"],
//         .ymaps-hide [class*="ymaps-2"][class*="-searchbox"],
//         .ymaps-hide [class*="ymaps-2"][class*="-float-button"] {
//           display: none !important;
//         }
//       `}</style>

//       <Dialog
//         open={open}
//         onClose={handleClose}
//         fullWidth
//         maxWidth={false}
//         sx={{
//           // ✅ Modal tepadan boshlansin — nav tagida
//           '& .MuiDialog-container': {
//             alignItems: 'flex-start',
//             justifyContent: 'center',
//             paddingTop: '60px',
//             paddingBottom: '70px',
//           },
//           '& .MuiPaper-root': {
//             borderRadius: '20px',
//             overflow: 'hidden',
//             margin: '0 12px',
//             maxWidth: '760px',
//             width: '100%',
//             maxHeight: 'calc(100vh - 140px)',
//             display: 'flex',
//             flexDirection: 'column',
//             boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
//           },
//         }}
//       >
//         {/* ── HEADER ── */}
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           padding: '12px 18px',
//           borderBottom: '1px solid #f0f0f0',
//           backgroundColor: '#fff',
//           flexShrink: 0,
//         }}>
//           <Typography style={{
//             fontWeight: 700,
//             fontSize: 16,
//             color: '#111',
//             fontFamily: '"Open Sans", sans-serif',
//           }}>
//             {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
//           </Typography>

//           <button
//             type="button"
//             onClick={handleClose}
//             style={{
//               background: '#f0f0f0',
//               border: 'none',
//               borderRadius: '50%',
//               width: 34,
//               height: 34,
//               minWidth: 34,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               cursor: 'pointer',
//               transition: 'background 0.2s',
//               flexShrink: 0,
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.background = '#ddd')}
//             onMouseLeave={(e) => (e.currentTarget.style.background = '#f0f0f0')}
//           >
//             <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
//           </button>
//         </div>

//         {/* ── CONTENT ── */}
//         <div style={{
//           flex: 1,
//           minHeight: 0,
//           overflow: 'hidden',
//           display: 'flex',
//           flexDirection: 'column',
//         }}>
//           <form
//             onSubmit={formik.handleSubmit}
//             style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
//           >
//             {isMobile ? (
//               // ══════════════════════════════════
//               // ✅ MOBIL LAYOUT — ustma-ust, scroll
//               // ══════════════════════════════════
//               <div style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 overflowY: 'auto',
//                 WebkitOverflowScrolling: 'touch',
//                 flex: 1,
//               }}>
//                 {/* Inputlar */}
//                 <div style={{
//                   padding: '16px',
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: 10,
//                   flexShrink: 0,
//                 }}>
//                   {/* Manzil */}
//                   <Box position="relative">
//                     <input
//                       className={cls.personalInput}
//                       name="address"
//                       placeholder={menu[locale].address}
//                       value={address}
//                       onChange={(e) => {
//                         setAddress(e.target.value)
//                         setConfirmAddress(false)
//                       }}
//                       required
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                     />
//                     {!confirmAddress && addressList.length > 0 && (
//                       <MapDropDown
//                         options={addressList}
//                         setAddressList={setAddressList}
//                         setAddress={setAddress}
//                         setData={setData}
//                         setPlacemarkGeometry={setPlacemarkGeometry}
//                         setConfirmAddress={setConfirmAddress}
//                       />
//                     )}
//                   </Box>

//                   {/* 2x2 grid inputlar */}
//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//                     <input
//                       className={cls.personalInput}
//                       name="flatOrOffice"
//                       placeholder={menu[locale].flatOrOffice}
//                       onChange={formik.handleChange}
//                       value={formik.values.flatOrOffice}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                     <input
//                       className={cls.personalInput}
//                       name="intercom"
//                       type="number"
//                       placeholder={menu[locale].intercom}
//                       onChange={formik.handleChange}
//                       value={formik.values.intercom}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                     <input
//                       className={cls.personalInput}
//                       name="entrance"
//                       type="number"
//                       placeholder={menu[locale].entrance}
//                       onChange={formik.handleChange}
//                       value={formik.values.entrance}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                     <input
//                       className={cls.personalInput}
//                       name="floor"
//                       type="number"
//                       placeholder={menu[locale].floor}
//                       onChange={formik.handleChange}
//                       value={formik.values.floor}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                   </div>

//                   {/* Izoh */}
//                   <input
//                     className={cls.personalInput}
//                     name="comment"
//                     placeholder={menu[locale].comment}
//                     onChange={formik.handleChange}
//                     value={formik.values.comment}
//                     style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                   />
//                 </div>

//                 {/* ✅ MOBIL MAP — inputlar tagida, to'liq ko'rinadi */}
//                 <div style={{
//                   width: '100%',
//                   height: 260,
//                   flexShrink: 0,
//                   overflow: 'hidden',
//                 }}>
//                   <MapBlock id="mobile" />
//                 </div>

//                 {/* Saqlash tugmasi */}
//                 <div style={{ padding: '12px 16px', flexShrink: 0 }}>
//                   <button
//                     type="submit"
//                     className={cls.button}
//                     style={{ marginTop: 0 }}
//                   >
//                     {btnText[locale].save}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               // ══════════════════════════════════
//               // ✅ DESKTOP LAYOUT — yonma-yon
//               // ══════════════════════════════════
//               <div style={{
//                 display: 'grid',
//                 gridTemplateColumns: '300px 1fr',
//                 flex: 1,
//                 minHeight: 0,
//                 overflow: 'hidden',
//               }}>
//                 {/* Chap — inputlar */}
//                 <div style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   overflowY: 'auto',
//                   padding: '16px',
//                   background: '#fff',
//                   borderRight: '1px solid #f0f0f0',
//                   boxSizing: 'border-box',
//                   justifyContent: 'space-between',
//                 }}>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
//                     <Box position="relative">
//                       <input
//                         className={cls.personalInput}
//                         name="address"
//                         placeholder={menu[locale].address}
//                         value={address}
//                         onChange={(e) => {
//                           setAddress(e.target.value)
//                           setConfirmAddress(false)
//                         }}
//                         required
//                         style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                       />
//                       {!confirmAddress && addressList.length > 0 && (
//                         <MapDropDown
//                           options={addressList}
//                           setAddressList={setAddressList}
//                           setAddress={setAddress}
//                           setData={setData}
//                           setPlacemarkGeometry={setPlacemarkGeometry}
//                           setConfirmAddress={setConfirmAddress}
//                         />
//                       )}
//                     </Box>

//                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//                       <input
//                         className={cls.personalInput}
//                         name="flatOrOffice"
//                         placeholder={menu[locale].flatOrOffice}
//                         onChange={formik.handleChange}
//                         value={formik.values.flatOrOffice}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                       <input
//                         className={cls.personalInput}
//                         name="intercom"
//                         type="number"
//                         placeholder={menu[locale].intercom}
//                         onChange={formik.handleChange}
//                         value={formik.values.intercom}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                       <input
//                         className={cls.personalInput}
//                         name="entrance"
//                         type="number"
//                         placeholder={menu[locale].entrance}
//                         onChange={formik.handleChange}
//                         value={formik.values.entrance}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                       <input
//                         className={cls.personalInput}
//                         name="floor"
//                         type="number"
//                         placeholder={menu[locale].floor}
//                         onChange={formik.handleChange}
//                         value={formik.values.floor}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                     </div>

//                     <input
//                       className={cls.personalInput}
//                       name="comment"
//                       placeholder={menu[locale].comment}
//                       onChange={formik.handleChange}
//                       value={formik.values.comment}
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     className={cls.button}
//                     style={{ marginTop: 16, flexShrink: 0 }}
//                   >
//                     {btnText[locale].save}
//                   </button>
//                 </div>

//                 {/* O'ng — desktop xarita */}
//                 <div style={{ position: 'relative', overflow: 'hidden' }}>
//                   <div style={{ position: 'absolute', inset: 0 }}>
//                     <MapBlock id="desktop" />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </form>
//         </div>
//       </Dialog>
//     </>
//   )
// }



// import { useEffect, useState } from 'react'
// import { Box, Typography, Dialog } from '@mui/material'
// import cls from './style.module.scss'
// import { getGeoCodeAddressList } from '../../utils/yandex.js'
// import { btnText, menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import MapDropDown from '../MapDropDown/MapDropDown'
// import Map from '../Map/Map.jsx'
// import { useFormik } from 'formik'
// import { setCookie } from 'nookies'
// import { useDispatch, useSelector } from 'react-redux'
// import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// import { requestV2 } from '../../utils/axios.js'
// import { toast } from 'react-toastify'
// import useDebounce from '../../utils/usedebounce.js'

// export default function AddressModal({ open }) {
//   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
//   const [address, setAddress] = useState('')
//   const [addressList, setAddressList] = useState([])
//   const [confirmAddress, setConfirmAddress] = useState(false)
//   const [placemarkGeometry, setPlacemarkGeometry] = useState([])
//   const [isMobile, setIsMobile] = useState(false)

//   const debouncedValue = useDebounce(address, 700)
//   const { locale, replace } = useRouter()
//   const dispatch = useDispatch()
//   const { yandexKey } = useSelector((state) => state.address)

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth <= 600)
//     check()
//     window.addEventListener('resize', check)
//     return () => window.removeEventListener('resize', check)
//   }, [])

//   useEffect(() => {
//     if (!open) {
//       setAddress('')
//       setData({ lat: 41.311081, long: 69.240562 })
//       setPlacemarkGeometry([])
//       setAddressList([])
//       setConfirmAddress(false)
//       formik.resetForm()
//     }
//   }, [open])

//   useEffect(() => {
//     if (open) {
//       let count = 0
//       async function getYandexKeys() {
//         try {
//           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
//           const keyData = await response.json()
//           const keys = keyData?.data
//           async function checkKeys() {
//             if (!keys || count === keys.length) {
//               dispatch(setYandexKey(process.env.MAP_API_KEY))
//               return
//             }
//             const currentKey = keys[count]?.attributes?.key
//             const result = await fetch(
//               `https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`
//             )
//             if (result.ok) {
//               dispatch(setYandexKey(currentKey))
//             } else {
//               count++
//               checkKeys()
//             }
//           }
//           checkKeys()
//         } catch (e) {
//           dispatch(setYandexKey(process.env.MAP_API_KEY))
//         }
//       }
//       getYandexKeys()
//     }
//   }, [open])

//   const formik = useFormik({
//     initialValues: {
//       flatOrOffice: '',
//       intercom: '',
//       entrance: '',
//       floor: '',
//       address: '',
//       comment: '',
//     },
//     onSubmit: async (values) => {
//       const coords = [data.lat, data.long].join(',')
//       try {
//         const nearby = await requestV2({
//           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
//           method: 'POST',
//           data: { geo: coords },
//           headers: { token: process.env.TOKEN_V2 },
//         })
//         if (nearby?.data?.polygon?.[0]?.id) {
//           dispatch(addAddress({
//             address: address,
//             comment: values.comment,
//             entrance: values.entrance,
//             floor: values.floor,
//             geo: coords,
//             house: values.flatOrOffice,
//             code: values.intercom,
//           }))
//           setCookie({}, 'geoLocation', coords, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           dispatch(setOpenAddress())
//           toast.success('Manzil saqlandi')
//           setTimeout(() => replace('/'), 500)
//         } else {
//           toast.error('Bu hududga yetkazib berish mavjud emas')
//         }
//       } catch (err) {
//         toast.error('Xatolik yuz berdi')
//       }
//     },
//   })

//   useEffect(() => {
//     if (debouncedValue && !confirmAddress) {
//       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
//         if (res.status === 200) {
//           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(
//             (item) => ({
//               label: item?.GeoObject?.name,
//               value: item?.GeoObject?.Point?.pos,
//               description: item?.GeoObject?.description,
//               location: item?.GeoObject?.Point?.pos,
//             })
//           )
//           setAddressList(list || [])
//         }
//       })
//     }
//   }, [debouncedValue, yandexKey])

//   const handleClose = () => dispatch(setOpenAddress())
//   const mapKey = open ? 'map-open' : 'map-closed'

//   const MapBlock = ({ id }) => (
//     <div style={{ width: '100%', height: '100%' }} className="ymaps-hide">
//       <Map
//         key={`${id}-${mapKey}`}
//         placemarkGeometry={placemarkGeometry}
//         setPlacemarkGeometry={setPlacemarkGeometry}
//         setAddress={setAddress}
//         data={data}
//         setData={setData}
//         cls={cls}
//       />
//     </div>
//   )

//   return (
//     <>
//       <style>{`
//         .ymaps-hide [class*="ymaps-2"][class*="-controls__toolbar"],
//         .ymaps-hide [class*="ymaps-2"][class*="-searchbox"],
//         .ymaps-hide [class*="ymaps-2"][class*="-float-button"] {
//           display: none !important;
//         }
//       `}</style>

//       <Dialog
//         open={open}
//         onClose={handleClose}
//         fullWidth
//         maxWidth={false}
//         sx={{
//           '& .MuiDialog-container': {
//             alignItems: 'center',
//             justifyContent: 'center',
//           },
//           '& .MuiPaper-root': {
//             borderRadius: '20px',
//             overflow: 'hidden',
//             margin: '16px',
//             maxWidth: '860px',
//             width: '100%',
//             // ✅ Kichikroq va o'rtada
//             height: 'auto',
//             maxHeight: '560px',
//             minHeight: '460px',
//             display: 'flex',
//             flexDirection: 'column',
//             boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
//           },
//         }}
//       >
//         {/* ── HEADER ── */}
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           padding: '12px 18px',
//           borderBottom: '1px solid #f0f0f0',
//           backgroundColor: '#fff',
//           flexShrink: 0,
//         }}>
//           <Typography style={{
//             fontWeight: 700,
//             fontSize: 16,
//             color: '#111',
//             fontFamily: '"Open Sans", sans-serif',
//           }}>
//             {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
//           </Typography>

//           <button
//             type="button"
//             onClick={handleClose}
//             style={{
//               background: '#f0f0f0',
//               border: 'none',
//               borderRadius: '50%',
//               width: 34,
//               height: 34,
//               minWidth: 34,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               cursor: 'pointer',
//               transition: 'background 0.2s',
//               flexShrink: 0,
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.background = '#ddd')}
//             onMouseLeave={(e) => (e.currentTarget.style.background = '#f0f0f0')}
//           >
//             <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
//           </button>
//         </div>

//         {/* ── CONTENT ── */}
//         <div style={{
//           flex: 1,
//           minHeight: 0,
//           overflow: 'hidden',
//           display: 'flex',
//           flexDirection: 'column',
//         }}>
//           <form
//             onSubmit={formik.handleSubmit}
//             style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
//           >
//             {isMobile ? (
//               // ── MOBIL LAYOUT ──
//               <div style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 overflowY: 'auto',
//                 WebkitOverflowScrolling: 'touch',
//                 flex: 1,
//               }}>
//                 <div style={{
//                   padding: '16px',
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: 14,
//                   flexShrink: 0,
//                 }}>
//                   <Box position="relative">
//                     <input
//                       className={cls.personalInput}
//                       name="address"
//                       placeholder={menu[locale].address}
//                       value={address}
//                       onChange={(e) => {
//                         setAddress(e.target.value)
//                         setConfirmAddress(false)
//                       }}
//                       required
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                     />
//                     {!confirmAddress && addressList.length > 0 && (
//                       <MapDropDown
//                         options={addressList}
//                         setAddressList={setAddressList}
//                         setAddress={setAddress}
//                         setData={setData}
//                         setPlacemarkGeometry={setPlacemarkGeometry}
//                         setConfirmAddress={setConfirmAddress}
//                       />
//                     )}
//                   </Box>

//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                     <input className={cls.personalInput} name="flatOrOffice"
//                       placeholder={menu[locale].flatOrOffice} onChange={formik.handleChange}
//                       value={formik.values.flatOrOffice}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     <input className={cls.personalInput} name="intercom" type="number"
//                       placeholder={menu[locale].intercom} onChange={formik.handleChange}
//                       value={formik.values.intercom}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     <input className={cls.personalInput} name="entrance" type="number"
//                       placeholder={menu[locale].entrance} onChange={formik.handleChange}
//                       value={formik.values.entrance}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     <input className={cls.personalInput} name="floor" type="number"
//                       placeholder={menu[locale].floor} onChange={formik.handleChange}
//                       value={formik.values.floor}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                   </div>

//                   <input className={cls.personalInput} name="comment"
//                     placeholder={menu[locale].comment} onChange={formik.handleChange}
//                     value={formik.values.comment}
//                     style={{ width: '100%', boxSizing: 'border-box', margin: 0 }} />
//                 </div>

//                 <div style={{ width: '100%', height: 240, flexShrink: 0, overflow: 'hidden' }}>
//                   <MapBlock id="mobile" />
//                 </div>

//                 <div style={{ padding: '12px 16px', flexShrink: 0 }}>
//                   <button type="submit" className={cls.button} style={{ marginTop: 0 }}>
//                     {btnText[locale].save}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               // ── DESKTOP LAYOUT ──
//               <div style={{
//                 display: 'grid',
//                 gridTemplateColumns: '320px 1fr',
//                 flex: 1,
//                 minHeight: 0,
//                 maxHeight: '508px',
//                 overflow: 'hidden',
//               }}>
//                 {/* Chap — inputlar */}
//                 <div style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   overflowY: 'auto',
//                   padding: '20px 16px',
//                   background: '#fff',
//                   borderRight: '1px solid #f0f0f0',
//                   boxSizing: 'border-box',
//                   justifyContent: 'flex-start',
//                 }}>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
//                     <Box position="relative">
//                       <input
//                         className={cls.personalInput}
//                         name="address"
//                         placeholder={menu[locale].address}
//                         value={address}
//                         onChange={(e) => {
//                           setAddress(e.target.value)
//                           setConfirmAddress(false)
//                         }}
//                         required
//                         style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                       />
//                       {!confirmAddress && addressList.length > 0 && (
//                         <MapDropDown
//                           options={addressList}
//                           setAddressList={setAddressList}
//                           setAddress={setAddress}
//                           setData={setData}
//                           setPlacemarkGeometry={setPlacemarkGeometry}
//                           setConfirmAddress={setConfirmAddress}
//                         />
//                       )}
//                     </Box>

//                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                       <input className={cls.personalInput} name="flatOrOffice"
//                         placeholder={menu[locale].flatOrOffice} onChange={formik.handleChange}
//                         value={formik.values.flatOrOffice}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                       <input className={cls.personalInput} name="intercom" type="number"
//                         placeholder={menu[locale].intercom} onChange={formik.handleChange}
//                         value={formik.values.intercom}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                       <input className={cls.personalInput} name="entrance" type="number"
//                         placeholder={menu[locale].entrance} onChange={formik.handleChange}
//                         value={formik.values.entrance}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                       <input className={cls.personalInput} name="floor" type="number"
//                         placeholder={menu[locale].floor} onChange={formik.handleChange}
//                         value={formik.values.floor}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     </div>

//                     <input className={cls.personalInput} name="comment"
//                       placeholder={menu[locale].comment} onChange={formik.handleChange}
//                       value={formik.values.comment}
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }} />

//                     <button
//                       type="submit"
//                       className={cls.button}
//                       style={{ marginTop: 6, flexShrink: 0 }}
//                     >
//                       {btnText[locale].save}
//                     </button>
//                   </div>
//                 </div>

//                 {/* O'ng — xarita */}
//                 <div style={{ position: 'relative', overflow: 'hidden' }}>
//                   <div style={{ position: 'absolute', inset: 0 }}>
//                     <MapBlock id="desktop" />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </form>
//         </div>
//       </Dialog>
//     </>
//   )
// }






// import { useEffect, useState } from 'react'
// import { Box, Typography, Dialog } from '@mui/material'
// import cls from './style.module.scss'
// import { getGeoCodeAddressList } from '../../utils/yandex.js'
// import { btnText, menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import MapDropDown from '../MapDropDown/MapDropDown'
// import Map from '../Map/Map.jsx'
// import { useFormik } from 'formik'
// import { setCookie } from 'nookies'
// import { useDispatch, useSelector } from 'react-redux'
// import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// import { requestV2 } from '../../utils/axios.js'
// import { toast } from 'react-toastify'
// import useDebounce from '../../utils/usedebounce.js'

// export default function AddressModal({ open }) {
//   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
//   const [address, setAddress] = useState('')
//   const [addressList, setAddressList] = useState([])
//   const [confirmAddress, setConfirmAddress] = useState(false)
//   const [placemarkGeometry, setPlacemarkGeometry] = useState([])
//   const [isMobile, setIsMobile] = useState(false)
//   // ✅ Nav bar balandliklarini dinamik olish uchun
//   const [topNavHeight, setTopNavHeight] = useState(60)
//   const [bottomNavHeight, setBottomNavHeight] = useState(60)

//   const debouncedValue = useDebounce(address, 700)
//   const { locale, replace } = useRouter()
//   const dispatch = useDispatch()
//   const { yandexKey } = useSelector((state) => state.address)

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth <= 600)
//     check()
//     window.addEventListener('resize', check)
//     return () => window.removeEventListener('resize', check)
//   }, [])

//   // ✅ Nav bar balandliklarini o'lchash
//   useEffect(() => {
//     if (typeof window === 'undefined') return
//     const topNav = document.querySelector('header') ||
//       document.querySelector('nav') ||
//       document.querySelector('[class*="header"]') ||
//       document.querySelector('[class*="navbar"]')
//     const bottomNav = document.querySelector('[class*="bottomNav"]') ||
//       document.querySelector('[class*="bottom_nav"]') ||
//       document.querySelector('[class*="tabBar"]') ||
//       document.querySelector('[class*="footer-nav"]')

//     if (topNav) setTopNavHeight(topNav.offsetHeight || 60)
//     if (bottomNav) setBottomNavHeight(bottomNav.offsetHeight || 60)
//   }, [open])

//   useEffect(() => {
//     if (!open) {
//       setAddress('')
//       setData({ lat: 41.311081, long: 69.240562 })
//       setPlacemarkGeometry([])
//       setAddressList([])
//       setConfirmAddress(false)
//       formik.resetForm()
//     }
//   }, [open])

//   useEffect(() => {
//     if (open) {
//       let count = 0
//       async function getYandexKeys() {
//         try {
//           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
//           const keyData = await response.json()
//           const keys = keyData?.data
//           async function checkKeys() {
//             if (!keys || count === keys.length) {
//               dispatch(setYandexKey(process.env.MAP_API_KEY))
//               return
//             }
//             const currentKey = keys[count]?.attributes?.key
//             const result = await fetch(
//               `https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`
//             )
//             if (result.ok) {
//               dispatch(setYandexKey(currentKey))
//             } else {
//               count++
//               checkKeys()
//             }
//           }
//           checkKeys()
//         } catch (e) {
//           dispatch(setYandexKey(process.env.MAP_API_KEY))
//         }
//       }
//       getYandexKeys()
//     }
//   }, [open])

//   const formik = useFormik({
//     initialValues: {
//       flatOrOffice: '',
//       intercom: '',
//       entrance: '',
//       floor: '',
//       address: '',
//       comment: '',
//     },
//     onSubmit: async (values) => {
//       const coords = [data.lat, data.long].join(',')
//       try {
//         const nearby = await requestV2({
//           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
//           method: 'POST',
//           data: { geo: coords },
//           headers: { token: process.env.TOKEN_V2 },
//         })
//         if (nearby?.data?.polygon?.[0]?.id) {
//           dispatch(addAddress({
//             address: address,
//             comment: values.comment,
//             entrance: values.entrance,
//             floor: values.floor,
//             geo: coords,
//             house: values.flatOrOffice,
//             code: values.intercom,
//           }))
//           setCookie({}, 'geoLocation', coords, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           dispatch(setOpenAddress())
//           toast.success('Manzil saqlandi')
//           setTimeout(() => replace('/'), 500)
//         } else {
//           toast.error('Bu hududga yetkazib berish mavjud emas')
//         }
//       } catch (err) {
//         toast.error('Xatolik yuz berdi')
//       }
//     },
//   })

//   useEffect(() => {
//     if (debouncedValue && !confirmAddress) {
//       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
//         if (res.status === 200) {
//           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map(
//             (item) => ({
//               label: item?.GeoObject?.name,
//               value: item?.GeoObject?.Point?.pos,
//               description: item?.GeoObject?.description,
//               location: item?.GeoObject?.Point?.pos,
//             })
//           )
//           setAddressList(list || [])
//         }
//       })
//     }
//   }, [debouncedValue, yandexKey])

//   const handleClose = () => dispatch(setOpenAddress())
//   const mapKey = open ? 'map-open' : 'map-closed'

//   const MapBlock = ({ id }) => (
//     <div style={{ width: '100%', height: '100%' }} className="ymaps-hide">
//       <Map
//         key={`${id}-${mapKey}`}
//         placemarkGeometry={placemarkGeometry}
//         setPlacemarkGeometry={setPlacemarkGeometry}
//         setAddress={setAddress}
//         data={data}
//         setData={setData}
//         cls={cls}
//       />
//     </div>
//   )

//   // ✅ Mobil uchun nav orasidagi bo'sh joy
//   const mobileGap = topNavHeight + bottomNavHeight + 16
//   const mobileMaxHeight = `calc(100vh - ${mobileGap}px)`

//   return (
//     <>
//       <style>{`
//         .ymaps-hide [class*="ymaps-2"][class*="-controls__toolbar"],
//         .ymaps-hide [class*="ymaps-2"][class*="-searchbox"],
//         .ymaps-hide [class*="ymaps-2"][class*="-float-button"] {
//           display: none !important;
//         }
//       `}</style>

//       <Dialog
//         open={open}
//         onClose={handleClose}
//         fullWidth
//         maxWidth={false}
//         sx={{
//           // ✅ Mobilda nav barlar orasida turishi uchun
//           '& .MuiDialog-container': {
//             alignItems: 'center',
//             justifyContent: 'center',
//             // Mobilda tepadan va pastdan nav balandligi qoldiriladi
//             '@media (max-width: 600px)': {
//               alignItems: 'flex-start',
//               paddingTop: `${topNavHeight + 8}px`,
//               paddingBottom: `${bottomNavHeight + 8}px`,
//             },
//           },
//           '& .MuiPaper-root': {
//             borderRadius: '20px',
//             overflow: 'hidden',
//             margin: '16px',
//             maxWidth: '860px',
//             width: '100%',
//             height: 'auto',
//             maxHeight: '560px',
//             minHeight: '460px',
//             display: 'flex',
//             flexDirection: 'column',
//             boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
//             // ✅ Mobilda nav barlar orasiga sig'adi
//             '@media (max-width: 600px)': {
//               margin: '0 12px',
//               maxHeight: mobileMaxHeight,
//               minHeight: 'unset',
//               borderRadius: '16px',
//               width: 'calc(100% - 24px)',
//             },
//           },
//         }}
//       >
//         {/* ── HEADER ── */}
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           padding: '12px 18px',
//           borderBottom: '1px solid #f0f0f0',
//           backgroundColor: '#fff',
//           flexShrink: 0,
//         }}>
//           <Typography style={{
//             fontWeight: 700,
//             fontSize: 16,
//             color: '#111',
//             fontFamily: '"Open Sans", sans-serif',
//           }}>
//             {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
//           </Typography>

//           <button
//             type="button"
//             onClick={handleClose}
//             style={{
//               background: '#f0f0f0',
//               border: 'none',
//               borderRadius: '50%',
//               width: 34,
//               height: 34,
//               minWidth: 34,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               cursor: 'pointer',
//               transition: 'background 0.2s',
//               flexShrink: 0,
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.background = '#ddd')}
//             onMouseLeave={(e) => (e.currentTarget.style.background = '#f0f0f0')}
//           >
//             <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
//           </button>
//         </div>

//         {/* ── CONTENT ── */}
//         <div style={{
//           flex: 1,
//           minHeight: 0,
//           overflow: 'hidden',
//           display: 'flex',
//           flexDirection: 'column',
//         }}>
//           <form
//             onSubmit={formik.handleSubmit}
//             style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
//           >
//             {isMobile ? (
//               // ── MOBIL LAYOUT ──
//               // ✅ overflowY: auto — ichida scroll ishlaydi
//               <div style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 overflowY: 'auto',
//                 overflowX: 'hidden',
//                 WebkitOverflowScrolling: 'touch',
//                 flex: 1,
//                 minHeight: 0,
//               }}>
//                 {/* Inputlar */}
//                 <div style={{
//                   padding: '16px',
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: 14,
//                   flexShrink: 0,
//                 }}>
//                   <Box position="relative">
//                     <input
//                       className={cls.personalInput}
//                       name="address"
//                       placeholder={menu[locale].address}
//                       value={address}
//                       onChange={(e) => {
//                         setAddress(e.target.value)
//                         setConfirmAddress(false)
//                       }}
//                       required
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                     />
//                     {!confirmAddress && addressList.length > 0 && (
//                       <MapDropDown
//                         options={addressList}
//                         setAddressList={setAddressList}
//                         setAddress={setAddress}
//                         setData={setData}
//                         setPlacemarkGeometry={setPlacemarkGeometry}
//                         setConfirmAddress={setConfirmAddress}
//                       />
//                     )}
//                   </Box>

//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                     <input className={cls.personalInput} name="flatOrOffice"
//                       placeholder={menu[locale].flatOrOffice} onChange={formik.handleChange}
//                       value={formik.values.flatOrOffice}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     <input className={cls.personalInput} name="intercom" type="number"
//                       placeholder={menu[locale].intercom} onChange={formik.handleChange}
//                       value={formik.values.intercom}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     <input className={cls.personalInput} name="entrance" type="number"
//                       placeholder={menu[locale].entrance} onChange={formik.handleChange}
//                       value={formik.values.entrance}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     <input className={cls.personalInput} name="floor" type="number"
//                       placeholder={menu[locale].floor} onChange={formik.handleChange}
//                       value={formik.values.floor}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                   </div>

//                   <input className={cls.personalInput} name="comment"
//                     placeholder={menu[locale].comment} onChange={formik.handleChange}
//                     value={formik.values.comment}
//                     style={{ width: '100%', boxSizing: 'border-box', margin: 0 }} />
//                 </div>

//                 {/* ✅ Xarita — scroll ichida ko'rinadi */}
//                 <div style={{
//                   width: '100%',
//                   height: 220,
//                   flexShrink: 0,
//                   overflow: 'hidden',
//                 }}>
//                   <MapBlock id="mobile" />
//                 </div>

//                 {/* Saqlash tugmasi */}
//                 <div style={{
//                   padding: '12px 16px',
//                   flexShrink: 0,
//                   backgroundColor: '#fff',
//                 }}>
//                   <button type="submit" className={cls.button} style={{ marginTop: 0 }}>
//                     {btnText[locale].save}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               // ── DESKTOP LAYOUT ──
//               <div style={{
//                 display: 'grid',
//                 gridTemplateColumns: '320px 1fr',
//                 flex: 1,
//                 minHeight: 0,
//                 maxHeight: '508px',
//                 overflow: 'hidden',
//               }}>
//                 {/* Chap — inputlar */}
//                 <div style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   overflowY: 'auto',
//                   padding: '20px 16px',
//                   background: '#fff',
//                   borderRight: '1px solid #f0f0f0',
//                   boxSizing: 'border-box',
//                   justifyContent: 'flex-start',
//                 }}>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
//                     <Box position="relative">
//                       <input
//                         className={cls.personalInput}
//                         name="address"
//                         placeholder={menu[locale].address}
//                         value={address}
//                         onChange={(e) => {
//                           setAddress(e.target.value)
//                           setConfirmAddress(false)
//                         }}
//                         required
//                         style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                       />
//                       {!confirmAddress && addressList.length > 0 && (
//                         <MapDropDown
//                           options={addressList}
//                           setAddressList={setAddressList}
//                           setAddress={setAddress}
//                           setData={setData}
//                           setPlacemarkGeometry={setPlacemarkGeometry}
//                           setConfirmAddress={setConfirmAddress}
//                         />
//                       )}
//                     </Box>

//                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                       <input className={cls.personalInput} name="flatOrOffice"
//                         placeholder={menu[locale].flatOrOffice} onChange={formik.handleChange}
//                         value={formik.values.flatOrOffice}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                       <input className={cls.personalInput} name="intercom" type="number"
//                         placeholder={menu[locale].intercom} onChange={formik.handleChange}
//                         value={formik.values.intercom}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                       <input className={cls.personalInput} name="entrance" type="number"
//                         placeholder={menu[locale].entrance} onChange={formik.handleChange}
//                         value={formik.values.entrance}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                       <input className={cls.personalInput} name="floor" type="number"
//                         placeholder={menu[locale].floor} onChange={formik.handleChange}
//                         value={formik.values.floor}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }} />
//                     </div>

//                     <input className={cls.personalInput} name="comment"
//                       placeholder={menu[locale].comment} onChange={formik.handleChange}
//                       value={formik.values.comment}
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }} />

//                     <button
//                       type="submit"
//                       className={cls.button}
//                       style={{ marginTop: 6, flexShrink: 0 }}
//                     >
//                       {btnText[locale].save}
//                     </button>
//                   </div>
//                 </div>

//                 {/* O'ng — xarita */}
//                 <div style={{ position: 'relative', overflow: 'hidden' }}>
//                   <div style={{ position: 'absolute', inset: 0 }}>
//                     <MapBlock id="desktop" />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </form>
//         </div>
//       </Dialog>
//     </>
//   )
// }



// import { useEffect, useState } from 'react'
// import { Box, Typography, Dialog } from '@mui/material'
// import cls from './style.module.scss'
// import { getGeoCodeAddressList } from '../../utils/yandex.js'
// import { btnText, menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import MapDropDown from '../MapDropDown/MapDropDown'
// import Map from '../Map/Map.jsx'
// import { useFormik } from 'formik'
// import { setCookie } from 'nookies'
// import { useDispatch, useSelector } from 'react-redux'
// import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// import { requestV2 } from '../../utils/axios.js'
// import { toast } from 'react-toastify'
// import useDebounce from '../../utils/usedebounce.js'

// export default function AddressModal({ open }) {
//   const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
//   const [address, setAddress] = useState('')
//   const [addressList, setAddressList] = useState([])
//   const [confirmAddress, setConfirmAddress] = useState(false)
//   const [placemarkGeometry, setPlacemarkGeometry] = useState([])
//   const [isMobile, setIsMobile] = useState(false)
//   const [addressError, setAddressError] = useState('')
//   const [topNavHeight, setTopNavHeight] = useState(60)
//   const [bottomNavHeight, setBottomNavHeight] = useState(60)

//   const debouncedValue = useDebounce(address, 700)
//   const { locale, replace } = useRouter()
//   const dispatch = useDispatch()
//   const { yandexKey } = useSelector((state) => state.address)

//   useEffect(() => {
//     const check = () => setIsMobile(window.innerWidth <= 600)
//     check()
//     window.addEventListener('resize', check)
//     return () => window.removeEventListener('resize', check)
//   }, [])

//   useEffect(() => {
//     if (typeof window === 'undefined') return
//     const topNav =
//       document.querySelector('header') ||
//       document.querySelector('nav') ||
//       document.querySelector('[class*="header"]') ||
//       document.querySelector('[class*="navbar"]')
//     const bottomNav =
//       document.querySelector('[class*="bottomNav"]') ||
//       document.querySelector('[class*="bottom_nav"]') ||
//       document.querySelector('[class*="tabBar"]') ||
//       document.querySelector('[class*="footer-nav"]')

//     if (topNav) setTopNavHeight(topNav.offsetHeight || 60)
//     if (bottomNav) setBottomNavHeight(bottomNav.offsetHeight || 60)
//   }, [open])

//   useEffect(() => {
//     if (!open) {
//       setAddress('')
//       setData({ lat: 41.311081, long: 69.240562 })
//       setPlacemarkGeometry([])
//       setAddressList([])
//       setConfirmAddress(false)
//       setAddressError('')
//       formik.resetForm()
//     }
//   }, [open])

//   useEffect(() => {
//     if (open) {
//       let count = 0
//       async function getYandexKeys() {
//         try {
//           const response = await fetch('https://admin.evos.uz/api/yandex-keys')
//           const keyData = await response.json()
//           const keys = keyData?.data
//           async function checkKeys() {
//             if (!keys || count === keys.length) {
//               dispatch(setYandexKey(process.env.MAP_API_KEY))
//               return
//             }
//             const currentKey = keys[count]?.attributes?.key
//             const result = await fetch(
//               `https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`
//             )
//             if (result.ok) {
//               dispatch(setYandexKey(currentKey))
//             } else {
//               count++
//               checkKeys()
//             }
//           }
//           checkKeys()
//         } catch (e) {
//           dispatch(setYandexKey(process.env.MAP_API_KEY))
//         }
//       }
//       getYandexKeys()
//     }
//   }, [open])

//   const formik = useFormik({
//     initialValues: {
//       flatOrOffice: '',
//       intercom: '',
//       entrance: '',
//       floor: '',
//       address: '',
//       comment: '',
//     },
//     onSubmit: async (values) => {
//       // ✅ Manzil tasdiqlanganligini tekshirish
//       if (!confirmAddress || !address.trim()) {
//         setAddressError(
//           locale === 'uz'
//             ? "Iltimos, manzilni ro'yxatdan tanlang yoki xaritada belgilang"
//             : locale === 'ru'
//             ? 'Пожалуйста, выберите адрес из списка или укажите на карте'
//             : 'Please select an address from the list or mark it on the map'
//         )
//         return
//       }

//       const coords = [data.lat, data.long].join(',')
//       try {
//         const nearby = await requestV2({
//           url: process.env.BASE_URL_V2 + '/service/branch-nearby',
//           method: 'POST',
//           data: { geo: coords },
//           headers: { token: process.env.TOKEN_V2 },
//         })
//         if (nearby?.data?.polygon?.[0]?.id) {
//           dispatch(
//             addAddress({
//               address: address,
//               comment: values.comment,
//               entrance: values.entrance,
//               floor: values.floor,
//               geo: coords,
//               house: values.flatOrOffice,
//               code: values.intercom,
//             })
//           )
//           setCookie({}, 'geoLocation', coords, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           dispatch(setOpenAddress())
//           toast.success('Manzil saqlandi')
//           setTimeout(() => replace('/'), 500)
//         } else {
//           toast.error('Bu hududga yetkazib berish mavjud emas')
//         }
//       } catch (err) {
//         toast.error('Xatolik yuz berdi')
//       }
//     },
//   })

//   useEffect(() => {
//     if (debouncedValue && !confirmAddress) {
//       getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
//         if (res.status === 200) {
//           const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map((item) => ({
//             label: item?.GeoObject?.name,
//             value: item?.GeoObject?.Point?.pos,
//             description: item?.GeoObject?.description,
//             location: item?.GeoObject?.Point?.pos,
//           }))
//           setAddressList(list || [])
//         }
//       })
//     }
//   }, [debouncedValue, yandexKey])

//   const handleClose = () => dispatch(setOpenAddress())
//   const mapKey = open ? 'map-open' : 'map-closed'

//   // ✅ Faqat qiymat o'zgarganda reset — inputga bosish reset qilmaydi
//   const handleAddressChange = (e) => {
//     const newValue = e.target.value
//     if (newValue !== address) {
//       setConfirmAddress(false)
//       setAddressError('')
//     }
//     setAddress(newValue)
//   }

//   // ✅ Dropdown dan tanlaganda
//   const handleSelectFromDropdown = (val) => {
//     setAddress(val)
//     setConfirmAddress(true)
//     setAddressError('')
//     setAddressList([])
//   }

//   // ✅ Xaritadan pin qo'yilganda
//   const handleSetAddressFromMap = (val) => {
//     setAddress(val)
//     setConfirmAddress(true)
//     setAddressError('')
//   }

//   const MapBlock = ({ id }) => (
//     <div style={{ width: '100%', height: '100%' }} className="ymaps-hide">
//       <Map
//         key={`${id}-${mapKey}`}
//         placemarkGeometry={placemarkGeometry}
//         setPlacemarkGeometry={setPlacemarkGeometry}
//         setAddress={handleSetAddressFromMap}
//         data={data}
//         setData={setData}
//         cls={cls}
//       />
//     </div>
//   )

//   const mobileGap = topNavHeight + bottomNavHeight + 16
//   const mobileMaxHeight = `calc(100vh - ${mobileGap}px)`

//   const AddressInput = () => (
//     <Box position="relative">
//       <input
//         className={cls.personalInput}
//         name="address"
//         placeholder={menu[locale].address}
//         value={address}
//         onChange={handleAddressChange}
//         required
//         style={{
//           width: '100%',
//           boxSizing: 'border-box',
//           margin: 0,
//           borderColor: addressError ? '#e53935' : undefined,
//         }}
//       />
//       {/* ✅ Xato xabari */}
//       {addressError && (
//         <Typography
//           style={{
//             color: '#e53935',
//             fontSize: 12,
//             marginTop: 4,
//             lineHeight: 1.4,
//           }}
//         >
//           {addressError}
//         </Typography>
//       )}
//       {!confirmAddress && addressList.length > 0 && (
//         <MapDropDown
//           options={addressList}
//           setAddressList={setAddressList}
//           setAddress={handleSelectFromDropdown}
//           setData={setData}
//           setPlacemarkGeometry={setPlacemarkGeometry}
//           setConfirmAddress={setConfirmAddress}
//         />
//       )}
//     </Box>
//   )

//   return (
//     <>
//       <style>{`
//         .ymaps-hide [class*="ymaps-2"][class*="-controls__toolbar"],
//         .ymaps-hide [class*="ymaps-2"][class*="-searchbox"],
//         .ymaps-hide [class*="ymaps-2"][class*="-float-button"] {
//           display: none !important;
//         }
//       `}</style>

//       <Dialog
//         open={open}
//         onClose={handleClose}
//         fullWidth
//         maxWidth={false}
//         sx={{
//           '& .MuiDialog-container': {
//             alignItems: 'center',
//             justifyContent: 'center',
//             '@media (max-width: 600px)': {
//               alignItems: 'flex-start',
//               paddingTop: `${topNavHeight + 8}px`,
//               paddingBottom: `${bottomNavHeight + 8}px`,
//             },
//           },
//           '& .MuiPaper-root': {
//             borderRadius: '20px',
//             overflow: 'hidden',
//             margin: '16px',
//             maxWidth: '860px',
//             width: '100%',
//             height: 'auto',
//             maxHeight: '560px',
//             minHeight: '460px',
//             display: 'flex',
//             flexDirection: 'column',
//             boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
//             '@media (max-width: 600px)': {
//               margin: '0 12px',
//               maxHeight: mobileMaxHeight,
//               minHeight: 'unset',
//               borderRadius: '16px',
//               width: 'calc(100% - 24px)',
//             },
//           },
//         }}
//       >
//         {/* ── HEADER ── */}
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             padding: '12px 18px',
//             borderBottom: '1px solid #f0f0f0',
//             backgroundColor: '#fff',
//             flexShrink: 0,
//           }}
//         >
//           <Typography
//             style={{
//               fontWeight: 700,
//               fontSize: 16,
//               color: '#111',
//               fontFamily: '"Open Sans", sans-serif',
//             }}
//           >
//             {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
//           </Typography>

//           <button
//             type="button"
//             onClick={handleClose}
//             style={{
//               background: '#f0f0f0',
//               border: 'none',
//               borderRadius: '50%',
//               width: 34,
//               height: 34,
//               minWidth: 34,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               cursor: 'pointer',
//               transition: 'background 0.2s',
//               flexShrink: 0,
//             }}
//             onMouseEnter={(e) => (e.currentTarget.style.background = '#ddd')}
//             onMouseLeave={(e) => (e.currentTarget.style.background = '#f0f0f0')}
//           >
//             <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
//           </button>
//         </div>

//         {/* ── CONTENT ── */}
//         <div
//           style={{
//             flex: 1,
//             minHeight: 0,
//             overflow: 'hidden',
//             display: 'flex',
//             flexDirection: 'column',
//           }}
//         >
//           <form
//             onSubmit={formik.handleSubmit}
//             style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
//           >
//             {isMobile ? (
//               // ── MOBIL LAYOUT ──
//               <div
//                 style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   overflowY: 'auto',
//                   overflowX: 'hidden',
//                   WebkitOverflowScrolling: 'touch',
//                   flex: 1,
//                   minHeight: 0,
//                 }}
//               >
//                 <div
//                   style={{
//                     padding: '16px',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     gap: 14,
//                     flexShrink: 0,
//                   }}
//                 >
//                   <AddressInput />

//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                     <input
//                       className={cls.personalInput}
//                       name="flatOrOffice"
//                       placeholder={menu[locale].flatOrOffice}
//                       onChange={formik.handleChange}
//                       value={formik.values.flatOrOffice}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                     <input
//                       className={cls.personalInput}
//                       name="intercom"
//                       type="number"
//                       placeholder={menu[locale].intercom}
//                       onChange={formik.handleChange}
//                       value={formik.values.intercom}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                     <input
//                       className={cls.personalInput}
//                       name="entrance"
//                       type="number"
//                       placeholder={menu[locale].entrance}
//                       onChange={formik.handleChange}
//                       value={formik.values.entrance}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                     <input
//                       className={cls.personalInput}
//                       name="floor"
//                       type="number"
//                       placeholder={menu[locale].floor}
//                       onChange={formik.handleChange}
//                       value={formik.values.floor}
//                       style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                     />
//                   </div>

//                   <input
//                     className={cls.personalInput}
//                     name="comment"
//                     placeholder={menu[locale].comment}
//                     onChange={formik.handleChange}
//                     value={formik.values.comment}
//                     style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                   />
//                 </div>

//                 <div
//                   style={{
//                     width: '100%',
//                     height: 220,
//                     flexShrink: 0,
//                     overflow: 'hidden',
//                   }}
//                 >
//                   <MapBlock id="mobile" />
//                 </div>

//                 <div
//                   style={{
//                     padding: '12px 16px',
//                     flexShrink: 0,
//                     backgroundColor: '#fff',
//                   }}
//                 >
//                   <button type="submit" className={cls.button} style={{ marginTop: 0 }}>
//                     {btnText[locale].save}
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               // ── DESKTOP LAYOUT ──
//               <div
//                 style={{
//                   display: 'grid',
//                   gridTemplateColumns: '320px 1fr',
//                   flex: 1,
//                   minHeight: 0,
//                   maxHeight: '508px',
//                   overflow: 'hidden',
//                 }}
//               >
//                 {/* Chap — inputlar */}
//                 <div
//                   style={{
//                     display: 'flex',
//                     flexDirection: 'column',
//                     overflowY: 'auto',
//                     padding: '20px 16px',
//                     background: '#fff',
//                     borderRight: '1px solid #f0f0f0',
//                     boxSizing: 'border-box',
//                     justifyContent: 'flex-start',
//                   }}
//                 >
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
//                     <AddressInput />

//                     <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
//                       <input
//                         className={cls.personalInput}
//                         name="flatOrOffice"
//                         placeholder={menu[locale].flatOrOffice}
//                         onChange={formik.handleChange}
//                         value={formik.values.flatOrOffice}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                       <input
//                         className={cls.personalInput}
//                         name="intercom"
//                         type="number"
//                         placeholder={menu[locale].intercom}
//                         onChange={formik.handleChange}
//                         value={formik.values.intercom}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                       <input
//                         className={cls.personalInput}
//                         name="entrance"
//                         type="number"
//                         placeholder={menu[locale].entrance}
//                         onChange={formik.handleChange}
//                         value={formik.values.entrance}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                       <input
//                         className={cls.personalInput}
//                         name="floor"
//                         type="number"
//                         placeholder={menu[locale].floor}
//                         onChange={formik.handleChange}
//                         value={formik.values.floor}
//                         style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
//                       />
//                     </div>

//                     <input
//                       className={cls.personalInput}
//                       name="comment"
//                       placeholder={menu[locale].comment}
//                       onChange={formik.handleChange}
//                       value={formik.values.comment}
//                       style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
//                     />

//                     <button
//                       type="submit"
//                       className={cls.button}
//                       style={{ marginTop: 6, flexShrink: 0 }}
//                     >
//                       {btnText[locale].save}
//                     </button>
//                   </div>
//                 </div>

//                 {/* O'ng — xarita */}
//                 <div style={{ position: 'relative', overflow: 'hidden' }}>
//                   <div style={{ position: 'absolute', inset: 0 }}>
//                     <MapBlock id="desktop" />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </form>
//         </div>
//       </Dialog>
//     </>
//   )
// }









// test ui qismi o'zgartirildi - 2,2
import { useEffect, useState, useCallback } from 'react'
import { Box, Typography, Dialog } from '@mui/material'
import cls from './style.module.scss'
import { getGeoCodeAddressList } from '../../utils/yandex.js'
import { btnText, menu } from '../../mock/menu'
import { useRouter } from 'next/router'
import MapDropDown from '../MapDropDown/MapDropDown'
import Map from '../Map/Map.jsx'
import { useFormik } from 'formik'
import { setCookie } from 'nookies'
import { useDispatch, useSelector } from 'react-redux'
import { addAddress, setOpenAddress, setYandexKey } from '../../store/actions/addressActions/addressActions'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import { requestV2 } from '../../utils/axios.js'
import { toast } from 'react-toastify'
import useDebounce from '../../utils/usedebounce.js'

export default function AddressModal({ open }) {
  const [data, setData] = useState({ lat: 41.311081, long: 69.240562 })
  const [address, setAddress] = useState('')
  const [addressList, setAddressList] = useState([])
  const [confirmAddress, setConfirmAddress] = useState(false)
  const [placemarkGeometry, setPlacemarkGeometry] = useState([])
  const [isMobile, setIsMobile] = useState(false)
  const [addressError, setAddressError] = useState('')
  const [topNavHeight, setTopNavHeight] = useState(60)
  const [bottomNavHeight, setBottomNavHeight] = useState(60)

  const debouncedValue = useDebounce(address, 700)
  const { locale, replace } = useRouter()
  const dispatch = useDispatch()
  const { yandexKey } = useSelector((state) => state.address)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 600)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const topNav =
      document.querySelector('header') ||
      document.querySelector('nav') ||
      document.querySelector('[class*="header"]') ||
      document.querySelector('[class*="navbar"]')
    const bottomNav =
      document.querySelector('[class*="bottomNav"]') ||
      document.querySelector('[class*="bottom_nav"]') ||
      document.querySelector('[class*="tabBar"]') ||
      document.querySelector('[class*="footer-nav"]')

    if (topNav) setTopNavHeight(topNav.offsetHeight || 60)
    if (bottomNav) setBottomNavHeight(bottomNav.offsetHeight || 60)
  }, [open])

  useEffect(() => {
    if (!open) {
      setAddress('')
      setData({ lat: 41.311081, long: 69.240562 })
      setPlacemarkGeometry([])
      setAddressList([])
      setConfirmAddress(false)
      setAddressError('')
      formik.resetForm()
    }
  }, [open])

  useEffect(() => {
    if (open) {
      let count = 0
      async function getYandexKeys() {
        try {
          const response = await fetch('https://admin.evos.uz/api/yandex-keys')
          const keyData = await response.json()
          const keys = keyData?.data
          async function checkKeys() {
            if (!keys || count === keys.length) {
              dispatch(setYandexKey(process.env.MAP_API_KEY))
              return
            }
            const currentKey = keys[count]?.attributes?.key
            const result = await fetch(
              `https://geocode-maps.yandex.ru/1.x/?format=json&geocode=Tashkent&apikey=${currentKey}`
            )
            if (result.ok) {
              dispatch(setYandexKey(currentKey))
            } else {
              count++
              checkKeys()
            }
          }
          checkKeys()
        } catch (e) {
          dispatch(setYandexKey(process.env.MAP_API_KEY))
        }
      }
      getYandexKeys()
    }
  }, [open])

  const formik = useFormik({
    initialValues: {
      flatOrOffice: '',
      intercom: '',
      entrance: '',
      floor: '',
      address: '',
      comment: '',
    },
    onSubmit: async (values) => {
      if (!confirmAddress || !address.trim()) {
        setAddressError(
          locale === 'uz'
            ? "Iltimos, manzilni ro'yxatdan tanlang yoki xaritada belgilang"
            : locale === 'ru'
            ? 'Пожалуйста, выберите адрес из списка или укажите на карте'
            : 'Please select an address from the list or mark it on the map'
        )
        return
      }

      const coords = [data.lat, data.long].join(',')
      try {
        const nearby = await requestV2({
          url: process.env.BASE_URL_V2 + '/service/branch-nearby',
          method: 'POST',
          data: { geo: coords },
          headers: { token: process.env.TOKEN_V2 },
        })
        if (nearby?.data?.polygon?.[0]?.id) {
          dispatch(
            addAddress({
              address: address,
              comment: values.comment,
              entrance: values.entrance,
              floor: values.floor,
              geo: coords,
              house: values.flatOrOffice,
              code: values.intercom,
            })
          )
          setCookie({}, 'geoLocation', coords, {
            path: '/',
            maxAge: 30 * 24 * 60 * 60,
          })
          dispatch(setOpenAddress())
          toast.success('Manzil saqlandi')
          setTimeout(() => replace('/'), 500)
        } else {
          toast.error('Bu hududga yetkazib berish mavjud emas')
        }
      } catch (err) {
        toast.error('Xatolik yuz berdi')
      }
    },
  })

  useEffect(() => {
    if (debouncedValue && !confirmAddress) {
      getGeoCodeAddressList(debouncedValue, yandexKey).then((res) => {
        if (res.status === 200) {
          const list = res?.data?.response?.GeoObjectCollection?.featureMember?.map((item) => ({
            label: item?.GeoObject?.name,
            value: item?.GeoObject?.Point?.pos,
            description: item?.GeoObject?.description,
            location: item?.GeoObject?.Point?.pos,
          }))
          setAddressList(list || [])
        }
      })
    }
  }, [debouncedValue, yandexKey])

  const handleClose = () => dispatch(setOpenAddress())
  const mapKey = open ? 'map-open' : 'map-closed'

  // ✅ Faqat qiymat haqiqatan o'zgarganda reset
  const handleAddressChange = useCallback((e) => {
    const newValue = e.target.value
    setAddress(newValue)
    setConfirmAddress(false)
    setAddressError('')
  }, [])

  const handleSelectFromDropdown = useCallback((val) => {
    setAddress(val)
    setConfirmAddress(true)
    setAddressError('')
    setAddressList([])
  }, [])

  const handleSetAddressFromMap = useCallback((val) => {
    setAddress(val)
    setConfirmAddress(true)
    setAddressError('')
  }, [])

  const MapBlock = ({ id }) => (
    <div style={{ width: '100%', height: '100%' }} className="ymaps-hide">
      <Map
        key={`${id}-${mapKey}`}
        placemarkGeometry={placemarkGeometry}
        setPlacemarkGeometry={setPlacemarkGeometry}
        setAddress={handleSetAddressFromMap}
        data={data}
        setData={setData}
        cls={cls}
      />
    </div>
  )

  const mobileGap = topNavHeight + bottomNavHeight + 16
  const mobileMaxHeight = `calc(100vh - ${mobileGap}px)`

  // ✅ Bu yerda JSX — alohida component EMAS
  const addressInputJSX = (
    <Box position="relative">
      <input
        className={cls.personalInput}
        name="address"
        placeholder={menu[locale].address}
        value={address}
        onChange={handleAddressChange}
        autoComplete="off"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          margin: 0,
          borderColor: addressError ? '#e53935' : undefined,
        }}
      />
      {addressError && (
        <Typography
          style={{
            color: '#e53935',
            fontSize: 12,
            marginTop: 4,
            lineHeight: 1.4,
          }}
        >
          {addressError}
        </Typography>
      )}
      {!confirmAddress && addressList.length > 0 && (
        <MapDropDown
          options={addressList}
          setAddressList={setAddressList}
          setAddress={handleSelectFromDropdown}
          setData={setData}
          setPlacemarkGeometry={setPlacemarkGeometry}
          setConfirmAddress={setConfirmAddress}
        />
      )}
    </Box>
  )

  return (
    <>
      <style>{`
        .ymaps-hide [class*="ymaps-2"][class*="-controls__toolbar"],
        .ymaps-hide [class*="ymaps-2"][class*="-searchbox"],
        .ymaps-hide [class*="ymaps-2"][class*="-float-button"] {
          display: none !important;
        }
      `}</style>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth={false}
        sx={{
          '& .MuiDialog-container': {
            alignItems: 'center',
            justifyContent: 'center',
            '@media (max-width: 600px)': {
              alignItems: 'flex-start',
              paddingTop: `${topNavHeight + 8}px`,
              paddingBottom: `${bottomNavHeight + 8}px`,
            },
          },
          '& .MuiPaper-root': {
            borderRadius: '20px',
            overflow: 'hidden',
            margin: '16px',
            maxWidth: '860px',
            width: '100%',
            height: 'auto',
            maxHeight: '560px',
            minHeight: '460px',
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
            '@media (max-width: 600px)': {
              margin: '0 12px',
              maxHeight: mobileMaxHeight,
              minHeight: 'unset',
              borderRadius: '16px',
              width: 'calc(100% - 24px)',
            },
          },
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 18px',
            borderBottom: '1px solid #f0f0f0',
            backgroundColor: '#fff',
            flexShrink: 0,
          }}
        >
          <Typography
            style={{
              fontWeight: 700,
              fontSize: 16,
              color: '#111',
              fontFamily: '"Open Sans", sans-serif',
            }}
          >
            {menu[locale]?.deliveryAddress || 'Yetkazib berish manzili'}
          </Typography>

          <button
            type="button"
            onClick={handleClose}
            style={{
              background: '#f0f0f0',
              border: 'none',
              borderRadius: '50%',
              width: 34,
              height: 34,
              minWidth: 34,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#ddd')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#f0f0f0')}
          >
            <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
          </button>
        </div>

        {/* CONTENT */}
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <form
            onSubmit={formik.handleSubmit}
            style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}
          >
            {isMobile ? (
              // MOBIL LAYOUT
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  WebkitOverflowScrolling: 'touch',
                  flex: 1,
                  minHeight: 0,
                }}
              >
                <div
                  style={{
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    flexShrink: 0,
                  }}
                >
                  {/* ✅ JSX variable — component emas */}
                  {addressInputJSX}

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <input
                      className={cls.personalInput}
                      name="flatOrOffice"
                      placeholder={menu[locale].flatOrOffice}
                      onChange={formik.handleChange}
                      value={formik.values.flatOrOffice}
                      style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                    />
                    <input
                      className={cls.personalInput}
                      name="intercom"
                      type="number"
                      placeholder={menu[locale].intercom}
                      onChange={formik.handleChange}
                      value={formik.values.intercom}
                      style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                    />
                    <input
                      className={cls.personalInput}
                      name="entrance"
                      type="number"
                      placeholder={menu[locale].entrance}
                      onChange={formik.handleChange}
                      value={formik.values.entrance}
                      style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                    />
                    <input
                      className={cls.personalInput}
                      name="floor"
                      type="number"
                      placeholder={menu[locale].floor}
                      onChange={formik.handleChange}
                      value={formik.values.floor}
                      style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                    />
                  </div>

                  <input
                    className={cls.personalInput}
                    name="comment"
                    placeholder={menu[locale].comment}
                    onChange={formik.handleChange}
                    value={formik.values.comment}
                    style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
                  />
                </div>

                <div style={{ width: '100%', height: 220, flexShrink: 0, overflow: 'hidden' }}>
                  <MapBlock id="mobile" />
                </div>

                <div style={{ padding: '12px 16px', flexShrink: 0, backgroundColor: '#fff' }}>
                  <button type="submit" className={cls.button} style={{ marginTop: 0 }}>
                    {btnText[locale].save}
                  </button>
                </div>
              </div>
            ) : (
              // DESKTOP LAYOUT
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '320px 1fr',
                  flex: 1,
                  minHeight: 0,
                  maxHeight: '508px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    overflowY: 'auto',
                    padding: '20px 16px',
                    background: '#fff',
                    borderRight: '1px solid #f0f0f0',
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {/* ✅ JSX variable — component emas */}
                    {addressInputJSX}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                      <input
                        className={cls.personalInput}
                        name="flatOrOffice"
                        placeholder={menu[locale].flatOrOffice}
                        onChange={formik.handleChange}
                        value={formik.values.flatOrOffice}
                        style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                      />
                      <input
                        className={cls.personalInput}
                        name="intercom"
                        type="number"
                        placeholder={menu[locale].intercom}
                        onChange={formik.handleChange}
                        value={formik.values.intercom}
                        style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                      />
                      <input
                        className={cls.personalInput}
                        name="entrance"
                        type="number"
                        placeholder={menu[locale].entrance}
                        onChange={formik.handleChange}
                        value={formik.values.entrance}
                        style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                      />
                      <input
                        className={cls.personalInput}
                        name="floor"
                        type="number"
                        placeholder={menu[locale].floor}
                        onChange={formik.handleChange}
                        value={formik.values.floor}
                        style={{ margin: 0, boxSizing: 'border-box', width: '100%' }}
                      />
                    </div>

                    <input
                      className={cls.personalInput}
                      name="comment"
                      placeholder={menu[locale].comment}
                      onChange={formik.handleChange}
                      value={formik.values.comment}
                      style={{ width: '100%', boxSizing: 'border-box', margin: 0 }}
                    />

                    <button
                      type="submit"
                      className={cls.button}
                      style={{ marginTop: 6, flexShrink: 0 }}
                    >
                      {btnText[locale].save}
                    </button>
                  </div>
                </div>

                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', inset: 0 }}>
                    <MapBlock id="desktop" />
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </Dialog>
    </>
  )
}