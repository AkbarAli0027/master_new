// import { IconButton, Typography } from '@mui/material'
// import { Box } from '@mui/system'
// import Image from 'next/image'
// import React from 'react'
// import { shallowEqual, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Counter from '../Counter/Counter'
// import { TrashIcon } from '../Icons'
// import cls from './OrderProducts.module.scss'
// import { menu } from '../../mock/menu'
// import { makePublicRouterInstance, useRouter } from 'next/router'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// export default function OrderProducts() {
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)

//   // console.log('cartItems======>', cartItems)
//   return (
//     <CardWrapper mt={2} id='orderProducts'>
//       <Box display='flex' justifyContent='space-between'>
//         <Typography variant={`h1`} color={`black`}>
//           {menu[locale].yourOrder}
//         </Typography>
//         {/* <IconButton onClick={() => console.log('click')}>
//           <TrashIcon />
//         </IconButton> */}
//       </Box>
//       <Box mt={4}>
//         {cartItems.map((item) => (
//           <div key={item.id} className={cls.orderItem}>
//             <div className={cls.itemInfo}>
//               <Box
//               // position='relative'
//               // width={96}
//               // height={96}
//               // bgcolor='secondary.main'
//               >
//                 <Image
//                   loader={() => {
//                     dynamicImageLink(
//                       item.dlvimg ? item.dlvimg : item.deliveryImage
//                     )
//                   }}
//                   src={dynamicImageLink(
//                     item.dlvimg ? item.dlvimg : item.deliveryImage
//                   )}
//                   alt={item.title}
//                   width={96}
//                   height={96}
//                   unoptimized={true}
//                 />
//               </Box>

//               <div className={cls.itemName}>
//                 <Typography variant='h4' sx={{ marginBottom: 1 }}>
//                   {item.title}
//                 </Typography>
//                 <Typography
//                   variant='body4'
//                   sx={{ maxWidth: '178px', height: 40, overflow: 'hidden' }}
//                   className={cls.itemDescription}
//                 >
//                   {item.description}
//                 </Typography>
//               </div>
//             </div>
//             <div className={cls.priceInfo}>
//               <div style={{ textAlign: 'right' }}>
//                 <Typography
//                   variant={`h8`}
//                   sx={{ whiteSpace: 'nowrap', color: '#077855' }}
//                 >
//                   {numberToPrice(
//                     (item?.dprice
//                       ? item?.dprice?.slice(0, -3)
//                       : item.price.deliveryPrice
//                       ? item.price.deliveryPrice
//                       : item.price.salePrice) * item.quantity
//                   )}
//                 </Typography>
//                 <Counter data={item} />
//               </div>
//             </div>

//           </div>
//         ))}
//       </Box>
//     </CardWrapper>
//   )
// }





// import { IconButton, Typography } from '@mui/material'
// import { Box } from '@mui/system'
// import Image from 'next/image'
// import React from 'react'
// import { shallowEqual, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Counter from '../Counter/Counter'
// import cls from './OrderProducts.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// export default function OrderProducts() {
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)

//   // Faqat oddiy mahsulotlar (modifier emas)
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')

//   // Modifier larni parentId bo'yicha map
//   const modifierMap = {}
//   cartItems
//     .filter(i => i.type === 'modifier')
//     .forEach(mod => {
//       if (!modifierMap[mod.parentId]) modifierMap[mod.parentId] = []
//       modifierMap[mod.parentId].push(mod)
//     })

//   return (
//     <CardWrapper mt={2} id='orderProducts'>
//       <Box display='flex' justifyContent='space-between'>
//         <Typography variant='h1' color='black'>
//           {menu[locale].yourOrder}
//         </Typography>
//       </Box>
//       <Box mt={4}>
//         {regularItems.map((item) => (
//           <div key={item.id} className={cls.orderItem}>

//             <div className={cls.itemInfo}>
//               <Box>
//                 <Image
//                   loader={() => dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                   src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                   alt={item.title}
//                   width={96}
//                   height={96}
//                   unoptimized={true}
//                 />
//               </Box>

