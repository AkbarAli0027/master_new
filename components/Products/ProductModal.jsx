// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart)

//   const isSpecialCategory = useMemo(() => {
//     // modifier_groups mavjud bo'lsa — bu combo/set mahsulot
//     if (item?.modifier_groups?.length > 0) return true
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   }, [item])

//   // modifier_groups dan itemlarni olish + allProducts dan rasm qidirish
//   const comboModifiers = useMemo(() => {
//     if (!isSpecialCategory) return []
//     const items = item?.modifier_groups?.[0]?.items || []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return items.map(mod => {
//       // allProducts dan shu nomli mahsulotni topib rasmini olamiz
//       const matched = flatFoods.find(f =>
//         f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//         f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//         mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//       )
//       return {
//         id: mod.itemId,
//         title: mod.name,
//         dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//         dprice: '0000',
//         type: 'modifier',
//         price: { deliveryPrice: 0, salePrice: 0 },
//       }
//     })
//   }, [item, isSpecialCategory, allProducts])



//   const cartItem = cartItems?.find((data) => data.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((food) => food.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     comboModifiers.forEach(mod => dispatch(addToCartAction(mod)))
//   }

//   // Modifier kartochkasi
//   // — Tanlangan: + - counter ko'rinadi
//   // — Tanlanmagan: bo'sh radio doira ko'rinadi, bosib tanlash mumkin
//   const ModifierCard = ({ product }) => (
//     <Box
//       style={{
//         cursor: 'default',
//         userSelect: 'none',
//         pointerEvents: 'none',
//         display: 'flex',
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: '10px 14px',
//         borderRadius: 14,
//         border: '1.5px solid #c8ece1',
//         backgroundColor: '#f0faf6',
//         gap: 12,
//         minWidth: 0,
//       }}
//     >

//       <div style={{ width: 48, height: 48, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 4 }}>
//         {product?.dlvimg ? (
//           <Image
//             loader={() => dynamicImageLink(product.dlvimg)}
//             src={dynamicImageLink(product.dlvimg)}
//             alt={product.title}
//             width={48}
//             height={48}
//             unoptimized
//             style={{ objectFit: 'contain' }}
//           />
//         ) : (
//           <span style={{ fontSize: 26 }}>🍽️</span>
//         )}
//       </div>
//       <Typography style={{
//         fontSize: 13,
//         fontWeight: 600,
//         textAlign: 'left',
//         color: '#007855',
//         lineHeight: 1.3,
//         margin: 0,
//         wordBreak: 'break-word',
//         flex: 1,
//       }}>
//         {product.title}
//       </Typography>
//     </Box>
//   )

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* CHAP — Rasm */}
//       <Box className={cls.modalLeftSticky}>
//         <Image
//           loader={() => dynamicImageLink(item?.dlvimg)}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           width={400}
//           height={350}
//           unoptimized
//         />
//       </Box>

//       {/* O'NG — Scroll kontent */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         {/* Narx va tugma */}
//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>
//             {item?.dprice ? numberToPrice(item.dprice.slice(0, -3)) : ''}
//           </Typography>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={handleAddComboToCart}>
//                 {btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )
//           ) : (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 {btnText[locale]?.addToCart}
//               </button>
//             )
//           )}
//         </Box>

//         {/* MODIFIKATORLAR — modifier_groups dan */}
//         {isSpecialCategory && comboModifiers.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             <Box className={cls.modSection}>
//               <Typography className={cls.modHeading} style={{ marginBottom: 10 }}>Qo'shimchalar</Typography>
//               <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
//                 {comboModifiers.map(mod => (
//                   <ModifierCard
//                     key={mod.id}
//                     product={mod}
//                   />
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         )}

//         {/* TAVSIYALAR */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>Sizga tavsiya etamiz</Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <Image
//                         loader={() => dynamicImageLink(recom?.dlvimg)}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title} width={100} height={85} unoptimized
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button className={cls.recomAddBtn} onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }
































// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart)

//   const isSpecialCategory = useMemo(() => {
//     // modifier_groups mavjud bo'lsa — bu combo/set mahsulot
//     if (item?.modifier_groups?.length > 0) return true
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   }, [item])

//   // modifier_groups dan itemlarni olish + allProducts dan rasm qidirish
//   const comboModifiers = useMemo(() => {
//     if (!isSpecialCategory) return []
//     const items = item?.modifier_groups?.[0]?.items || []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return items.map(mod => {
//       // allProducts dan shu nomli mahsulotni topib rasmini olamiz
//       const matched = flatFoods.find(f =>
//         f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//         f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//         mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//       )
//       return {
//         id: mod.itemId,
//         title: mod.name,
//         dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//         dprice: '0000',
//         type: 'modifier',
//         price: { deliveryPrice: 0, salePrice: 0 },
//       }
//     })
//   }, [item, isSpecialCategory, allProducts])



//   const cartItem = cartItems?.find((data) => data.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((food) => food.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     comboModifiers.forEach(mod => dispatch(addToCartAction(mod)))
//   }

//   // Modifier kartochkasi
//   // — Tanlangan: + - counter ko'rinadi
//   // — Tanlanmagan: bo'sh radio doira ko'rinadi, bosib tanlash mumkin
//   const ModifierCard = ({ product }) => (
//     <Box
//       style={{
//         cursor: 'default',
//         userSelect: 'none',
//         pointerEvents: 'none',
//         display: 'flex',
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: '10px 14px',
//         borderRadius: 14,
//         border: '1.5px solid #007855',
//         backgroundColor: '#f0faf6',
//         gap: 12,
//         minWidth: 0,
//         position: 'relative',
//       }}
//     >
//       {/* Galochka — yuqori o'ng burchak */}
//       <div style={{
//         position: 'absolute',
//         top: 6,
//         right: 6,
//         width: 18,
//         height: 18,
//         borderRadius: '50%',
//         backgroundColor: '#007855',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         flexShrink: 0,
//       }}>
//         <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//           <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
//         </svg>
//       </div>

//       <div style={{ width: 48, height: 48, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 4 }}>
//         {product?.dlvimg ? (
//           <Image
//             loader={() => dynamicImageLink(product.dlvimg)}
//             src={dynamicImageLink(product.dlvimg)}
//             alt={product.title}
//             width={48}
//             height={48}
//             unoptimized
//             style={{ objectFit: 'contain' }}
//           />
//         ) : (
//           <span style={{ fontSize: 26 }}>🍽️</span>
//         )}
//       </div>
//       <Typography style={{
//         fontSize: 13,
//         fontWeight: 600,
//         textAlign: 'left',
//         color: '#007855',
//         lineHeight: 1.3,
//         margin: 0,
//         wordBreak: 'break-word',
//         flex: 1,
//       }}>
//         {product.title}
//       </Typography>
//     </Box>
//   )

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* CHAP — Rasm */}
//       <Box className={cls.modalLeftSticky}>
//         <Image
//           loader={() => dynamicImageLink(item?.dlvimg)}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           width={400}
//           height={350}
//           unoptimized
//         />
//       </Box>

//       {/* O'NG — Scroll kontent */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         {/* Narx va tugma */}
//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>
//             {item?.dprice ? numberToPrice(item.dprice.slice(0, -3)) : ''}
//           </Typography>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={handleAddComboToCart}>
//                 {btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )
//           ) : (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 {btnText[locale]?.addToCart}
//               </button>
//             )
//           )}
//         </Box>

