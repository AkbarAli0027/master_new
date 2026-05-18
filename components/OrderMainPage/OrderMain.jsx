// import React, { useEffect } from 'react'
// import { Box, Typography } from '@mui/material'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Input from '../Input/Input'
// // import SuccessStatus from '../SuccessStatus/SuccessStatus'
// // import CanceledStatus from '../CanceledStatus/CanceledStatus'
// import { useRouter } from 'next/router'
// import ArrowIconEffect from '../ArrowIcon/ArrowIcon'
// import cls from './OrderMain.module.scss'
// import AcceptedStatus from '../Statuses/AcceptedStatus'
// import CanceledStatus from '../Statuses/CanceledStatus'
// import OnTheWayStatus from '../Statuses/OnTheWayStatus'
// import ReadyStatus from '../Statuses/ReadyStatus'
// import SuccessStatus from '../Statuses/SuccessStatus'
// // import { RedCloseIcon } from '../Icons'
// import { KnifeForkIcon, RedCloseIcon } from '../Icons'
// import {
//   Accepted,
//   Rejected,
//   OnTheWay,
//   Ready,
//   Delivered,
// } from '../Statuses/StatusIcons'
// import Link from 'next/link'
// import moment from 'moment'
// import 'moment/locale/ru'
// import { menu, btnText } from '../../mock/menu'
// import { useDispatch, useSelector } from 'react-redux'
// import { setOrderNumber } from '../../store/actions/orderActions/orderActions'
// import { destroyCookie, setCookie } from 'nookies'

// function OrderMain({ list }) {

//   console.log(`list`, list)

//   const router = useRouter()
//   const { locale } = router
//   useEffect(() => {
//     destroyCookie(null, 'client_order_id')
//   }, [])

//   // const handleRedirect = () => {
//   //   router.push(`/orders/${list.id}`)
//   // }
//   const dispatch = useDispatch()

//   const getStatusComponent = (item) => {
//     if (
//       item.last_status_id === 0 ||
//       item.last_status_id === 1 ||
//       item.last_status_id === 11 ||
//       item.last_status_id === 12 ||
//       item.last_status_id === 13 ||
//       item.last_status_id === 15
//     ) {
//       return <AcceptedStatus statusName={item.last_status_title} />
//     } else if (
//       item.last_status_id === 2 ||
//       item.last_status_id === 7 ||
//       item.last_status_id === 14
//     ) {
//       return <CanceledStatus statusName={item.last_status_title} />
//     } else if (
//       item.last_status_id === 10 ||
//       item.last_status_id === 13 ||
//       item.last_status_id === 8
//     ) {
//       return <OnTheWayStatus statusName={item.last_status_title} />
//     } else if (item.last_status_id === 5 || item.last_status_id === 6) {
//       return <SuccessStatus statusName={item.last_status_title} />
//     } else if (item.last_status_id === 9 || item.last_status_id === 4) {
//       return <ReadyStatus statusName={item.last_status_title} />
//     }
//   }

//   const getStatusComponentMobile = (item) => {
//     if (
//       item.last_status_id === 0 ||
//       item.last_status_id === 1 ||
//       item.last_status_id === 11 ||
//       item.last_status_id === 12 ||
//       item.last_status_id === 13 ||
//       item.last_status_id === 15
//     ) {
//       return <Accepted />
//     } else if (
//       item.last_status_id === 2 ||
//       item.last_status_id === 7 ||
//       item.last_status_id === 14
//     ) {
//       return <Rejected />
//     } else if (
//       item.last_status_id === 10 ||
//       item.last_status_id === 13 ||
//       item.last_status_id === 8
//     ) {
//       return <OnTheWay />
//     } else if (item.last_status_id === 5 || item.last_status_id === 6) {
//       return <Delivered />
//     } else if (item.last_status_id === 9 || item.last_status_id === 4) {
//       return <Ready />
//     }
//   }


//   moment.locale('ru')
//   return (
//     <div>
//       <Typography variant={`h1`} color={`black`} className={cls.title}>
//         {menu[locale].myOrders}
//       </Typography>
//       {list?.map((item) => (
//         <Link href={`/orders/${item.id}`} key={item.id}>
//           <Box
//             onClick={() => setCookie({}, 'client_order_id2', item?.id)}
//             // key={item.id}
//             display='flex'
//             className={cls.verticalMargin}
//           >