//               <div className={cls.itemName}>
//                 <Typography style={{ fontSize: 18, fontWeight: 800, color: '#309B42', marginBottom: 8, lineHeight: 1.2 }}>
//                   {item.title}
//                 </Typography>

//                 {/* Modifier lar — 2 ustunli grid */}
//                 {(modifierMap[item.id] || []).length > 0 && (
//                   <div style={{
//                     display: 'grid',
//                     gridTemplateColumns: '1fr 1fr',
//                     gap: '4px 16px',
//                     marginTop: 4,
//                   }}>
//                     {modifierMap[item.id].map(mod => (
//                       <div key={mod.id} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
//                         <span style={{ color: '#309B42', fontSize: 10, flexShrink: 0 }}>●</span>
//                         <Typography style={{ fontSize: 12, color: '#666', fontWeight: 500, lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
//                           {mod.title}
//                         </Typography>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className={cls.priceInfo}>
//               <div style={{ textAlign: 'right' }}>
//                 <Typography
//                   variant='h8'
//                   sx={{ whiteSpace: 'nowrap', color: '#077855' }}
//                 >
//                   {/* {numberToPrice(
//                     (item?.dprice
//                       ? item?.dprice?.slice(0, -3)
//                       : item.price.deliveryPrice
//                         ? item.price.deliveryPrice
//                         : item.price.salePrice) * item.quantity
//                   )} */}

//                   {/* // slice(0, -3) ni olib tashlang, to'g'ridan-to'g'ri dprice ishlatsin */}
//                   {numberToPrice(
//                     (item?.dprice
//                       ? +item?.dprice  // ← slice yo'q!
//                       : item.price.deliveryPrice
//                         ? item.price.deliveryPrice
//                         : item.price.salePrice) * item.quantity
//                   )}
//                 </Typography>
//                 <Counter data={item} />
//               </div>
//             </div>

//           </div>
//         ))}
//       </Box>
//     </CardWrapper>
//   )
// }




// import { Typography } from '@mui/material'
// import { Box } from '@mui/system'
// import Image from 'next/image'
// import React from 'react'
// import { shallowEqual, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Counter from '../Counter/Counter'
// import cls from './OrderProducts.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Modifier badge list ───────────────────────────────────────────────────────
// const ModifiersList = ({ mods }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div style={{
//       marginTop: 10,
//       padding: '10px 12px',
//       background: 'linear-gradient(135deg, #f0faf6 0%, #e6f7f0 100%)',
//       borderRadius: 12,
//       borderLeft: '3px solid #007855',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: 5,
//     }}>
//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: 5,
//         marginBottom: 4,
//       }}>
//         <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
//           <circle cx="6" cy="6" r="5.5" fill="#007855" />
//           <path d="M3.5 6l1.8 1.8L8.5 4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//         <span style={{
//           fontSize: 10,
//           fontWeight: 700,
//           color: '#007855',
//           textTransform: 'uppercase',
//           letterSpacing: '0.6px',
//         }}>
//           Tanlangan
//         </span>
//       </div>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: '1fr 1fr',
//         gap: '4px 12px',
//       }}>
//         {mods.map((mod, idx) => (
//           <div key={idx} style={{
//             display: 'flex',
//             alignItems: 'flex-start',
//             gap: 5,
//           }}>
//             <span style={{
//               width: 5, height: 5,
//               borderRadius: '50%',
//               background: '#007855',
//               flexShrink: 0,
//               marginTop: 5,
//             }} />
//             <div>
//               <span style={{
//                 fontSize: 12,
//                 color: '#222',
//                 fontWeight: 500,
//                 lineHeight: 1.4,
//               }}>
//                 {mod.name}
//               </span>
//               {mod.qty > 1 && (
//                 <span style={{
//                   marginLeft: 4,
//                   background: '#007855',
//                   color: '#fff',
//                   borderRadius: 6,
//                   padding: '1px 5px',
//                   fontSize: 10,
//                   fontWeight: 700,
//                 }}>
//                   ×{mod.qty}
//                 </span>
//               )}
//               {mod.price > 0 && (
//                 <div style={{ fontSize: 10, color: '#007855', fontWeight: 600 }}>
//                   +{numberToPrice(mod.price * (mod.qty || 1))}
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default function OrderProducts() {
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)