//         {/* MODIFIKATORLAR — modifier_groups dan */}
//         {isSpecialCategory && comboModifiers.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             <Box className={cls.modSection}>
//               <Typography className={cls.modHeading} style={{ marginBottom: 10 }}>Qo'shimchalar</Typography>
//               <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
//                 {comboModifiers.map(mod => (
//                   <ModifierCard
//                     key={mod.id}
//                     product={mod}
//                   />
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         )}

//         {/* TAVSIYALAR */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>Sizga tavsiya etamiz</Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <Image
//                         loader={() => dynamicImageLink(recom?.dlvimg)}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title} width={100} height={85} unoptimized
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button className={cls.recomAddBtn} onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }























// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart)

//   const isSpecialCategory = useMemo(() => {
//     // modifier_groups mavjud bo'lsa — bu combo/set mahsulot
//     if (item?.modifier_groups?.length > 0) return true
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||a
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   }, [item])

//   // modifier_groups dan itemlarni olish + allProducts dan rasm qidirish
//   const comboModifiers = useMemo(() => {
//     if (!isSpecialCategory) return []
//     const items = item?.modifier_groups?.[0]?.items || []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return items.map(mod => {
//       // allProducts dan shu nomli mahsulotni topib rasmini olamiz
//       const matched = flatFoods.find(f =>
//         f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//         f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//         mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//       )
//       return {
//         id: mod.itemId,
//         title: mod.name,
//         dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//         dprice: '0000',
//         type: 'modifier',
//         price: { deliveryPrice: 0, salePrice: 0 },
//       }
//     })
//   }, [item, isSpecialCategory, allProducts])



//   const cartItem = cartItems?.find((data) => data.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((food) => food.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     // parentId — qaysi asosiy mahsulotga tegishli ekanini belgilaymiz
//     comboModifiers.forEach(mod => dispatch(addToCartAction({ ...mod, parentId: item.id })))
//   }


//   // BETA TEST KOD
//   const handleAdd = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     comboModifiers.forEach(mod => dispatch(addToCartAction({ ...mod, parentId: item.id})))
//   }

//   // Modifier kartochkasi
//   // — Tanlangan: + - counter ko'rinadi
//   // — Tanlanmagan: bo'sh radio doira ko'rinadi, bosib tanlash mumkin
//   const ModifierCard = ({ product }) => (
//     <Box
//       style={{
//         cursor: 'default',
//         userSelect: 'none',
//         pointerEvents: 'none',
//         display: 'flex',
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: '10px 14px',
//         borderRadius: 14,
//         border: '1.5px solid #007855',
//         backgroundColor: '#f0faf6',
//         gap: 12,
//         minWidth: 0,
//         position: 'relative',
//       }}
//     >
//       {/* Galochka — yuqori o'ng burchak */}
//       <div style={{
//         position: 'absolute',
//         top: 6,
//         right: 6,
//         width: 18,
//         height: 18,
//         borderRadius: '50%',
//         backgroundColor: '#007855',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         flexShrink: 0,
//       }}>
//         <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//           <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//       </div>

//       <div style={{ width: 48, height: 48, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 10, padding: 4 }}>
//         {product?.dlvimg ? (
//           <Image
//             loader={() => dynamicImageLink(product.dlvimg)}
//             src={dynamicImageLink(product.dlvimg)}
//             alt={product.title}
//             width={48}
//             height={48}
//             unoptimized
//             style={{ objectFit: 'contain' }}
//           />
//         ) : (
//           <span style={{ fontSize: 26 }}>🍽️</span>
//         )}
//       </div>
//       <Typography style={{
//         fontSize: 13,
//         fontWeight: 600,
//         textAlign: 'left',
//         color: '#007855',
//         lineHeight: 1.3,
//         margin: 0,
//         wordBreak: 'break-word',
//         flex: 1,
//       }}>
//         {product.title}
//       </Typography>
//     </Box>
//   )

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* CHAP — Rasm */}
//       <Box className={cls.modalLeftSticky}>
//         <Image
//           loader={() => dynamicImageLink(item?.dlvimg)}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           width={400}
//           height={350}
//           unoptimized
//         />
//       </Box>

//       {/* O'NG — Scroll kontent */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         {/* Narx va tugma */}
//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>
//             {item?.dprice ? numberToPrice(item.dprice.slice(0, -3)) : ''}
//           </Typography>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={handleAddComboToCart}>
//                 {btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )
//           ) : (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 {btnText[locale]?.addToCart}
//               </button>
//             )
//           )}
//         </Box>

//         {/* MODIFIKATORLAR — modifier_groups dan */}
//         {isSpecialCategory && comboModifiers.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             <Box className={cls.modSection}>
//               <Typography className={cls.modHeading} style={{ marginBottom: 10 }}>Qo'shimchalar</Typography>
//               <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
//                 {comboModifiers.map(mod => (
//                   <ModifierCard
//                     key={mod.id}
//                     product={mod}
//                   />
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         )}

//         {/* TAVSIYALAR */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>Sizga tavsiya etamiz</Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <Image
//                         loader={() => dynamicImageLink(recom?.dlvimg)}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title} width={100} height={85} unoptimized
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button className={cls.recomAddBtn} onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }
























// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart)

//   const isSpecialCategory = useMemo(() => {
//     if (item?.modifier_groups?.length > 0) return true
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') ||
//       title.includes('combo') ||
//       title.includes('set') ||
//       title.includes('juftlik') ||
//       catName.includes('combo') ||
//       catName.includes('kombo') ||
//       catName.includes('set') ||
//       catName.includes('juftlik')
//     )
//   }, [item])

//   const comboModifiers = useMemo(() => {
//     if (!isSpecialCategory) return []
//     const items = item?.modifier_groups?.[0]?.items || []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return items.map((mod) => {
//       const matched = flatFoods.find(
//         (f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//       )
//       return {
//         id: mod.itemId,
//         title: mod.name,
//         dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//         dprice: '0000',
//         type: 'modifier',
//         price: { deliveryPrice: 0, salePrice: 0 },
//       }
//     })
//   }, [item, isSpecialCategory, allProducts])

//   const cartItem = cartItems?.find((data) => data.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((food) => food.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     comboModifiers.forEach((mod) =>
//       dispatch(addToCartAction({ ...mod, parentId: item.id }))
//     )
//   }

//   const ModifierCard = ({ product }) => (
//     <Box
//       style={{
//         cursor: 'default',
//         userSelect: 'none',
//         pointerEvents: 'none',
//         display: 'flex',
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: '10px 14px',
//         borderRadius: 14,
//         border: '1.5px solid #007855',
//         backgroundColor: '#f0faf6',
//         gap: 12,
//         minWidth: 0,
//         position: 'relative',
//       }}
//     >
//       <div
//         style={{
//           position: 'absolute',
//           top: 6,
//           right: 6,
//           width: 18,
//           height: 18,
//           borderRadius: '50%',
//           backgroundColor: '#007855',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           flexShrink: 0,
//         }}
//       >
//         <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//           <path
//             d="M1 4L3.5 6.5L9 1"
//             stroke="white"
//             strokeWidth="1.8"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       </div>