//             <Box className={cls.maxWidthBox} style={{ cursor: 'pointer' }}>
//               <CardWrapper>
//                 <Box display='flex' justifyContent='space-between'>
//                   <Typography variant={`h1`} color={`black`}>
//                     {menu[locale].order} №{item.id}
//                   </Typography>
//                   <div>
//                     <ArrowIconEffect />
//                   </div>
//                 </Box>
//                 <Box className={cls.statusBox}>
//                   <Box display='flex' mt={4} alignItems='center'>
//                     {getStatusComponent(item)}

//                     <Typography sx={{ marginLeft: 4 }}>
//                       {moment(item.order_created).format('LLL')}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Box className={cls.statusBoxResponsive}>
//                   <Box display='flex' mt={2} alignItems='center'>
//                     <Box className={cls.iconWrapper}>
//                       {getStatusComponent(item)}

//                     </Box>
//                     <Typography sx={{ marginLeft: 2 }}>
//                       {moment(item.order_created).format('LLL')}
//                     </Typography>
//                   </Box>
//                 </Box>
//               </CardWrapper>
//             </Box>
//           </Box>
//         </Link>
//       ))}
//     </div>
//   )
// }

// export default OrderMain





// import React, { useEffect } from 'react'
// import { Typography } from '@mui/material'
// import { useRouter } from 'next/router'
// import cls from './OrderMain.module.scss'
// import AcceptedStatus from '../Statuses/AcceptedStatus'
// import CanceledStatus from '../Statuses/CanceledStatus'
// import OnTheWayStatus from '../Statuses/OnTheWayStatus'
// import ReadyStatus from '../Statuses/ReadyStatus'
// import SuccessStatus from '../Statuses/SuccessStatus'
// import Link from 'next/link'
// import moment from 'moment'
// import 'moment/locale/ru'
// import { menu } from '../../mock/menu'
// import { useDispatch } from 'react-redux'
// import { destroyCookie, setCookie } from 'nookies'

// // ─── Status rangi ─────────────────────────────────────────────────────────────
// const getStatusMeta = (id) => {
//   if ([0, 1, 11, 12, 13, 15].includes(id)) return { color: '#007855', bg: '#e8f7f0', label: 'accepted', dot: '#007855' }
//   if ([2, 7, 14].includes(id)) return { color: '#e53935', bg: '#ffeaea', label: 'canceled', dot: '#e53935' }
//   if ([10, 8].includes(id)) return { color: '#1565c0', bg: '#e3f0ff', label: 'onway', dot: '#1565c0' }
//   if ([5, 6].includes(id)) return { color: '#2e7d32', bg: '#e6f4ea', label: 'success', dot: '#2e7d32' }
//   if ([9, 4].includes(id)) return { color: '#e65100', bg: '#fff3e0', label: 'ready', dot: '#e65100' }
//   return { color: '#888', bg: '#f5f5f5', label: '', dot: '#888' }
// }

// // ─── Status icon ──────────────────────────────────────────────────────────────
// const StatusDot = ({ id }) => {
//   const meta = getStatusMeta(id)
//   return (
//     <span style={{
//       width: 8, height: 8, borderRadius: '50%',
//       background: meta.dot, display: 'inline-block',
//       flexShrink: 0,
//       boxShadow: `0 0 0 3px ${meta.bg}`,
//     }} />
//   )
// }

// // ─── Chiroyli status badge ─────────────────────────────────────────────────────
// const StatusBadge = ({ item }) => {
//   const meta = getStatusMeta(item.last_status_id)
//   return (
//     <span style={{
//       display: 'inline-flex', alignItems: 'center', gap: 6,
//       background: meta.bg, color: meta.color,
//       borderRadius: 20, padding: '4px 10px',
//       fontSize: 12, fontWeight: 700,
//       fontFamily: '"Open Sans", sans-serif',
//     }}>
//       <StatusDot id={item.last_status_id} />
//       {item.last_status_title}
//     </span>
//   )
// }

// // ─── Bitta buyurtma kartochkasi ───────────────────────────────────────────────
// const OrderCard = ({ item, locale }) => {
//   const meta = getStatusMeta(item.last_status_id)
//   const date = moment(item.order_created)