//   // Faqat oddiy mahsulotlar (modifier type emas)
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')

//   return (
//     <CardWrapper mt={2} id='orderProducts'>
//       <Box display='flex' justifyContent='space-between'>
//         <Typography variant='h1' color='black'>
//           {menu[locale].yourOrder}
//         </Typography>
//       </Box>

//       <Box mt={4}>
//         {regularItems.map((item) => (
//           <div
//             key={item.id}
//             className={cls.orderItem}
//             style={{
//               background: '#fff',
//               borderRadius: 16,
//               border: '1.5px solid #f0f0f0',
//               padding: '14px',
//               marginBottom: 12,
//               boxShadow: '0 2px 10px rgba(0,120,85,0.06)',
//             }}
//           >
//             {/* Yuqori qism: rasm + info + narx */}
//             <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>

//               {/* Rasm */}
//               <div style={{
//                 width: 80, height: 80,
//                 borderRadius: 12,
//                 background: '#f8fffe',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 flexShrink: 0,
//                 overflow: 'hidden',
//               }}>
//                 <Image
//                   loader={() => dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                   src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                   alt={item.title}
//                   width={76}
//                   height={76}
//                   objectFit='contain'
//                   unoptimized
//                 />
//               </div>

//               {/* O'rta: nom */}
//               <div style={{ flex: 1, minWidth: 0 }}>
//                 <Typography style={{
//                   fontSize: 16,
//                   fontWeight: 800,
//                   color: '#007855',
//                   lineHeight: 1.2,
//                   marginBottom: 2,
//                 }}>
//                   {item.title}
//                 </Typography>
//                 {/* Oddiy tavsif (modifier bo'lmasa) */}
//                 {!item.selectedModsList?.length && (item.desc || item.description) && (
//                   <Typography style={{
//                     fontSize: 12,
//                     color: '#aaa',
//                     lineHeight: 1.4,
//                     display: '-webkit-box',
//                     WebkitLineClamp: 2,
//                     WebkitBoxOrient: 'vertical',
//                     overflow: 'hidden',
//                   }}
//                     dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                   />
//                 )}
//               </div>

//               {/* O'ng: narx + counter */}
//               <div style={{ textAlign: 'right', flexShrink: 0 }}>
//                 <Typography style={{
//                   fontSize: 17,
//                   fontWeight: 900,
//                   color: '#007855',
//                   whiteSpace: 'nowrap',
//                   marginBottom: 6,
//                 }}>
//                   {numberToPrice(
//                     (item?.dprice
//                       ? parseFloat(item.dprice)
//                       : item?.price?.deliveryPrice || item?.price?.salePrice || 0
//                     ) * item.quantity
//                   )}
//                 </Typography>
//                 <Counter data={item} />
//               </div>
//             </div>

//             {/* Modifier ro'yxati (selectedModsList) */}
//             {item.selectedModsList?.length > 0 && (
//               <ModifiersList mods={item.selectedModsList} />
//             )}
//           </div>
//         ))}
//       </Box>
//     </CardWrapper>
//   )
// }





// import { Typography } from '@mui/material'
// import { Box } from '@mui/system'
// import Image from 'next/image'
// import React from 'react'
// import { shallowEqual, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Counter from '../Counter/Counter'
// import cls from './OrderProducts.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // --- Modifikatlar ro'yxati komponenti ---
// const ModifiersList = ({ mods }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div style={{
//       marginTop: 8,
//       padding: '8px 12px',
//       background: 'linear-gradient(135deg, #f0faf6 0%, #e6f7f0 100%)',
//       borderRadius: 12,
//       borderLeft: '3px solid #007855',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: 4,
//     }}>
//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: 5,
//         marginBottom: 2,
//       }}>
//         <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
//           <circle cx="6" cy="6" r="5.5" fill="#007855" />
//           <path d="M3.5 6l1.8 1.8L8.5 4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//         <span style={{
//           fontSize: 9,
//           fontWeight: 700,
//           color: '#007855',
//           textTransform: 'uppercase',
//           letterSpacing: '0.5px',
//         }}>
//           Tanlangan
//         </span>
//       </div>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: '1fr', // Taom ostida bo'lgani uchun 1 ustunli qilsak chiroyliroq chiqadi
//         gap: '4px',
//       }}>
//         {mods.map((mod, idx) => (
//           <div key={idx} style={{
//             display: 'flex',
//             alignItems: 'flex-start',
//             gap: 5,
//           }}>
//             <span style={{
//               width: 4, height: 4,
//               borderRadius: '50%',
//               background: '#007855',
//               flexShrink: 0,
//               marginTop: 6,
//             }} />
//             <div style={{ flex: 1 }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <span style={{ fontSize: 12, color: '#222', fontWeight: 500 }}>
//                   {mod.name} {mod.qty > 1 && <b style={{color: '#007855'}}>×{mod.qty}</b>}
//                 </span>
//                 {mod.price > 0 && (
//                   <span style={{ fontSize: 11, color: '#007855', fontWeight: 600 }}>
//                     +{numberToPrice(mod.price * (mod.qty || 1))}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default function OrderProducts() {
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)