//       <div
//         style={{
//           width: 48,
//           height: 48,
//           flexShrink: 0,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           backgroundColor: '#fff',
//           borderRadius: 10,
//           padding: 4,
//         }}
//       >
//         {product?.dlvimg ? (
//           <Image
//             loader={() => dynamicImageLink(product.dlvimg)}
//             src={dynamicImageLink(product.dlvimg)}
//             alt={product.title}
//             width={48}
//             height={48}
//             unoptimized
//             style={{ objectFit: 'contain' }}
//           />
//         ) : (
//           <span style={{ fontSize: 26 }}>🍽️</span>
//         )}
//       </div>

//       <Typography
//         style={{
//           fontSize: 13,
//           fontWeight: 600,
//           textAlign: 'left',
//           color: '#007855',
//           lineHeight: 1.3,
//           margin: 0,
//           wordBreak: 'break-word',
//           flex: 1,
//         }}
//       >
//         {product.title}
//       </Typography>
//     </Box>
//   )

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* CHAP — Rasm */}
//       <Box className={cls.modalLeftSticky}>
//         <Image
//           loader={() => dynamicImageLink(item?.dlvimg)}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           width={400}
//           height={350}
//           unoptimized
//         />
//       </Box>

//       {/* O'NG — Scroll kontent */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>

//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* Narx va tugma */}
//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>
//             {item?.dprice ? numberToPrice(item.dprice.slice(0, -3)) : ''}
//           </Typography>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton
//                   onClick={(e) =>
//                     cartItem.quantity === 1
//                       ? handleAction(e, removeFromCartAction, item)
//                       : handleAction(e, reduceCartItemQuantityAction, item)
//                   }
//                 >
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={handleAddComboToCart}>
//                 {btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton
//                 onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }
//               >
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button
//               className={cls.productButton}
//               onClick={(e) => handleAction(e, addToCartAction, item)}
//             >
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* MODIFIKATORLAR */}
//         {isSpecialCategory && comboModifiers.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             <Box className={cls.modSection}>
//               <Typography className={cls.modHeading} style={{ marginBottom: 10 }}>
//                 Qo'shimchalar
//               </Typography>
//               <Box
//                 style={{
//                   display: 'grid',
//                   gridTemplateColumns: 'repeat(2, 1fr)',
//                   gap: 10,
//                 }}
//               >
//                 {comboModifiers.map((mod) => (
//                   <ModifierCard key={mod.id} product={mod} />
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         )}

//         {/* TAVSIYALAR */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <Image
//                         loader={() => dynamicImageLink(recom?.dlvimg)}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         width={100}
//                         height={85}
//                         unoptimized
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>
//                       {recom.title}
//                     </Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton
//                           size="small"
//                           onClick={(e) =>
//                             inCart.quantity === 1
//                               ? handleAction(e, removeFromCartAction, recom)
//                               : handleAction(e, reduceCartItemQuantityAction, recom)
//                           }
//                         >
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton
//                           size="small"
//                           onClick={(e) => handleAction(e, addToCartAction, recom)}
//                         >
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAction(e, addToCartAction, recom)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }


















// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ✅ Modal ichidagi rasm savatga uchadi
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return

//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()

//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position: fixed;
//     z-index: 99999;
//     pointer-events: none;
//     border-radius: 50%;
//     object-fit: contain;
//     background: #fff;
//     box-shadow: 0 4px 20px rgba(0,0,0,0.2);
//     width: ${imgRect.width}px;
//     height: ${imgRect.height}px;
//     top: ${imgRect.top}px;
//     left: ${imgRect.left}px;
//     opacity: 1;
//     transition: none;
//   `
//   document.body.appendChild(clone)

//   requestAnimationFrame(() => {
//     requestAnimationFrame(() => {
//       const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//       const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//       clone.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.6s ease'
//       clone.style.transform = `translate(${toX}px, ${toY}px) scale(0.12)`
//       clone.style.opacity = '0'
//     })
//   })

//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((state) => state.cart)
//   const mainImgRef = useRef(null)

//   const isSpecialCategory = useMemo(() => {
//     if (item?.modifier_groups?.length > 0) return true
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   }, [item])

//   const comboModifiers = useMemo(() => {
//     if (!isSpecialCategory) return []
//     const items = item?.modifier_groups?.[0]?.items || []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []
//     return items.map((mod) => {
//       const matched = flatFoods.find(
//         (f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//       )
//       return {
//         id: mod.itemId,
//         title: mod.name,
//         dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//         dprice: '0000',
//         type: 'modifier',
//         price: { deliveryPrice: 0, salePrice: 0 },
//       }
//     })
//   }, [item, isSpecialCategory, allProducts])

//   const cartItem = cartItems?.find((data) => data.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((food) => food.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ✅ Combo qo'shish + animatsiya
//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     comboModifiers.forEach((mod) =>
//       dispatch(addToCartAction({ ...mod, parentId: item.id }))
//     )
//     flyToCart(mainImgRef.current)
//   }

//   // ✅ Oddiy mahsulot + animatsiya
//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   // ✅ Tavsiya mahsulot + animatsiya (o'z rasmi bilan uchadi)
//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const ModifierCard = ({ product }) => (
//     <Box
//       style={{
//         cursor: 'default',
//         userSelect: 'none',
//         pointerEvents: 'none',
//         display: 'flex',
//         flexDirection: 'row',
//         alignItems: 'center',
//         padding: '10px 14px',
//         borderRadius: 14,
//         border: '1.5px solid #007855',
//         backgroundColor: '#f0faf6',
//         gap: 12,
//         minWidth: 0,
//         position: 'relative',
//       }}
//     >
//       <div style={{
//         position: 'absolute', top: 6, right: 6,
//         width: 18, height: 18, borderRadius: '50%',
//         backgroundColor: '#007855', display: 'flex',
//         alignItems: 'center', justifyContent: 'center', flexShrink: 0,
//       }}>
//         <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//           <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//         </svg>
//       </div>
//       <div style={{
//         width: 48, height: 48, flexShrink: 0, display: 'flex',
//         alignItems: 'center', justifyContent: 'center',
//         backgroundColor: '#fff', borderRadius: 10, padding: 4,
//       }}>
//         {product?.dlvimg ? (
//           <Image
//             loader={() => dynamicImageLink(product.dlvimg)}
//             src={dynamicImageLink(product.dlvimg)}
//             alt={product.title}
//             width={48} height={48} unoptimized
//             style={{ objectFit: 'contain' }}
//           />
//         ) : (
//           <span style={{ fontSize: 26 }}>🍽️</span>
//         )}
//       </div>
//       <Typography style={{
//         fontSize: 13, fontWeight: 600, textAlign: 'left',
//         color: '#007855', lineHeight: 1.3, margin: 0,
//         wordBreak: 'break-word', flex: 1,
//       }}>
//         {product.title}
//       </Typography>
//     </Box>
//   )

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* CHAP — Rasm */}
//       <Box className={cls.modalLeftSticky}>
//         {/* ✅ ref orqali rasmni animatsiyada ishlatamiz */}
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* O'NG — Scroll kontent */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>