//   return (
//     <Link href={`/orders/${item.id}`}>
//       <a
//         onClick={() => setCookie({}, 'client_order_id2', item?.id)}
//         style={{ textDecoration: 'none', display: 'block' }}
//       >
//         <div style={{
//           background: '#fff',
//           borderRadius: 20,
//           border: '1.5px solid #f0f0f0',
//           padding: '20px 24px',
//           marginBottom: 12,
//           boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
//           transition: 'all 0.2s ease',
//           cursor: 'pointer',
//           position: 'relative',
//           overflow: 'hidden',
//         }}
//           onMouseEnter={e => {
//             e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,120,85,0.12)'
//             e.currentTarget.style.borderColor = '#c8ecd9'
//             e.currentTarget.style.transform = 'translateY(-2px)'
//           }}
//           onMouseLeave={e => {
//             e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.05)'
//             e.currentTarget.style.borderColor = '#f0f0f0'
//             e.currentTarget.style.transform = 'translateY(0)'
//           }}
//         >
//           {/* Chap rang chizig'i */}
//           <div style={{
//             position: 'absolute', left: 0, top: 0, bottom: 0,
//             width: 4, borderRadius: '20px 0 0 20px',
//             background: meta.color,
//           }} />

//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             {/* Chap tomon */}
//             <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
//               {/* Buyurtma raqami */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//                 <span style={{
//                   fontSize: 11, fontWeight: 700, color: '#aaa',
//                   textTransform: 'uppercase', letterSpacing: '0.8px',
//                   fontFamily: '"Open Sans", sans-serif',
//                 }}>
//                   {menu[locale]?.order || 'Buyurtma'}
//                 </span>
//                 <span style={{
//                   fontSize: 16, fontWeight: 900, color: '#111',
//                   fontFamily: '"Open Sans", sans-serif',
//                   letterSpacing: '-0.3px',
//                 }}>
//                   #{item.id}
//                 </span>
//               </div>

//               {/* Status + Vaqt */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
//                 <StatusBadge item={item} />
//                 <span style={{
//                   fontSize: 12, color: '#aaa',
//                   fontFamily: '"Open Sans", sans-serif',
//                   display: 'flex', alignItems: 'center', gap: 4,
//                 }}>
//                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
//                     <circle cx="12" cy="12" r="10" stroke="#ccc" strokeWidth="1.8" />
//                     <path d="M12 7v5l3 3" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round" />
//                   </svg>
//                   {date.format('D MMM, HH:mm')}
//                 </span>
//               </div>
//             </div>

//             {/* O'ng tomon — strelka */}
//             <div style={{
//               width: 36, height: 36, borderRadius: '50%',
//               background: '#f5f5f5',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               flexShrink: 0, marginLeft: 16,
//             }}>
//               <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
//                 <path d="M1 1l6 6-6 6" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </a>
//     </Link>
//   )
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// function OrderMain({ list }) {
//   const router = useRouter()
//   const { locale } = router

//   useEffect(() => {
//     destroyCookie(null, 'client_order_id')
//   }, [])

//   moment.locale('ru')

//   return (
//     <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 0 40px' }}>
//       {/* Sarlavha */}
//       <div style={{ marginBottom: 28 }}>
//         <h1 style={{
//           fontSize: 28, fontWeight: 900, color: '#111',
//           margin: 0, letterSpacing: '-0.5px',
//           fontFamily: '"Open Sans", sans-serif',
//         }}>
//           {menu[locale]?.myOrders || 'Buyurtmalarim'}
//         </h1>
//         {list?.length > 0 && (
//           <p style={{
//             fontSize: 13, color: '#aaa', margin: '6px 0 0',
//             fontFamily: '"Open Sans", sans-serif',
//           }}>
//             {list.length} ta buyurtma
//           </p>
//         )}
//       </div>

//       {/* Bo'sh holat */}
//       {(!list || list.length === 0) && (
//         <div style={{
//           textAlign: 'center', padding: '60px 20px',
//           background: '#fafafa', borderRadius: 20,
//           border: '1.5px dashed #e0e0e0',
//         }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>🛍️</div>
//           <p style={{ fontSize: 16, color: '#aaa', fontFamily: '"Open Sans", sans-serif' }}>
//             Hozircha buyurtmalar yo'q
//           </p>
//         </div>
//       )}

//       {/* Buyurtmalar ro'yxati */}
//       {list?.map((item) => (
//         <OrderCard key={item.id} item={item} locale={locale} />
//       ))}
//     </div>
//   )
// }

// export default OrderMain
