//   // Faqat asosiy mahsulotlar
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')

//   return (
//     <CardWrapper mt={2} id='orderProducts'>
//       <Box display='flex' justifyContent='space-between' mb={3}>
//         <Typography variant='h1' color='black'>
//           {menu[locale].yourOrder}
//         </Typography>
//       </Box>

//       <Box>
//         {regularItems.map((item) => (
//           <div
//             key={item.id}
//             className={cls.orderItem}
//             style={{
//               background: '#fff',
//               borderRadius: 16,
//               border: '1.5px solid #f0f0f0',
//               padding: '16px',
//               marginBottom: 16,
//               boxShadow: '0 2px 10px rgba(0,120,85,0.04)',
//             }}
//           >
//             <div style={{ display: 'flex', gap: 16 }}>
              
//               {/* 1. Chap taraf: Rasm */}
//               <div style={{
//                 width: 80, height: 80,
//                 borderRadius: 12,
//                 background: '#f8fffe',
//                 display: 'flex', alignItems: 'center', justifyContent: 'center',
//                 flexShrink: 0,
//                 overflow: 'hidden',
//                 border: '1px solid #f0f0f0'
//               }}>
//                 <Image
//                   loader={() => dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                   src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                   alt={item.title}
//                   width={76}
//                   height={76}
//                   objectFit='contain'
//                   unoptimized
//                 />
//               </div>

//               {/* 2. O'rta taraf: Nom + Modifikatorlar (Mana shu qism o'zgardi) */}
//               <div style={{ flex: 1, minWidth: 0 }}>
//                 <Typography style={{
//                   fontSize: 18,
//                   fontWeight: 800,
//                   color: '#007855',
//                   lineHeight: 1.2,
//                   marginBottom: 4,
//                 }}>
//                   {item.title}
//                 </Typography>

//                 {/* Modifikatlar endi taom nomi ostida */}
//                 {item.selectedModsList?.length > 0 ? (
//                   <ModifiersList mods={item.selectedModsList} />
//                 ) : (
//                   (item.desc || item.description) && (
//                     <Typography style={{
//                       fontSize: 13,
//                       color: '#888',
//                       lineHeight: 1.4,
//                       display: '-webkit-box',
//                       WebkitLineClamp: 2,
//                       WebkitBoxOrient: 'vertical',
//                       overflow: 'hidden',
//                     }}
//                       dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                     />
//                   )
//                 )}
//               </div>

//               {/* 3. O'ng taraf: Narx va Counter */}
//               <div style={{ 
//                 display: 'flex', 
//                 flexDirection: 'column', 
//                 alignItems: 'flex-end', 
//                 justifyContent: 'space-between',
//                 flexShrink: 0 
//               }}>
//                 <Typography style={{
//                   fontSize: 17,
//                   fontWeight: 900,
//                   color: '#007855',
//                   whiteSpace: 'nowrap',
//                 }}>
//                   {numberToPrice(
//                     (item?.dprice
//                       ? parseFloat(item.dprice)
//                       : item?.price?.deliveryPrice || item?.price?.salePrice || 0
//                     ) * item.quantity
//                   )}
//                 </Typography>
//                 <Counter data={item} />
//               </div>