//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* Narx va tugma */}
//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>
//             {item?.dprice ? numberToPrice(item.dprice.slice(0, -3)) : ''}
//           </Typography>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button className={cls.productButton} onClick={handleAddComboToCart}>
//                 {btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* MODIFIKATORLAR */}
//         {isSpecialCategory && comboModifiers.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             <Box className={cls.modSection}>
//               <Typography className={cls.modHeading} style={{ marginBottom: 10 }}>
//                 Qo'shimchalar
//               </Typography>
//               <Box style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
//                 {comboModifiers.map((mod) => (
//                   <ModifierCard key={mod.id} product={mod} />
//                 ))}
//               </Box>
//             </Box>
//           </Box>
//         )}

//         {/* TAVSIYALAR */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 // ✅ Har bir tavsiya rasmi uchun ref
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }













// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   const isSpecialCategory = useMemo(() => {
//     if (item?.modifier_groups?.length > 0) return true
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   }, [item])

//   // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       // Guruh darajasidagi cheklovlar
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         // Item darajasidagi cheklovlar
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         // allProducts dan rasmni topish
//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,       // so'mda (masalan 3000.00)
//           itemMin,               // bu itemdan minimum nechta kerak
//           itemMax,               // bu itemdan maximum nechta bo'ladi
//           itemFree,              // bepul miqdor
//           itemDefault,           // default tanlangan miqdor
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,   // guruhdan jami minimum
//         groupMax,   // guruhdan jami maximum
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
//   // Biz defolt holatda hech narsani tanlamaymiz (foydalanuvchi o'zi tanlaydi)
//   // Lekin byDefault > 0 bo'lgan itemlarni esda tutish uchun:
//   const defaultSelections = useMemo(() => {
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           // Biz uni defolt TANLASH EMAS, faqat ma'lumot uchun saqlaymiz
//           // Agar defolt tanlash kerak bo'lsa, quyidagi satrni ochish mumkin:
//           // result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups])

//   // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           // Har item o'z bepul kvotasiga ega
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           // Guruh umumiy bepul kvotasidan hisoblaymiz
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ─── Barcha majburiy shartlar bajarilganmi? ───────────────────────────────
//   const isComboReady = useMemo(() => {
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         // Har item o'z minQuantity siga ega
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         // Guruh darajasida minimum
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount])