// import React, { useEffect } from 'react'
// import { Typography } from '@mui/material'
// import { useRouter } from 'next/router'
// import cls from './OrderMain.module.scss'
// import AcceptedStatus from '../Statuses/AcceptedStatus'
// import CanceledStatus from '../Statuses/CanceledStatus'
// import OnTheWayStatus from '../Statuses/OnTheWayStatus'
// import ReadyStatus from '../Statuses/ReadyStatus'
// import SuccessStatus from '../Statuses/SuccessStatus'
// import Link from 'next/link'
// import moment from 'moment'
// import 'moment/locale/ru'
// import { menu } from '../../mock/menu'
// import { useDispatch } from 'react-redux'
// import { destroyCookie, setCookie } from 'nookies'

// // ─── Status rangi ─────────────────────────────────────────────────────────────
// const getStatusMeta = (id) => {
//   if ([0, 1, 11, 12, 13, 15].includes(id)) return { color: '#007855', bg: '#e8f7f0', label: 'accepted', dot: '#007855' }
//   if ([2, 7, 14].includes(id)) return { color: '#e53935', bg: '#ffeaea', label: 'canceled', dot: '#e53935' }
//   if ([10, 8].includes(id)) return { color: '#1565c0', bg: '#e3f0ff', label: 'onway', dot: '#1565c0' }
//   if ([5, 6].includes(id)) return { color: '#2e7d32', bg: '#e6f4ea', label: 'success', dot: '#2e7d32' }
//   if ([9, 4].includes(id)) return { color: '#e65100', bg: '#fff3e0', label: 'ready', dot: '#e65100' }
//   return { color: '#888', bg: '#f5f5f5', label: '', dot: '#888' }
// }

// // ─── Status icon ──────────────────────────────────────────────────────────────
// const StatusDot = ({ id }) => {
//   const meta = getStatusMeta(id)
//   return (
//     <span style={{
//       width: 8, height: 8, borderRadius: '50%',
//       background: meta.dot, display: 'inline-block',
//       flexShrink: 0,
//       boxShadow: `0 0 0 3px ${meta.bg}`,
//     }} />
//   )
// }

// // ─── Chiroyli status badge ─────────────────────────────────────────────────────
// const StatusBadge = ({ item }) => {
//   const meta = getStatusMeta(item.last_status_id)
//   return (
//     <span style={{
//       display: 'inline-flex', alignItems: 'center', gap: 6,
//       background: meta.bg, color: meta.color,
//       borderRadius: 20, padding: '4px 10px',
//       fontSize: 12, fontWeight: 700,
//       fontFamily: '"Open Sans", sans-serif',
//     }}>
//       <StatusDot id={item.last_status_id} />
//       {item.last_status_title}
//     </span>
//   )
// }

// // ─── Bitta buyurtma kartochkasi ───────────────────────────────────────────────
// const OrderCard = ({ item, locale }) => {
//   const meta = getStatusMeta(item.last_status_id)
//   const date = moment(item.order_created)

//   return (
//     <Link href={`/orders/${item.id}`}>
//       <a
//         onClick={() => setCookie({}, 'client_order_id2', item?.id)}
//         style={{ textDecoration: 'none', display: 'block' }}
//       >
//         <div style={{
//           background: '#fff',
//           borderRadius: 20,
//           border: '1.5px solid #f0f0f0',
//           padding: '20px 24px',
//           marginBottom: 12,
//           boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
//           transition: 'all 0.2s ease',
//           cursor: 'pointer',
//           position: 'relative',
//           overflow: 'hidden',
//         }}
//           onMouseEnter={e => {
//             e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,120,85,0.12)'
//             e.currentTarget.style.borderColor = '#c8ecd9'
//             e.currentTarget.style.transform = 'translateY(-2px)'
//           }}
//           onMouseLeave={e => {
//             e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.05)'
//             e.currentTarget.style.borderColor = '#f0f0f0'
//             e.currentTarget.style.transform = 'translateY(0)'
//           }}
//         >
//           {/* Chap rang chizig'i */}
//           <div style={{
//             position: 'absolute', left: 0, top: 0, bottom: 0,
//             width: 4, borderRadius: '20px 0 0 20px',
//             background: meta.color,
//           }} />