//             </div>
//           </div>
//         ))}
//       </Box>
//     </CardWrapper>
//   )
// }









// import { Typography } from '@mui/material'
// import { Box } from '@mui/system'
// import Image from 'next/image'
// import React from 'react'
// import { shallowEqual, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import CardWrapper from '../CardWrapper/CardWrapper'
// import Counter from '../Counter/Counter'
// import cls from './OrderProducts.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // --- Modifikatlar ro'yxati komponenti ---
// const ModifiersList = ({ mods }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div style={{
//       marginTop: 8,
//       padding: '8px 12px',
//       background: 'linear-gradient(135deg, #f0faf6 0%, #e6f7f0 100%)',
//       borderRadius: 12,
//       borderLeft: '3px solid #007855',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: 4,
//     }}>
//       <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
//         <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
//           <circle cx="6" cy="6" r="5.5" fill="#007855" />
//           <path d="M3.5 6l1.8 1.8L8.5 4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//         <span style={{ fontSize: 9, fontWeight: 700, color: '#007855', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
//           Tanlangan
//         </span>
//       </div>

//       <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4px' }}>
//         {mods.map((mod, idx) => (
//           <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 5 }}>
//             <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#007855', flexShrink: 0, marginTop: 6 }} />
//             <div style={{ flex: 1 }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                 <span style={{ fontSize: 12, color: '#222', fontWeight: 500 }}>
//                   {mod.name} {mod.qty > 1 && <b style={{color: '#007855'}}>×{mod.qty}</b>}
//                 </span>
//                 {mod.price > 0 && (
//                   <span style={{ fontSize: 11, color: '#007855', fontWeight: 600 }}>
//                     +{numberToPrice(mod.price * (mod.qty || 1))}
//                   </span>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default function OrderProducts() {
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)

//   const regularItems = cartItems.filter(i => i.type !== 'modifier')

//   return (
//     <CardWrapper mt={2} id='orderProducts'>
//       <Box display='flex' justifyContent='space-between' mb={3}>
//         <Typography variant='h1' color='black'>
//           {menu[locale].yourOrder}
//         </Typography>
//       </Box>

//       <Box>
//         {regularItems.map((item) => (
//           <div
//             key={item.id}
//             style={{
//               background: '#fff',
//               borderRadius: 16,
//               border: '1.5px solid #f0f0f0',
//               padding: '16px',
//               marginBottom: 16,
//               boxShadow: '0 2px 10px rgba(0,120,85,0.04)',
//               display: 'flex',
//               gap: 16,
//               minHeight: 120 // Markazlashish yaxshi ko'rinishi uchun
//             }}
//           >
//             {/* 1. Rasm - Vertikal markazda */}
//             <div style={{
//               width: 85,
//               height: 85,
//               borderRadius: 12,
//               background: '#f8fffe',
//               display: 'flex', 
//               alignItems: 'center', 
//               justifyContent: 'center',
//               flexShrink: 0,
//               overflow: 'hidden',
//               border: '1px solid #f0f0f0',
//               alignSelf: 'center' // Rasmni vertikal o'rtaga tushiradi
//             }}>
//               <Image
//                 loader={() => dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                 src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                 alt={item.title}
//                 width={80}
//                 height={80}
//                 objectFit='contain'
//                 unoptimized
//               />
//             </div>

//             {/* 2. Markaziy qism: Nom va Modifikatorlar */}
//             <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
//               <Typography style={{
//                 fontSize: 18,
//                 fontWeight: 800,
//                 color: '#007855',
//                 lineHeight: 1.2,
//                 marginBottom: 4,
//               }}>
//                 {item.title}
//               </Typography>

//               {item.selectedModsList?.length > 0 ? (
//                 <ModifiersList mods={item.selectedModsList} />
//               ) : (
//                 (item.desc || item.description) && (
//                   <Typography style={{
//                     fontSize: 13,
//                     color: '#888',
//                     lineHeight: 1.4,
//                     display: '-webkit-box',
//                     WebkitLineClamp: 2,
//                     WebkitBoxOrient: 'vertical',
//                     overflow: 'hidden',
//                   }}
//                     dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                   />
//                 )
//               )}
//             </div>