//   // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//       if (currentQty > 0) {
//         // Bekor qilish
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         // Tanlash
//         if (groupMax === 1) {
//           // Radio — eskisini olib tashla
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         } else if (totalInGroup < groupMax && itemMax > 0) {
//           return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       if (delta > 0) {
//         if (itemMax > 0 && newQty > itemMax) return prev
//         if (groupMax > 1 && totalInGroup >= groupMax) return prev
//       }
//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [])

//   // ─── Cart ─────────────────────────────────────────────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const totalInGroup = getGroupCount(group.sku)
//     const canAdd = group.groupMax === 1
//       ? true
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     // Radio (1 ta tanlov) yoki counter (ko'p tanlov)
//     const isRadio = group.groupMax === 1

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => isRadio
//           ? handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//           : (!isSelected && canAdd)
//             ? handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//             : undefined
//         }
//       >
//         {/* Rasm */}
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         {/* Info */}
//         <Box className={cls.modCardInfo}>
//           <Typography className={cls.modCardTitle}>{mod.name}</Typography>
//           {mod.itemMin > 0 && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}
//           {mod.price > 0 ? (
//             <Typography className={cls.modCardPrice}>
//               +{numberToPrice(String(Math.round(mod.price)).slice(0, -3))} so'm
//             </Typography>
//           ) : (
//             <Typography className={cls.modCardFree}>Bepul</Typography>
//           )}
//         </Box>

//         {/* Radio yoki Counter */}
//         {isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const selected = getGroupCount(group.sku)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? `✓ Tanlandi`
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm qotib turadi ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {numberToPrice(String(Math.round(totalPrice)).slice(0, -3))} so'm
//             </Typography>
//             {extraPrice > 0 && (
//               <Typography className={cls.modalPriceExtra}>
//                 Asosiy: {numberToPrice(String(Math.round(basePrice)).slice(0, -3))} +{' '}
//                 {numberToPrice(String(Math.round(extraPrice)).slice(0, -3))} so'm
//               </Typography>
//             )}
//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${!isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={!isComboReady}
//               >
//                 {isComboReady ? (btnText[locale]?.addToCart || 'Savatga') : 'Tanlang...'}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi ── */}
//         {isSpecialCategory && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }













// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   // ─── isSpecialCategory — modifier_groups bo'lsa TRUE ──────────────────────
//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   // ─── Faqat "Yasa" combo uchun majburiy tanlash ────────────────────────────
//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       // Guruh darajasidagi cheklovlar
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         // Item darajasidagi cheklovlar
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         // allProducts dan rasmni topish
//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,       // so'mda (masalan 3000.00)
//           itemMin,               // bu itemdan minimum nechta kerak
//           itemMax,               // bu itemdan maximum nechta bo'ladi
//           itemFree,              // bepul miqdor
//           itemDefault,           // default tanlangan miqdor
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,   // guruhdan jami minimum
//         groupMax,   // guruhdan jami maximum
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
//   const defaultSelections = useMemo(() => {
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//         }
//       })
//     })
//     return result
//   }, [modifierGroups])

//   // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           // Har item o'z bepul kvotasiga ega
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           // Guruh umumiy bepul kvotasidan hisoblaymiz
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ─── isComboReady — faqat Yasa combo uchun tekshiriladi ──────────────────
//   const isComboReady = useMemo(() => {
//     // Yasa combo emas → har doim tayyor (tugma disabled bo'lmaydi)
//     if (!isYasaCombo) return true

//     // Yasa combo → barcha majburiy guruhlar to'ldirilganmi?
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

//   // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//       if (currentQty > 0) {
//         // Bekor qilish
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         // Tanlash
//         if (groupMax === 1) {
//           // Radio — eskisini olib tashla
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         } else if (totalInGroup < groupMax && itemMax > 0) {
//           return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       if (delta > 0) {
//         if (itemMax > 0 && newQty > itemMax) return prev
//         if (groupMax > 1 && totalInGroup >= groupMax) return prev
//       }
//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [])

//   // ─── Cart ─────────────────────────────────────────────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const totalInGroup = getGroupCount(group.sku)
//     const canAdd = group.groupMax === 1
//       ? true
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     // Radio (1 ta tanlov) yoki counter (ko'p tanlov)
//     const isRadio = group.groupMax === 1

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => isRadio
//           ? handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//           : (!isSelected && canAdd)
//             ? handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//             : undefined
//         }
//       >
//         {/* Rasm */}
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         {/* Info */}
//         <Box className={cls.modCardInfo}>
//           <Typography className={cls.modCardTitle}>{mod.name}</Typography>
//           {mod.itemMin > 0 && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}
//           {/* {mod.price > 0 ? (
//             <Typography className={cls.modCardPrice}>
//               +{numberToPrice(String(Math.round(mod.price)).slice(0, -3))}
//             </Typography>
//           ) : (
//             <Typography className={cls.modCardFree}>Bepul</Typography>
//           )} */}

//           {mod.price > 0 ? (
//             <Typography className={cls.modCardPrice}>
//               +{numberToPrice(String(Math.round(mod.price)).slice(0, -3))}
//             </Typography>
//           ) : (
//             <Typography className={cls.modCardPrice}>
//               +0 so'm
//             </Typography>
//           )}
//         </Box>

//         {/* Radio yoki Counter */}
//         {isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const selected = getGroupCount(group.sku)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? `✓ Tanlandi`
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm qotib turadi ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {numberToPrice(String(Math.round(totalPrice)).slice(0, -3))} so'm
//             </Typography>

//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={isYasaCombo && !isComboReady}
//               >
//                 {isYasaCombo && !isComboReady
//                   ? 'Tanlang...'
//                   : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo uchun ── */}
//         {isSpecialCategory && isYasaCombo && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }





// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   // ─── isSpecialCategory — modifier_groups bo'lsa TRUE ──────────────────────
//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   // ─── Faqat "Yasa" combo uchun majburiy tanlash ────────────────────────────
//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       // Guruh darajasidagi cheklovlar
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         // Item darajasidagi cheklovlar
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         // allProducts dan rasmni topish
//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,       // so'mda (masalan 3000.00)
//           itemMin,               // bu itemdan minimum nechta kerak
//           itemMax,               // bu itemdan maximum nechta bo'ladi
//           itemFree,              // bepul miqdor
//           itemDefault,           // default tanlangan miqdor
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,   // guruhdan jami minimum
//         groupMax,   // guruhdan jami maximum
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
//   const defaultSelections = useMemo(() => {
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//         }
//       })
//     })
//     return result
//   }, [modifierGroups])

//   // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           // Har item o'z bepul kvotasiga ega
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           // Guruh umumiy bepul kvotasidan hisoblaymiz
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ─── isComboReady — faqat Yasa combo uchun tekshiriladi ──────────────────
//   const isComboReady = useMemo(() => {
//     // Yasa combo emas → har doim tayyor (tugma disabled bo'lmaydi)
//     if (!isYasaCombo) return true

//     // Yasa combo → barcha majburiy guruhlar to'ldirilganmi?
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

//   // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//       if (currentQty > 0) {
//         // Bekor qilish
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         // Tanlash
//         if (groupMax === 1) {
//           // Radio — eskisini olib tashla
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         } else if (totalInGroup < groupMax && itemMax > 0) {
//           return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       if (delta > 0) {
//         if (itemMax > 0 && newQty > itemMax) return prev
//         if (groupMax > 1 && totalInGroup >= groupMax) return prev
//       }
//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [])

//   // ─── Cart ─────────────────────────────────────────────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const totalInGroup = getGroupCount(group.sku)
//     const canAdd = group.groupMax === 1
//       ? true
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     // Radio (1 ta tanlov) yoki counter (ko'p tanlov)
//     const isRadio = group.groupMax === 1

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => isRadio
//           ? handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//           : (!isSelected && canAdd)
//             ? handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//             : undefined
//         }
//       >
//         {/* Rasm */}
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         {/* Info */}
//         <Box className={cls.modCardInfo}>
//           <Typography className={cls.modCardTitle}>{mod.name}</Typography>
//           {mod.itemMin > 0 && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}
//           <Typography className={cls.modCardPrice}>
//             +{mod.price > 0 ? numberToPrice(String(Math.round(mod.price))) : '0'} 
//           </Typography>
//         </Box>

//         {/* Radio yoki Counter */}
//         {isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const selected = getGroupCount(group.sku)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? `✓ Tanlandi`
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm qotib turadi ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {numberToPrice(String(Math.round(totalPrice)))} 
//             </Typography>

//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={isYasaCombo && !isComboReady}
//               >
//                 {isYasaCombo && !isComboReady
//                   ? 'Tanlang...'
//                   : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo uchun ── */}
//         {isSpecialCategory && isYasaCombo && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice.slice(0, -3)) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }

































// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
//   // useEffect orqali default tanlovlar yuklanadi (byDefault > 0 bo'lganlar)
//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   // ─── isSpecialCategory — modifier_groups bo'lsa TRUE ──────────────────────
//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   // ─── Faqat "Yasa" combo uchun majburiy tanlash ────────────────────────────
//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       // Guruh darajasidagi cheklovlar
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         // Item darajasidagi cheklovlar
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         // allProducts dan rasmni topish
//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,       // so'mda (masalan 3000.00)
//           itemMin,               // bu itemdan minimum nechta kerak
//           itemMax,               // bu itemdan maximum nechta bo'ladi
//           itemFree,              // bepul miqdor
//           itemDefault,           // default tanlangan miqdor
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,   // guruhdan jami minimum
//         groupMax,   // guruhdan jami maximum
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
//   // Faqat Yasa combo EMAS bo'lganda avtomatik tanlanadi
//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   // ─── Item ochilganda default tanlovlarni yuklash ──────────────────────────
//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           // Har item o'z bepul kvotasiga ega
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           // Guruh umumiy bepul kvotasidan hisoblaymiz
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ─── isComboReady — faqat Yasa combo uchun tekshiriladi ──────────────────
//   const isComboReady = useMemo(() => {
//     // Yasa combo emas → har doim tayyor (tugma disabled bo'lmaydi)
//     if (!isYasaCombo) return true

//     // Yasa combo → barcha majburiy guruhlar to'ldirilganmi?
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

//   // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//       if (currentQty > 0) {
//         // Bekor qilish
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         // Tanlash
//         if (groupMax === 1) {
//           // Radio — eskisini olib tashla
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         } else if (totalInGroup < groupMax && itemMax > 0) {
//           return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       if (delta > 0) {
//         if (itemMax > 0 && newQty > itemMax) return prev
//         if (groupMax > 1 && totalInGroup >= groupMax) return prev
//       }
//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [])

//   // ─── Cart ─────────────────────────────────────────────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const totalInGroup = getGroupCount(group.sku)
//     const canAdd = group.groupMax === 1
//       ? true
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     const isRadio = group.groupMax === 1

//     // byDefault > 0 — faqat ko'rsatish, bosa/o'zgartirish mumkin emas
//     const isDefault = mod.itemDefault > 0

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return // default — bosilmaydi
//           if (isRadio) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//           else if (!isSelected && canAdd) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         {/* Rasm */}
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         {/* Info */}
//         <Box className={cls.modCardInfo}>
//           <Typography className={cls.modCardTitle}>{mod.name}</Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}
//           {!isDefault && (
//             <Typography className={cls.modCardPrice}>
//               {mod.price > 0 ? `+${numberToPrice(String(Math.round(mod.price)))}` : numberToPrice('0')}
//             </Typography>
//           )}
//         </Box>

//         {/* Default — faqat ✓ belgisi, boshqasi yo'q */}
//         {isDefault ? (
//           <div style={{
//             width: 28, height: 28, borderRadius: '50%',
//             background: '#007855', flexShrink: 0,
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//           }}>
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const selected = getGroupCount(group.sku)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? `✓ Tanlandi`
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm qotib turadi ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {numberToPrice(String(Math.round(totalPrice)))}
//             </Typography>

//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={isYasaCombo && !isComboReady}
//               >
//                 {isYasaCombo && !isComboReady
//                   ? 'Tanlang...'
//                   : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo uchun ── */}
//         {isSpecialCategory && isYasaCombo && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }










// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
//   // useEffect orqali default tanlovlar yuklanadi (byDefault > 0 bo'lganlar)
//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   // ─── isSpecialCategory — modifier_groups bo'lsa TRUE ──────────────────────
//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   // ─── Faqat "Yasa" combo uchun majburiy tanlash ────────────────────────────
//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       // Guruh darajasidagi cheklovlar
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         // Item darajasidagi cheklovlar
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         // allProducts dan rasmni topish
//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,       // so'mda (masalan 3000.00)
//           itemMin,               // bu itemdan minimum nechta kerak
//           itemMax,               // bu itemdan maximum nechta bo'ladi
//           itemFree,              // bepul miqdor
//           itemDefault,           // default tanlangan miqdor
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,   // guruhdan jami minimum
//         groupMax,   // guruhdan jami maximum
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
//   // Faqat Yasa combo EMAS bo'lganda avtomatik tanlanadi
//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   // ─── Item ochilganda default tanlovlarni yuklash ──────────────────────────
//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           // Har item o'z bepul kvotasiga ega
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           // Guruh umumiy bepul kvotasidan hisoblaymiz
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ─── isComboReady — faqat Yasa combo uchun tekshiriladi ──────────────────
//   const isComboReady = useMemo(() => {
//     // Yasa combo emas → har doim tayyor (tugma disabled bo'lmaydi)
//     if (!isYasaCombo) return true

//     // Yasa combo → barcha majburiy guruhlar to'ldirilganmi?
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

//   // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//       if (currentQty > 0) {
//         // Bekor qilish
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         // Tanlash
//         if (groupMax === 1) {
//           // Radio — eskisini olib tashla
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         } else if (totalInGroup < groupMax && itemMax > 0) {
//           return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       if (delta > 0) {
//         if (itemMax > 0 && newQty > itemMax) return prev
//         if (groupMax > 1 && totalInGroup >= groupMax) return prev
//       }
//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [])

//   // ─── Cart ─────────────────────────────────────────────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const totalInGroup = getGroupCount(group.sku)
//     const canAdd = group.groupMax === 1
//       ? true
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     const isRadio = group.groupMax === 1 || isYasaCombo

//     // byDefault > 0 — faqat ko'rsatish, bosa/o'zgartirish mumkin emas
//     const isDefault = mod.itemDefault > 0

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return // default — bosilmaydi
//           if (isRadio) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//           else if (!isSelected && canAdd) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         {/* Rasm */}
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         {/* Info */}
//         <Box className={cls.modCardInfo}>
//           <Typography className={cls.modCardTitle}>{mod.name}</Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}
//           {!isDefault && (
//             <Typography className={cls.modCardPrice}>
//               {mod.price > 0 ? `+${numberToPrice(String(Math.round(mod.price)))}` : numberToPrice('0')}
//             </Typography>
//           )}
//         </Box>

//         {/* Default — faqat ✓ belgisi, boshqasi yo'q */}
//         {isDefault ? (
//           <div style={{
//             width: 28, height: 28, borderRadius: '50%',
//             background: '#007855', flexShrink: 0,
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//           }}>
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const selected = getGroupCount(group.sku)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? `✓ Tanlandi`
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm qotib turadi ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {numberToPrice(String(Math.round(totalPrice)))}
//             </Typography>

//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={isYasaCombo && !isComboReady}
//               >
//                 {isYasaCombo && !isComboReady
//                   ? 'Tanlang...'
//                   : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo uchun ── */}
//         {isSpecialCategory && isYasaCombo && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }







import { Box, Typography, IconButton } from '@mui/material'
import Image from 'next/image'
import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { btnText } from '../../mock/menu'
import { useRouter } from 'next/router'
import {
  addToCartAction,
  reduceCartItemQuantityAction,
  removeFromCartAction,
} from '../../store/actions/cartActions/cartActions'
import { numberToPrice } from '../../utils/numberToPrice'
import { MinusIcon, PlusIcon } from '../Icons'
import dynamicImageLink from '../../utils/dynamicImageLink'

// ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
function flyToCart(imgEl) {
  const cartButton = document.getElementById('cartButton')
  if (!cartButton || !imgEl) return
  const imgRect = imgEl.getBoundingClientRect()
  const cartRect = cartButton.getBoundingClientRect()
  const clone = document.createElement('img')
  clone.src = imgEl.src
  clone.style.cssText = `
    position:fixed;z-index:99999;pointer-events:none;
    border-radius:50%;object-fit:contain;background:#fff;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    width:${imgRect.width}px;height:${imgRect.height}px;
    top:${imgRect.top}px;left:${imgRect.left}px;
    opacity:1;transition:none;
  `
  document.body.appendChild(clone)
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
    const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
    clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
    clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
    clone.style.opacity = '0'
  }))
  setTimeout(() => {
    clone.remove()
    cartButton.style.transition = 'transform 0.12s ease'
    cartButton.style.transform = 'scale(1.2)'
    setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
  }, 720)
}