//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             {/* Chap tomon */}
//             <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
//               {/* Buyurtma raqami */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//                 <span style={{
//                   fontSize: 11, fontWeight: 700, color: '#aaa',
//                   textTransform: 'uppercase', letterSpacing: '0.8px',
//                   fontFamily: '"Open Sans", sans-serif',
//                 }}>
//                   {menu[locale]?.order || 'Buyurtma'}
//                 </span>
//                 <span style={{
//                   fontSize: 16, fontWeight: 900, color: '#111',
//                   fontFamily: '"Open Sans", sans-serif',
//                   letterSpacing: '-0.3px',
//                 }}>
//                   #{item.id}
//                 </span>
//               </div>

//               {/* Status + Vaqt */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
//                 <StatusBadge item={item} />
//                 <span style={{
//                   fontSize: 12, color: '#aaa',
//                   fontFamily: '"Open Sans", sans-serif',
//                   display: 'flex', alignItems: 'center', gap: 4,
//                 }}>
//                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
//                     <circle cx="12" cy="12" r="10" stroke="#ccc" strokeWidth="1.8" />
//                     <path d="M12 7v5l3 3" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round" />
//                   </svg>
//                   {date.format('D MMM, HH:mm')}
//                 </span>
//               </div>
//             </div>

//             {/* O'ng tomon — strelka */}
//             <div style={{
//               width: 36, height: 36, borderRadius: '50%',
//               background: '#f5f5f5',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               flexShrink: 0, marginLeft: 16,
//             }}>
//               <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
//                 <path d="M1 1l6 6-6 6" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </a>
//     </Link>
//   )
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// function OrderMain({ list }) {
//   const router = useRouter()
//   const { locale } = router

//   useEffect(() => {
//     destroyCookie(null, 'client_order_id')
//   }, [])

//   moment.locale('ru')

//   return (
//     <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 0 40px' }}>
//       {/* Sarlavha */}
//       <div style={{ marginBottom: 28 }}>
//         <h1 style={{
//           fontSize: 28, fontWeight: 900, color: '#111',
//           margin: 0, letterSpacing: '-0.5px',
//           fontFamily: '"Open Sans", sans-serif',
//         }}>
//           {menu[locale]?.myOrders || 'Buyurtmalarim'}
//         </h1>
//         {list?.length > 0 && (
//           <p style={{
//             fontSize: 13, color: '#aaa', margin: '6px 0 0',
//             fontFamily: '"Open Sans", sans-serif',
//           }}>
//             {list.length} ta buyurtma
//           </p>
//         )}
//       </div>

 

//       {/* Bo'sh holat */}
//       {(!list || list.length === 0) && (
//         <div style={{
//           textAlign: 'center', padding: '60px 20px',
//           background: '#fafafa', borderRadius: 20,
//           border: '1.5px dashed #e0e0e0',
//         }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>🛍️</div>
//           <p style={{ fontSize: 16, color: '#aaa', fontFamily: '"Open Sans", sans-serif' }}>
//             Hozircha buyurtmalar yo'q
//           </p>
//         </div>
//       )}


//       {/* Buyurtmalar ro'yxati — eng yangi tepada */}
//       {list
//         ?.slice()
//         ?.sort((a, b) => b.id - a.id)
//         ?.map((item) => (
//           <OrderCard key={item.id} item={item} locale={locale} />
//         ))
//       }
//     </div>
//   )
// }

// export default OrderMain





// import React, { useEffect } from 'react'
// import { Typography } from '@mui/material'
// import { useRouter } from 'next/router'
// import cls from './OrderMain.module.scss'
// import AcceptedStatus from '../Statuses/AcceptedStatus'
// import CanceledStatus from '../Statuses/CanceledStatus'
// import OnTheWayStatus from '../Statuses/OnTheWayStatus'
// import ReadyStatus from '../Statuses/ReadyStatus'
// import SuccessStatus from '../Statuses/SuccessStatus'
// import Link from 'next/link'
// import moment from 'moment'
// import 'moment/locale/ru'
// import { menu } from '../../mock/menu'
// import { useDispatch } from 'react-redux'
// import { destroyCookie, setCookie } from 'nookies'