//             {/* 3. O'ng taraf: Narx (tepada) va Counter (pastda) */}
//             <div style={{ 
//               display: 'flex', 
//               flexDirection: 'column', 
//               alignItems: 'flex-end', 
//               justifyContent: 'space-between', // Narxni tepaga, counterni pastga itaradi
//               flexShrink: 0,
//               padding: '4px 0'
//             }}>
//               <Typography style={{
//                 fontSize: 18,
//                 fontWeight: 900,
//                 color: '#222', // Narx ko'rinishi uchun biroz quyuqroq
//                 whiteSpace: 'nowrap',
//               }}>
//                 {numberToPrice(
//                   (item?.dprice
//                     ? parseFloat(item.dprice)
//                     : item?.price?.deliveryPrice || item?.price?.salePrice || 0
//                   ) * item.quantity
//                 )}
//               </Typography>
              
//               <Box style={{ marginTop: 'auto' }}>
//                 <Counter data={item} />
//               </Box>
//             </div>

//           </div>
//         ))}
//       </Box>
//     </CardWrapper>
//   )
// }






import { Typography } from '@mui/material'
import { Box } from '@mui/system'
import Image from 'next/image'
import React from 'react'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { numberToPrice } from '../../utils/numberToPrice'
import CardWrapper from '../CardWrapper/CardWrapper'
import cls from './OrderProducts.module.scss'
import { menu } from '../../mock/menu'
import { useRouter } from 'next/router'
import dynamicImageLink from '../../utils/dynamicImageLink'
import {
  addToCartAction,
  reduceCartItemQuantityAction,
  removeFromCartAction,
} from '../../store/actions/cartActions/cartActions'