// ─── Asosiy komponent ──────────────────────────────────────────────────────
export default function ProductModal({ item, cls, allProducts }) {
  const dispatch = useDispatch()
  const { locale } = useRouter()
  const { cartItems } = useSelector((s) => s.cart)
  const mainImgRef = useRef(null)

  // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
  // useEffect orqali default tanlovlar yuklanadi (byDefault > 0 bo'lganlar)
  const [selectedModifiers, setSelectedModifiers] = useState({})

  // ─── isSpecialCategory — modifier_groups bo'lsa TRUE ──────────────────────
  const isSpecialCategory = useMemo(() => {
    return item?.modifier_groups?.length > 0
  }, [item])

  // ─── Faqat "Yasa" combo uchun majburiy tanlash ────────────────────────────
  const isYasaCombo = useMemo(() => {
    const title = item?.title?.toLowerCase() || ''
    const sku = item?.sku?.toLowerCase() || ''
    return (
      title.includes('яса') ||
      title.includes('yasa') ||
      sku.includes('yasa')
    )
  }, [item])

  // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
  const modifierGroups = useMemo(() => {
    if (!item?.modifier_groups?.length) return []
    const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

    return item.modifier_groups.map((group) => {
      // Guruh darajasidagi cheklovlar
      const groupMin = group.restrictions?.minQuantity ?? 0
      const groupMax = group.restrictions?.maxQuantity ?? 1
      const groupFree = group.restrictions?.freeQuantity ?? 0
      // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
      const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

      const items = (group.items || []).map((mod) => {
        // Item darajasidagi cheklovlar
        const itemMin = mod.restrictions?.minQuantity ?? 0
        const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
        const itemFree = mod.restrictions?.freeQuantity ?? 0
        const itemDefault = mod.restrictions?.byDefault ?? 0

        // allProducts dan rasmni topish
        const matched = flatFoods.find((f) =>
          f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
          f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
          mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
        )

        // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
        const rawPrice = mod.price && parseFloat(mod.price) > 0
          ? parseFloat(mod.price)
          : 0

        return {
          itemId: mod.itemId || mod.sku,
          sku: mod.sku,
          name: mod.name,
          description: mod.description || '',
          dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
          price: rawPrice,       // so'mda (masalan 3000.00)
          itemMin,               // bu itemdan minimum nechta kerak
          itemMax,               // bu itemdan maximum nechta bo'ladi
          itemFree,              // bepul miqdor
          itemDefault,           // default tanlangan miqdor
          childHasOwn,
        }
      })

      return {
        sku: group.sku || group.name,
        name: group.name,
        groupMin,   // guruhdan jami minimum
        groupMax,   // guruhdan jami maximum
        groupFree,
        childHasOwn,
        items,
      }
    })
  }, [item, allProducts])

  // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
  // Faqat Yasa combo EMAS bo'lganda avtomatik tanlanadi
  const defaultSelections = useMemo(() => {
    if (isYasaCombo) return {}
    const result = {}
    modifierGroups.forEach((group) => {
      group.items.forEach((mod) => {
        if (mod.itemDefault > 0) {
          if (!result[group.sku]) result[group.sku] = {}
          result[group.sku][mod.itemId] = mod.itemDefault
        }
      })
    })
    return result
  }, [modifierGroups, isYasaCombo])

  // ─── Item ochilganda default tanlovlarni yuklash ──────────────────────────
  useEffect(() => {
    setSelectedModifiers(defaultSelections)
  }, [item?.id])

  // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
  const getGroupCount = useCallback((groupSku) => {
    const g = selectedModifiers[groupSku] || {}
    return Object.values(g).reduce((s, v) => s + v, 0)
  }, [selectedModifiers])

  // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
  const getItemCount = useCallback((groupSku, itemId) => {
    return (selectedModifiers[groupSku] || {})[itemId] || 0
  }, [selectedModifiers])

  // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
  const extraPrice = useMemo(() => {
    let total = 0
    modifierGroups.forEach((group) => {
      const groupSelections = selectedModifiers[group.sku] || {}
      let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

      group.items.forEach((mod) => {
        const qty = groupSelections[mod.itemId] || 0
        if (qty === 0 || mod.price === 0) return

        if (group.childHasOwn) {
          // Har item o'z bepul kvotasiga ega
          const paidQty = Math.max(0, qty - mod.itemFree)
          total += paidQty * mod.price
        } else {
          // Guruh umumiy bepul kvotasidan hisoblaymiz
          const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
          groupFreeLeft -= freeForThis
          const paidQty = qty - freeForThis
          total += paidQty * mod.price
        }
      })
    })
    return total
  }, [selectedModifiers, modifierGroups])

  const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
  const totalPrice = basePrice + extraPrice

  // ─── isComboReady — faqat Yasa combo uchun tekshiriladi ──────────────────
  const isComboReady = useMemo(() => {
    // Yasa combo emas → har doim tayyor (tugma disabled bo'lmaydi)
    if (!isYasaCombo) return true

    // Yasa combo → barcha majburiy guruhlar to'ldirilganmi?
    return modifierGroups.every((group) => {
      if (group.childHasOwn) {
        return group.items.every((mod) => {
          const qty = getItemCount(group.sku, mod.itemId)
          return qty >= mod.itemMin
        })
      } else {
        const total = getGroupCount(group.sku)
        return total >= group.groupMin
      }
    })
  }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

  // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
  const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax, forceRadio = false) => {
    setSelectedModifiers((prev) => {
      const groupSel = { ...(prev[groupSku] || {}) }
      const currentQty = groupSel[itemId] || 0
      const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

      if (currentQty > 0) {
        // Bekor qilish
        const { [itemId]: _, ...rest } = groupSel
        return { ...prev, [groupSku]: rest }
      } else {
        // Tanlash
        if (groupMax === 1 || forceRadio) {
          // Radio — eskisini olib tashla, faqat yangi tanlangan qoladi
          return { ...prev, [groupSku]: { [itemId]: 1 } }
        } else if (totalInGroup < groupMax && itemMax > 0) {
          return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
        }
        return prev
      }
    })
  }, [])

  const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
    setSelectedModifiers((prev) => {
      const groupSel = { ...(prev[groupSku] || {}) }
      const currentQty = groupSel[itemId] || 0
      const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
      const newQty = currentQty + delta

      if (newQty <= 0) {
        const { [itemId]: _, ...rest } = groupSel
        return { ...prev, [groupSku]: rest }
      }
      if (delta > 0) {
        if (itemMax > 0 && newQty > itemMax) return prev
        if (groupMax > 1 && totalInGroup >= groupMax) return prev
      }
      return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
    })
  }, [])

  // ─── Cart ─────────────────────────────────────────────────────────────────
  const cartItem = cartItems?.find((d) => d.id === item?.id)

  const handleAction = (e, action, product) => {
    e.stopPropagation()
    dispatch(action(product))
  }

  const handleAddComboToCart = (e) => {
    e.stopPropagation()
    if (!isComboReady) return
    dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
    modifierGroups.forEach((group) => {
      const groupSel = selectedModifiers[group.sku] || {}
      group.items.forEach((mod) => {
        const qty = groupSel[mod.itemId] || 0
        if (qty > 0) {
          for (let i = 0; i < qty; i++) {
            dispatch(addToCartAction({
              id: mod.itemId,
              title: mod.name,
              dlvimg: mod.dlvimg,
              dprice: String(mod.price),
              parentId: item.id,
              type: 'modifier',
            }))
          }
        }
      })
    })
    flyToCart(mainImgRef.current)
  }

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch(addToCartAction(item))
    flyToCart(mainImgRef.current)
  }

  const handleAddRecomToCart = (e, recom, imgEl) => {
    e.stopPropagation()
    dispatch(addToCartAction(recom))
    flyToCart(imgEl)
  }

  const recommendations = useMemo(() => {
    if (!allProducts || isSpecialCategory) return []
    return allProducts
      ?.flatMap((cat) => cat.foods || [])
      ?.filter((f) => f.id !== item.id)
      ?.sort(() => 0.5 - Math.random())
      ?.slice(0, 4)
  }, [allProducts, item.id, isSpecialCategory])

  if (!item) return null

  // ─── Modifier kartochkasi ─────────────────────────────────────────────────
  const ModifierCard = ({ group, mod }) => {
    const qty = getItemCount(group.sku, mod.itemId)
    const isSelected = qty > 0
    const totalInGroup = getGroupCount(group.sku)
    const canAdd = group.groupMax === 1
      ? true
      : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

    const isRadio = group.groupMax === 1 || isYasaCombo

    // byDefault > 0 — faqat ko'rsatish, bosa/o'zgartirish mumkin emas
    const isDefault = mod.itemDefault > 0

    return (
      <Box
        className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
        onClick={() => {
          if (isDefault) return
          if (isRadio) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax, isYasaCombo)
          else if (!isSelected && canAdd) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax, isYasaCombo)
        }}
        style={{ cursor: isDefault ? 'default' : 'pointer' }}
      >
        {/* Rasm */}
        <div className={cls.modCardImg}>
          {mod.dlvimg ? (
            <Image
              loader={() => dynamicImageLink(mod.dlvimg)}
              src={dynamicImageLink(mod.dlvimg)}
              alt={mod.name}
              width={64} height={64} unoptimized
              style={{ objectFit: 'contain', width: '100%', height: '100%' }}
            />
          ) : (
            <span style={{ fontSize: 28 }}>🍽️</span>
          )}
        </div>

        {/* Info */}
        <Box className={cls.modCardInfo}>
          <Typography className={cls.modCardTitle}>{mod.name}</Typography>
          {mod.itemMin > 0 && !isDefault && (
            <Typography className={cls.modCardMinHint}>
              min: {mod.itemMin} ta
            </Typography>
          )}
          {!isDefault && (
            <Typography className={cls.modCardPrice}>
              {mod.price > 0 ? `+${numberToPrice(String(Math.round(mod.price)))}` : numberToPrice('0')}
            </Typography>
          )}
        </Box>

        {/* Default — faqat ✓ belgisi, boshqasi yo'q */}
        {isDefault ? (
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: '#007855', flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
              <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ) : isRadio ? (
          <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
            {isSelected && <div className={cls.modRadioInner} />}
          </div>
        ) : (
          <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
            {isSelected ? (
              <>
                <button
                  className={cls.modCounterBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
                  }}
                >−</button>
                <span className={cls.modCounterVal}>{qty}</span>
                <button
                  className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
                  }}
                >+</button>
              </>
            ) : (
              <button
                className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
                }}
              >+</button>
            )}
          </div>
        )}
      </Box>
    )
  }

  // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
  const GroupHeader = ({ group }) => {
    const selected = getGroupCount(group.sku)
    const isFilled = group.childHasOwn
      ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
      : selected >= group.groupMin
    const isRequired = group.groupMin > 0 ||
      (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

    return (
      <Box className={cls.modGroupHeader}>
        <Typography className={cls.modHeading}>{group.name}</Typography>
        <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          {isRequired && (
            <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
              {isFilled
                ? `✓ Tanlandi`
                : group.childHasOwn
                  ? 'Majburiy'
                  : `${selected}/${group.groupMin} tanlang`}
            </span>
          )}
          {!group.childHasOwn && group.groupMax > 1 && (
            <span className={cls.modBadgeMax}>
              {selected}/{group.groupMax} ta
            </span>
          )}
        </Box>
      </Box>
    )
  }

  return (
    <Box className={cls.modalSplitLayout}>

      {/* ── CHAP: Rasm qotib turadi ── */}
      <Box className={cls.modalLeftSticky}>
        <img
          ref={mainImgRef}
          src={dynamicImageLink(item?.dlvimg)}
          alt={item?.title}
          style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
        />
      </Box>

      {/* ── O'NG: Scroll kontent ── */}
      <Box className={cls.modalRightScroll}>

        <Typography className={cls.modalTitle} variant="h4">
          {item?.title}
        </Typography>
        <Typography
          className={cls.modalDescription}
          dangerouslySetInnerHTML={{ __html: item?.desc }}
        />

        {/* ── Narx + Tugma ── */}
        <Box className={cls.modalFooter}>
          <Box>
            <Typography className={cls.modalPriceGreen}>
              {numberToPrice(String(Math.round(totalPrice)))}
            </Typography>

          </Box>

          {isSpecialCategory ? (
            cartItem ? (
              <div className={cls.productCounter}>
                <IconButton onClick={(e) =>
                  cartItem.quantity === 1
                    ? handleAction(e, removeFromCartAction, item)
                    : handleAction(e, reduceCartItemQuantityAction, item)
                }>
                  <MinusIcon />
                </IconButton>
                <span>{cartItem.quantity}</span>
                <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
                  <PlusIcon />
                </IconButton>
              </div>
            ) : (
              <button
                className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
                onClick={handleAddComboToCart}
                disabled={isYasaCombo && !isComboReady}
              >
                {isYasaCombo && !isComboReady
                  ? 'Tanlang...'
                  : (btnText[locale]?.addToCart || 'Savatga')}
              </button>
            )
          ) : cartItem ? (
            <div className={cls.productCounter}>
              <IconButton onClick={(e) =>
                cartItem.quantity === 1
                  ? handleAction(e, removeFromCartAction, item)
                  : handleAction(e, reduceCartItemQuantityAction, item)
              }>
                <MinusIcon />
              </IconButton>
              <span>{cartItem.quantity}</span>
              <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
                <PlusIcon />
              </IconButton>
            </div>
          ) : (
            <button className={cls.productButton} onClick={handleAddToCart}>
              {btnText[locale]?.addToCart}
            </button>
          )}
        </Box>

        {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo uchun ── */}
        {isSpecialCategory && isYasaCombo && !isComboReady && (
          <Box className={cls.comboHint}>
            <span>⚠️</span>
            <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {modifierGroups.map((group) => {
                if (group.childHasOwn) {
                  const unmet = group.items.filter(
                    (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
                  )
                  if (!unmet.length) return null
                  return (
                    <span key={group.sku}>
                      <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
                    </span>
                  )
                } else {
                  const cnt = getGroupCount(group.sku)
                  if (cnt >= group.groupMin) return null
                  return (
                    <span key={group.sku}>
                      <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
                    </span>
                  )
                }
              })}
            </Box>
          </Box>
        )}

        {/* ── MODIFIER GURUHLAR ── */}
        {isSpecialCategory && modifierGroups.length > 0 && (
          <Box className={cls.modifiersContainer}>
            {modifierGroups.map((group) => (
              <Box key={group.sku} className={cls.modSection}>
                <GroupHeader group={group} />
                <Box className={cls.modGrid}>
                  {group.items.map((mod) => (
                    <ModifierCard key={mod.itemId} group={group} mod={mod} />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {/* ── TAVSIYALAR ── */}
        {!isSpecialCategory && (
          <Box className={cls.recomSection}>
            <Typography variant="h6" className={cls.recomHeading}>
              Sizga tavsiya etamiz
            </Typography>
            <Box className={cls.recomGrid}>
              {recommendations.map((recom) => {
                const inCart = cartItems?.find((c) => c.id === recom.id)
                let recomImgEl = null
                return (
                  <Box key={recom.id} className={cls.recomCard}>
                    <Box className={cls.recomImgBox}>
                      <img
                        ref={(el) => { recomImgEl = el }}
                        src={dynamicImageLink(recom?.dlvimg)}
                        alt={recom.title}
                        style={{ width: 100, height: 85, objectFit: 'contain' }}
                      />
                    </Box>
                    <Typography className={cls.recomTitle}>{recom.title}</Typography>
                    <Typography className={cls.recomCardPrice}>
                      {recom?.dprice ? numberToPrice(recom.dprice) : ''}
                    </Typography>
                    {inCart ? (
                      <div className={cls.recomCounterOutline}>
                        <IconButton size="small" onClick={(e) =>
                          inCart.quantity === 1
                            ? handleAction(e, removeFromCartAction, recom)
                            : handleAction(e, reduceCartItemQuantityAction, recom)
                        }>
                          <MinusIcon />
                        </IconButton>
                        <span>{inCart.quantity}</span>
                        <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
                          <PlusIcon />
                        </IconButton>
                      </div>
                    ) : (
                      <button
                        className={cls.recomAddBtn}
                        onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
                      >
                        + Qo'shish
                      </button>
                    )}
                  </Box>
                )
              })}
            </Box>
          </Box>
        )}

      </Box>
    </Box>
  )
}