// // ─── Status rangi ─────────────────────────────────────────────────────────────
// const getStatusMeta = (id) => {
//   if ([0, 1, 11, 12, 13, 15].includes(id)) return { color: '#007855', bg: '#e8f7f0', label: 'accepted', dot: '#007855' }
//   if ([2, 7, 14].includes(id)) return { color: '#e53935', bg: '#ffeaea', label: 'canceled', dot: '#e53935' }
//   if ([10, 8].includes(id)) return { color: '#1565c0', bg: '#e3f0ff', label: 'onway', dot: '#1565c0' }
//   if ([5, 6].includes(id)) return { color: '#2e7d32', bg: '#e6f4ea', label: 'success', dot: '#2e7d32' }
//   if ([9, 4].includes(id)) return { color: '#e65100', bg: '#fff3e0', label: 'ready', dot: '#e65100' }
//   return { color: '#888', bg: '#f5f5f5', label: '', dot: '#888' }
// }

// // ─── Status icon ──────────────────────────────────────────────────────────────
// const StatusDot = ({ id }) => {
//   const meta = getStatusMeta(id)
//   return (
//     <span style={{
//       width: 8, height: 8, borderRadius: '50%',
//       background: meta.dot, display: 'inline-block',
//       flexShrink: 0,
//       boxShadow: `0 0 0 3px ${meta.bg}`,
//     }} />
//   )
// }

// // ─── Chiroyli status badge ─────────────────────────────────────────────────────
// const StatusBadge = ({ item }) => {
//   const meta = getStatusMeta(item.last_status_id)
//   return (
//     <span style={{
//       display: 'inline-flex', alignItems: 'center', gap: 6,
//       background: meta.bg, color: meta.color,
//       borderRadius: 20, padding: '6px 14px',
//       fontSize: 14, fontWeight: 700,
//       fontFamily: '"Open Sans", sans-serif',
//     }}>
//       <StatusDot id={item.last_status_id} />
//       {item.last_status_title}
//     </span>
//   )
// }

// // ─── Bitta buyurtma kartochkasi ───────────────────────────────────────────────
// const OrderCard = ({ item, locale }) => {
//   const meta = getStatusMeta(item.last_status_id)
//   const date = moment(item.order_created)

//   return (
//     <Link href={`/orders/${item.id}`}>
//       <a
//         onClick={() => setCookie({}, 'client_order_id2', item?.id)}
//         style={{ textDecoration: 'none', display: 'block' }}
//       >
//         <div style={{
//           background: '#fff',
//           borderRadius: 20,
//           border: '1.5px solid #f0f0f0',
//           padding: '24px 32px',
//           marginBottom: 12,
//           boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
//           transition: 'all 0.2s ease',
//           cursor: 'pointer',
//           position: 'relative',
//           overflow: 'hidden',
//         }}
//           onMouseEnter={e => {
//             e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,120,85,0.12)'
//             e.currentTarget.style.borderColor = '#c8ecd9'
//             e.currentTarget.style.transform = 'translateY(-2px)'
//           }}
//           onMouseLeave={e => {
//             e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.05)'
//             e.currentTarget.style.borderColor = '#f0f0f0'
//             e.currentTarget.style.transform = 'translateY(0)'
//           }}
//         >
//           {/* Chap rang chizig'i */}
//           <div style={{
//             position: 'absolute', left: 0, top: 0, bottom: 0,
//             width: 4, borderRadius: '20px 0 0 20px',
//             background: meta.color,
//           }} />

//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             {/* Chap tomon */}
//             <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
//               {/* Buyurtma raqami */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
//                 <span style={{
//                   fontSize: 13, fontWeight: 700, color: '#aaa',
//                   textTransform: 'uppercase', letterSpacing: '0.8px',
//                   fontFamily: '"Open Sans", sans-serif',
//                 }}>
//                   {menu[locale]?.order || 'Buyurtma'}
//                 </span>
//                 <span style={{
//                   fontSize: 20, fontWeight: 900, color: '#111',
//                   fontFamily: '"Open Sans", sans-serif',
//                   letterSpacing: '-0.3px',
//                 }}>
//                   #{item.id}
//                 </span>
//               </div>

//               {/* Status + Vaqt */}
//               <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
//                 <StatusBadge item={item} />
//                 <span style={{
//                   fontSize: 14, color: '#aaa',
//                   fontFamily: '"Open Sans", sans-serif',
//                   display: 'flex', alignItems: 'center', gap: 4,
//                 }}>
//                   <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
//                     <circle cx="12" cy="12" r="10" stroke="#ccc" strokeWidth="1.8" />
//                     <path d="M12 7v5l3 3" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round" />
//                   </svg>
//                   {date.format('D MMM, HH:mm')}
//                 </span>
//               </div>
//             </div>