// ─── Modifikatorlar ro'yxati ──────────────────────────────────────────────────
const ModifiersList = ({ mods }) => {
  if (!mods || mods.length === 0) return null
  return (
    <div style={{
      marginTop: 8,
      padding: '8px 12px',
      background: 'linear-gradient(135deg, #f0faf6 0%, #e6f7f0 100%)',
      borderRadius: 12,
      borderLeft: '3px solid #007855',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 2 }}>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="5.5" fill="#007855" />
          <path d="M3.5 6l1.8 1.8L8.5 4" stroke="#fff" strokeWidth="1.4"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{
          fontSize: 9, fontWeight: 700, color: '#007855',
          textTransform: 'uppercase', letterSpacing: '0.5px',
        }}>
          Tanlangan
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4px' }}>
        {mods.map((mod, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 5 }}>
            <span style={{
              width: 4, height: 4, borderRadius: '50%',
              background: '#007855', flexShrink: 0, marginTop: 6,
            }} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: '#222', fontWeight: 500 }}>
                  {mod.name}{' '}
                  {mod.qty > 1 && <b style={{ color: '#007855' }}>×{mod.qty}</b>}
                </span>
                {mod.price > 0 && (
                  <span style={{ fontSize: 11, color: '#007855', fontWeight: 600 }}>
                    +{numberToPrice(mod.price * (mod.qty || 1))}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Inline counter — minus 1 da o'chiradi ────────────────────────────────────
const InlineCounter = ({ item }) => {
  const dispatch = useDispatch()

  const handleSubtract = (e) => {
    e.stopPropagation()
    if (item.quantity === 1) {
      // ✅ 1 ta qolgan — o'chirib yuborish
      dispatch(removeFromCartAction(item))
    } else {
      dispatch(reduceCartItemQuantityAction(item))
    }
  }

  const handleAdd = (e) => {
    e.stopPropagation()
    dispatch(addToCartAction(item))
  }

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      border: '2px solid #007855',
      borderRadius: 25,
      padding: '3px 6px',
      background: '#fff',
      gap: 0,
    }}>
      {/* Minus */}
      <button
        type="button"
        onClick={handleSubtract}
        style={{
          width: 28, height: 28, borderRadius: '50%',
          border: 'none', background: 'transparent',
          cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          color: '#007855', flexShrink: 0,
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#e8f7f1'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        {item.quantity === 1 ? (
          // 1 ta qolsa — trash icon
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M3 6H21" stroke="#e53935" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 6V4H16V6" stroke="#e53935" strokeWidth="2" strokeLinecap="round" />
            <path d="M19 6L18 20C18 21.1 17.1 22 16 22H8C6.9 22 6 21.1 6 20L5 6"
              stroke="#e53935" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </button>

      {/* Miqdor */}
      <Typography sx={{
        fontSize: 15,
        fontWeight: 800,
        color: '#007855',
        px: '10px',
        minWidth: 24,
        textAlign: 'center',
        userSelect: 'none',
      }}>
        {item.quantity}
      </Typography>

      {/* Plus */}
      <button
        type="button"
        onClick={handleAdd}
        style={{
          width: 28, height: 28, borderRadius: '50%',
          border: 'none', background: 'transparent',
          cursor: 'pointer', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          color: '#007855', flexShrink: 0,
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = '#e8f7f1'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 3V11M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

// ─── Asosiy komponent ─────────────────────────────────────────────────────────
export default function OrderProducts() {
  const { locale } = useRouter()
  const { cartItems } = useSelector((state) => state.cart, shallowEqual)

  // ✅ Faqat modifier bo'lmagan elementlar
  const regularItems = cartItems.filter((i) => i.type !== 'modifier')

  // ✅ Mahsulot narxini hisoblash (1 ta uchun)
  const getUnitPrice = (item) => {
    if (item?.dprice) return parseFloat(item.dprice)
    return item?.price?.deliveryPrice || item?.price?.salePrice || 0
  }

  return (
    <CardWrapper mt={2} id="orderProducts">
      <Box display="flex" justifyContent="space-between" mb={3}>
        <Typography variant="h1" color="black">
          {menu[locale].yourOrder}
        </Typography>
      </Box>

      <Box>
        {regularItems.map((item) => (
          <div
            key={item.id}
            style={{
              background: '#fff',
              borderRadius: 16,
              border: '1.5px solid #f0f0f0',
              padding: '16px',
              marginBottom: 16,
              boxShadow: '0 2px 10px rgba(0,120,85,0.04)',
              display: 'flex',
              gap: 16,
              minHeight: 100,
            }}
          >
            {/* Rasm */}
            <div style={{
              width: 85, height: 85,
              borderRadius: 12,
              background: '#f8fffe',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, overflow: 'hidden',
              border: '1px solid #f0f0f0',
              alignSelf: 'center',
            }}>
              <Image
                loader={() => dynamicImageLink(item.dlvimg || item.deliveryImage)}
                src={dynamicImageLink(item.dlvimg || item.deliveryImage)}
                alt={item.title}
                width={80} height={80}
                objectFit="contain"
                unoptimized
              />
            </div>

            {/* Nomi va modifikatorlar */}
            <div style={{
              flex: 1, minWidth: 0,
              display: 'flex', flexDirection: 'column', justifyContent: 'center',
            }}>
              <Typography style={{
                fontSize: 16, fontWeight: 800,
                color: '#007855', lineHeight: 1.2, marginBottom: 4,
              }}>
                {item.title}
              </Typography>

              {item.selectedModsList?.length > 0 ? (
                <ModifiersList mods={item.selectedModsList} />
              ) : (
                (item.desc || item.description) && (
                  <Typography style={{
                    fontSize: 13, color: '#888', lineHeight: 1.4,
                    display: '-webkit-box',
                    WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                    dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
                  />
                )
              )}
            </div>

            {/* Narx + Counter */}
            <div style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'flex-end', justifyContent: 'space-between',
              flexShrink: 0, padding: '4px 0', minWidth: 100,
            }}>
              {/* ✅ Jami narx = birlik narxi × miqdor */}
              <Typography style={{
                fontSize: 16, fontWeight: 900,
                color: '#111', whiteSpace: 'nowrap',
              }}>
                {numberToPrice(getUnitPrice(item) * item.quantity)}
              </Typography>

              {/* ✅ Yangi InlineCounter — 1 da trash icon ko'rsatadi */}
              <Box style={{ marginTop: 'auto' }}>
                <InlineCounter item={item} />
              </Box>
            </div>
          </div>
        ))}
      </Box>
    </CardWrapper>
  )
}