//             {/* O'ng tomon — strelka */}
//             <div style={{
//               width: 36, height: 36, borderRadius: '50%',
//               background: '#f5f5f5',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               flexShrink: 0, marginLeft: 16,
//             }}>
//               <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
//                 <path d="M1 1l6 6-6 6" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </div>
//           </div>
//         </div>
//       </a>
//     </Link>
//   )
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// function OrderMain({ list }) {
//   const router = useRouter()
//   const { locale } = router

//   useEffect(() => {
//     destroyCookie(null, 'client_order_id')
//   }, [])

//   moment.locale('ru')

//   return (
//     <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 0 40px' }}>
//       {/* Sarlavha */}
//       <div style={{ marginBottom: 28 }}>
//         <h1 style={{
//           fontSize: 32, fontWeight: 900, color: '#111',
//           margin: 0, letterSpacing: '-0.5px',
//           fontFamily: '"Open Sans", sans-serif',
//         }}>
//           {menu[locale]?.myOrders || 'Buyurtmalarim'}
//         </h1>
//         {list?.length > 0 && (
//           <p style={{
//             fontSize: 15, color: '#aaa', margin: '6px 0 0',
//             fontFamily: '"Open Sans", sans-serif',
//           }}>
//             {list.length} ta buyurtma
//           </p>
//         )}
//       </div>

//       {/* Bo'sh holat */}
//       {(!list || list.length === 0) && (
//         <div style={{
//           textAlign: 'center', padding: '60px 20px',
//           background: '#fafafa', borderRadius: 20,
//           border: '1.5px dashed #e0e0e0',
//         }}>
//           <div style={{ fontSize: 48, marginBottom: 12 }}>🛍️</div>
//           <p style={{ fontSize: 16, color: '#aaa', fontFamily: '"Open Sans", sans-serif' }}>
//             Hozircha buyurtmalar yo'q
//           </p>
//         </div>
//       )}

//       {/* Buyurtmalar ro'yxati — eng yangi tepada */}
//       {list
//         ?.slice()
//         ?.sort((a, b) => b.id - a.id)
//         ?.map((item) => (
//           <OrderCard key={item.id} item={item} locale={locale} />
//         ))
//       }
//     </div>
//   )
// }

// export default OrderMain




import React, { useEffect } from 'react'
import { Typography } from '@mui/material'
import { useRouter } from 'next/router'
import cls from './OrderMain.module.scss'
import AcceptedStatus from '../Statuses/AcceptedStatus'
import CanceledStatus from '../Statuses/CanceledStatus'
import OnTheWayStatus from '../Statuses/OnTheWayStatus'
import ReadyStatus from '../Statuses/ReadyStatus'
import SuccessStatus from '../Statuses/SuccessStatus'
import Link from 'next/link'
import moment from 'moment'
import 'moment/locale/ru'
import { menu } from '../../mock/menu'
import { useDispatch } from 'react-redux'
import { destroyCookie, setCookie } from 'nookies'

// ─── Status rangi ─────────────────────────────────────────────────────────────
const getStatusMeta = (id) => {
  if ([0, 1, 11, 12, 13, 15].includes(id)) return { color: '#007855', bg: '#e8f7f0', label: 'accepted', dot: '#007855' }
  if ([2, 7, 14].includes(id)) return { color: '#e53935', bg: '#ffeaea', label: 'canceled', dot: '#e53935' }
  if ([10, 8].includes(id)) return { color: '#1565c0', bg: '#e3f0ff', label: 'onway', dot: '#1565c0' }
  if ([5, 6].includes(id)) return { color: '#2e7d32', bg: '#e6f4ea', label: 'success', dot: '#2e7d32' }
  if ([9, 4].includes(id)) return { color: '#e65100', bg: '#fff3e0', label: 'ready', dot: '#e65100' }
  return { color: '#888', bg: '#f5f5f5', label: '', dot: '#888' }
}

// ─── Status icon ──────────────────────────────────────────────────────────────
const StatusDot = ({ id }) => {
  const meta = getStatusMeta(id)
  return (
    <span style={{
      width: 8, height: 8, borderRadius: '50%',
      background: meta.dot, display: 'inline-block',
      flexShrink: 0,
      boxShadow: `0 0 0 3px ${meta.bg}`,
    }} />
  )
}

// ─── Chiroyli status badge ─────────────────────────────────────────────────────
const StatusBadge = ({ item }) => {
  const meta = getStatusMeta(item.last_status_id)
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: meta.bg, color: meta.color,
      borderRadius: 20, padding: '6px 14px',
      fontSize: 14, fontWeight: 700,
      fontFamily: '"Open Sans", sans-serif',
    }}>
      <StatusDot id={item.last_status_id} />
      {item.last_status_title}
    </span>
  )
}

// ─── Bitta buyurtma kartochkasi ───────────────────────────────────────────────
const OrderCard = ({ item, locale }) => {
  const meta = getStatusMeta(item.last_status_id)
  const date = moment(item.order_created)

  return (
    <Link href={`/orders/${item.id}`}>
      <a
        onClick={() => setCookie({}, 'client_order_id2', item?.id)}
        style={{ textDecoration: 'none', display: 'block' }}
      >
        <div style={{
          background: '#fff',
          borderRadius: 20,
          border: '1.5px solid #f0f0f0',
          padding: '24px 32px',
          marginBottom: 12,
          boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = '0 6px 28px rgba(0,120,85,0.12)'
            e.currentTarget.style.borderColor = '#c8ecd9'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = '0 2px 16px rgba(0,0,0,0.05)'
            e.currentTarget.style.borderColor = '#f0f0f0'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          {/* Chap rang chizig'i */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: 4, borderRadius: '20px 0 0 20px',
            background: meta.color,
          }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Chap tomon */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Buyurtma raqami */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  fontSize: 13, fontWeight: 700, color: '#aaa',
                  textTransform: 'uppercase', letterSpacing: '0.8px',
                  fontFamily: '"Open Sans", sans-serif',
                }}>
                  {menu[locale]?.order || 'Buyurtma'}
                </span>
                <span style={{
                  fontSize: 20, fontWeight: 900, color: '#111',
                  fontFamily: '"Open Sans", sans-serif',
                  letterSpacing: '-0.3px',
                }}>
                  #{item.id}
                </span>
              </div>

              {/* Status + Vaqt */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <StatusBadge item={item} />
                <span style={{
                  fontSize: 14, color: '#aaa',
                  fontFamily: '"Open Sans", sans-serif',
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#ccc" strokeWidth="1.8" />
                    <path d="M12 7v5l3 3" stroke="#ccc" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  {date.format('D MMM, HH:mm')}
                </span>
              </div>
            </div>

            {/* O'ng tomon — strelka */}
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: '#f5f5f5',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, marginLeft: 16,
            }}>
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                <path d="M1 1l6 6-6 6" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </a>
    </Link>
  )
}

// ─── Asosiy komponent ─────────────────────────────────────────────────────────
function OrderMain({ list }) {
  const router = useRouter()
  const { locale } = router

  useEffect(() => {
    destroyCookie(null, 'client_order_id')
  }, [])

  moment.locale('ru')

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 0 40px' }}>
      {/* Sarlavha */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{
          fontSize: 32, fontWeight: 900, color: '#111',
          margin: 0, letterSpacing: '-0.5px',
          fontFamily: '"Open Sans", sans-serif',
        }}>
          {menu[locale]?.myOrders || 'Buyurtmalarim'}
        </h1>
        {list?.length > 0 && (
          <p style={{
            fontSize: 15, color: '#aaa', margin: '6px 0 0',
            fontFamily: '"Open Sans", sans-serif',
          }}>
            {list.length > 5 ? "Oxirgi 5 ta buyurtma" : `${list.length} ta buyurtma`}
          </p>
        )}
      </div>

      {/* Bo'sh holat */}
      {(!list || list.length === 0) && (
        <div style={{
          textAlign: 'center', padding: '60px 20px',
          background: '#fafafa', borderRadius: 20,
          border: '1.5px dashed #e0e0e0',
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🛍️</div>
          <p style={{ fontSize: 16, color: '#aaa', fontFamily: '"Open Sans", sans-serif' }}>
            Hozircha buyurtmalar yo'q
          </p>
        </div>
      )}

      {/* Buyurtmalar ro'yxati — Saralangan holda faqat oxirgi 5 tasi */}
      {list
        ?.slice()
        ?.sort((a, b) => b.id - a.id)
        ?.slice(0, 5)
        ?.map((item) => (
          <OrderCard key={item.id} item={item} locale={locale} />
        ))
      }
    </div>
  )
}

export default OrderMain