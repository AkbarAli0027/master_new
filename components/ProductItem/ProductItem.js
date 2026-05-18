// // import { Box, IconButton, Typography } from '@mui/material'
// // import Image from 'next/image'
// // import { useRouter } from 'next/router'
// // import React from 'react'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { btnText } from '../../mock/menu'
// // import {
// //   addToCartAction,
// //   reduceCartItemQuantityAction,
// //   removeFromCartAction,
// // } from '../../store/actions/cartActions/cartActions'
// // import { addToCartWithAnimation } from '../../utils/addToCartWithAnimation'
// // import { numberToPrice } from '../../utils/numberToPrice'
// // import { MinusIcon, PlusIcon } from '../Icons'
// // import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// // import dynamicImageLink from '../../utils/dynamicImageLink'

// // export default function ProductItem({ item, cls, setProductModalItem }) {
// //   const dispatch = useDispatch()
// //   const { cartItems } = useSelector((state) => state.cart)
// //   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
// //   const { currentAddress } = useSelector((state) => state.address)
// //   const { locale } = useRouter()

// //   // SIZ BERGAN FONT FAMILY
// //   const openSansFont = '"Open Sans", sans-serif';

// //   const addToCart = (event) => {
// //     event.stopPropagation()
// //     if (currentAddress) {
// //       addToCartWithAnimation(event, item, dispatch, addToCartAction)
// //     } else {
// //       dispatch(setOpenAddress())
// //     }
// //   }

// //   const handleSubtract = (event) => {
// //     event.stopPropagation()
// //     if (cartItem.quantity !== 1) {
// //       dispatch(reduceCartItemQuantityAction(item))
// //     } else {
// //       dispatch(removeFromCartAction(item))
// //     }
// //   }

// //   const handleAdd = (event) => {
// //     event.stopPropagation()
// //     dispatch(addToCartAction(item))
// //   }

// //   const handleItemClick = () => {
// //     if (setProductModalItem) {
// //       setProductModalItem(item)
// //     }
// //   }

// //   return (
// //     <div
// //       className={`${cls.productCard} cart-item`}
// //       onClick={handleItemClick}
// //       style={{
// //         position: 'relative',
// //         display: 'flex',
// //         flexDirection: 'column',
// //         cursor: 'pointer',
// //         height: '100%',
// //         backgroundColor: '#fff',
// //         borderRadius: '16px',
// //         overflow: 'hidden',
// //         border: 'none',
// //         fontFamily: openSansFont,
// //         transition: 'all 0.3s ease',
// //       }}
// //     >
// //       <div
// //         id={item.id}
// //         style={{
// //           position: 'absolute',
// //           top: '20%',
// //           left: '50%',
// //           width: '1px',
// //           height: '1px',
// //           opacity: 0,
// //           pointerEvents: 'none'
// //         }}
// //       />

// //       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
// //         <Image
// //           loader={() => dynamicImageLink(item.dlvimg)}
// //           src={dynamicImageLink(item.dlvimg)}
// //           alt={item.title}
// //           layout="fill"
// //           objectFit="contain"
// //           unoptimized
// //         />
// //       </Box>

// //       <div
// //         className={cls.productBody}
// //         style={{
// //           display: 'flex',
// //           flexDirection: 'column',
// //           flexGrow: 1,
// //           padding: '16px 14px',
// //           backgroundColor: '#fff',
// //         }}
// //       >
// //         <div className={cls.productTexts} style={{ marginBottom: '12px' }}>
// //           {/* TAOM NOMI - KATTALASHTIRILGAN VA QORALIGI OSHIRILGAN */}
// //           <Typography
// //             variant="h3"
// //             sx={{
// //               fontWeight: 800, // Eng qalin holati
// //               fontSize: '20px', // Kattalashtirildi
// //               color: '#000',
// //               lineHeight: '1.2',
// //               marginBottom: '6px',
// //               fontFamily: openSansFont,
// //               // Ikki qatordan oshsa nuqta qo'yish
// //               display: '-webkit-box',
// //               WebkitLineClamp: 2,
// //               WebkitBoxOrient: 'vertical',
// //               overflow: 'hidden'
// //             }}
// //           >
// //             {item.title}
// //           </Typography>

// //           <Box height={38} overflow="hidden">
// //             <Typography
// //               variant="body2"
// //               sx={{ 
// //                 fontSize: '13px', 
// //                 color: '#666', 
// //                 fontFamily: openSansFont,
// //                 lineHeight: '1.4',
// //                 fontWeight: 400
// //               }}
// //               dangerouslySetInnerHTML={{ __html: item.desc }}
// //             />
// //           </Box>
// //         </div>

// //         <div
// //           style={{
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'space-between',
// //             marginTop: 'auto',
// //             gap: '8px',
// //           }}
// //         >
// //           {/* NARX - HAM SHU FONTDA */}
// //           <Typography 
// //             variant="h2" 
// //             sx={{ 
// //               fontSize: '18px', 
// //               fontWeight: 800, 
// //               color: 'rgb(7, 120, 85)',
// //               fontFamily: openSansFont 
// //             }}
// //           >
// //             {numberToPrice(item.dprice.slice(0, -3))}
// //           </Typography>

// //           {cartItem ? (
// //             <div
// //               style={{
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 height: '42px',
// //                 border: '2px solid #007855',
// //                 borderRadius: '25px',
// //                 padding: '0 6px',
// //                 backgroundColor: '#fff'
// //               }}
// //             >
// //               <IconButton onClick={handleSubtract} size="small" sx={{ color: '#007855' }}>
// //                 <MinusIcon />
// //               </IconButton>
// //               <Typography 
// //                 sx={{ 
// //                   fontSize: '16px', 
// //                   fontWeight: 700, 
// //                   color: '#007855', 
// //                   px: 1,
// //                   fontFamily: openSansFont 
// //                 }}
// //               >
// //                 {cartItem.quantity}
// //               </Typography>
// //               <IconButton onClick={handleAdd} size="small" sx={{ color: '#007855' }}>
// //                 <PlusIcon />
// //               </IconButton>
// //             </div>
// //           ) : (
// //             <button
// //               className={cls.productButton}
// //               onClick={addToCart}
// //               style={{
// //                 padding: '10px 18px',
// //                 borderRadius: '25px',
// //                 border: '2px solid #007855',
// //                 backgroundColor: '#fff',
// //                 color: '#007855',
// //                 fontWeight: 700,
// //                 cursor: 'pointer',
// //                 fontSize: '14px',
// //                 transition: 'all 0.2s ease',
// //                 fontFamily: openSansFont,
// //               }}
// //             >
// //               {btnText[locale]?.addToCart}
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }

















// // import { Box, IconButton, Typography } from '@mui/material'
// // import Image from 'next/image'
// // import { useRouter } from 'next/router'
// // import React from 'react'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { btnText } from '../../mock/menu'
// // import {
// //   addToCartAction,
// //   reduceCartItemQuantityAction,
// //   removeFromCartAction,
// // } from '../../store/actions/cartActions/cartActions'
// // import { addToCartWithAnimation } from '../../utils/addToCartWithAnimation'
// // import { numberToPrice } from '../../utils/numberToPrice'
// // import { MinusIcon, PlusIcon } from '../Icons'
// // import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// // import dynamicImageLink from '../../utils/dynamicImageLink'

// // export default function ProductItem({ item, cls, setProductModalItem }) {
// //   const dispatch = useDispatch()
// //   const { cartItems } = useSelector((state) => state.cart)
// //   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
// //   const { currentAddress } = useSelector((state) => state.address)
// //   const { locale } = useRouter()

// //   const openSansFont = '"Open Sans", sans-serif'

// //   // Combo/Set ekanligini tekshirish
// //   const isSpecialCategory = Boolean(item?.modifier_groups?.length > 0) || (() => {
// //     const title = item?.title?.toLowerCase() || ''
// //     const catName = item?.category_name?.toLowerCase() || ''
// //     return (
// //       title.includes('kombo') || title.includes('combo') ||
// //       title.includes('set') || title.includes('juftlik') ||
// //       catName.includes('combo') || catName.includes('kombo') ||
// //       catName.includes('set') || catName.includes('juftlik')
// //     )
// //   })()

// //   const addToCart = (event) => {
// //     event.stopPropagation()
// //     if (!currentAddress) {
// //       dispatch(setOpenAddress())
// //       return
// //     }
// //     // Combo/Set bo'lsa — modalni och, savatga qo'shma (modal ichidan qo'shiladi)
// //     if (isSpecialCategory) {
// //       setProductModalItem(item)
// //       return
// //     }
// //     addToCartWithAnimation(event, item, dispatch, addToCartAction)
// //   }

// //   const handleSubtract = (event) => {
// //     event.stopPropagation()
// //     if (cartItem.quantity !== 1) {
// //       dispatch(reduceCartItemQuantityAction(item))
// //     } else {
// //       dispatch(removeFromCartAction(item))
// //     }
// //   }

// //   const handleAdd = (event) => {
// //     event.stopPropagation()
// //     dispatch(addToCartAction(item))
// //   }

// //   const handleItemClick = () => {
// //     if (setProductModalItem) {
// //       setProductModalItem(item)
// //     }
// //   }

// //   return (
// //     <div
// //       className={`${cls.productCard} cart-item`}
// //       onClick={handleItemClick}
// //       style={{
// //         position: 'relative',
// //         display: 'flex',
// //         flexDirection: 'column',
// //         cursor: 'pointer',
// //         height: '100%',
// //         backgroundColor: '#fff',
// //         borderRadius: '16px',
// //         overflow: 'hidden',
// //         border: 'none',
// //         fontFamily: openSansFont,
// //         transition: 'all 0.3s ease',
// //       }}
// //     >
// //       <div
// //         id={item.id}
// //         style={{
// //           position: 'absolute',
// //           top: '20%',
// //           left: '50%',
// //           width: '1px',
// //           height: '1px',
// //           opacity: 0,
// //           pointerEvents: 'none'
// //         }}
// //       />

// //       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
// //         <Image
// //           loader={() => dynamicImageLink(item.dlvimg)}
// //           src={dynamicImageLink(item.dlvimg)}
// //           alt={item.title}
// //           layout="fill"
// //           objectFit="contain"
// //           unoptimized
// //         />
// //       </Box>

// //       <div
// //         className={cls.productBody}
// //         style={{
// //           display: 'flex',
// //           flexDirection: 'column',
// //           flexGrow: 1,
// //           padding: '16px 14px',
// //           backgroundColor: '#fff',
// //         }}
// //       >
// //         <div className={cls.productTexts} style={{ marginBottom: '12px' }}>
// //           <Typography
// //             variant="h3"
// //             sx={{
// //               fontWeight: 800,
// //               fontSize: '20px',
// //               color: '#000',
// //               lineHeight: '1.2',
// //               marginBottom: '6px',
// //               fontFamily: openSansFont,
// //               display: '-webkit-box',
// //               WebkitLineClamp: 2,
// //               WebkitBoxOrient: 'vertical',
// //               overflow: 'hidden'
// //             }}
// //           >
// //             {item.title}
// //           </Typography>

// //           <Box height={38} overflow="hidden">
// //             <Typography
// //               variant="body2"
// //               sx={{
// //                 fontSize: '13px',
// //                 color: '#666',
// //                 fontFamily: openSansFont,
// //                 lineHeight: '1.4',
// //                 fontWeight: 400
// //               }}
// //               dangerouslySetInnerHTML={{ __html: item.desc }}
// //             />
// //           </Box>
// //         </div>

// //         <div
// //           style={{
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'space-between',
// //             marginTop: 'auto',
// //             gap: '8px',
// //           }}
// //         >
// //           <Typography
// //             variant="h2"
// //             sx={{
// //               fontSize: '18px',
// //               fontWeight: 800,
// //               color: 'rgb(7, 120, 85)',
// //               fontFamily: openSansFont
// //             }}
// //           >
// //             {numberToPrice(item.dprice.slice(0, -3))}
// //           </Typography>

// //           {cartItem ? (
// //             // Savatda bor — + - counter
// //             <div
// //               style={{
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 height: '42px',
// //                 border: '2px solid #007855',
// //                 borderRadius: '25px',
// //                 padding: '0 6px',
// //                 backgroundColor: '#fff'
// //               }}
// //             >
// //               <IconButton onClick={handleSubtract} size="small" sx={{ color: '#007855' }}>
// //                 <MinusIcon />
// //               </IconButton>
// //               <Typography
// //                 sx={{
// //                   fontSize: '16px',
// //                   fontWeight: 700,
// //                   color: '#007855',
// //                   px: 1,
// //                   fontFamily: openSansFont
// //                 }}
// //               >
// //                 {cartItem.quantity}
// //               </Typography>
// //               <IconButton onClick={handleAdd} size="small" sx={{ color: '#007855' }}>
// //                 <PlusIcon />
// //               </IconButton>
// //             </div>
// //           ) : (
// //             <button
// //               className={cls.productButton}
// //               onClick={addToCart}
// //               style={{
// //                 padding: '10px 18px',
// //                 borderRadius: '25px',
// //                 border: '2px solid #007855',
// //                 backgroundColor: '#fff',
// //                 color: '#007855',
// //                 fontWeight: 700,
// //                 cursor: 'pointer',
// //                 fontSize: '14px',
// //                 transition: 'all 0.2s ease',
// //                 fontFamily: openSansFont,
// //               }}
// //             >
// //               {btnText[locale]?.addToCart}
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }



















// // import { Box, IconButton, Typography } from '@mui/material'
// // import Image from 'next/image'
// // import { useRouter } from 'next/router'
// // import React from 'react'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { btnText } from '../../mock/menu'
// // import {
// //   addToCartAction,
// //   reduceCartItemQuantityAction,
// //   removeFromCartAction,
// // } from '../../store/actions/cartActions/cartActions'
// // import { addToCartWithAnimation } from '../../utils/addToCartWithAnimation'
// // import { numberToPrice } from '../../utils/numberToPrice'
// // import { MinusIcon, PlusIcon } from '../Icons'
// // import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// // import dynamicImageLink from '../../utils/dynamicImageLink'

// // export default function ProductItem({ item, cls, setProductModalItem }) {
// //   const dispatch = useDispatch()
// //   const { cartItems } = useSelector((state) => state.cart)
// //   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
// //   const { currentAddress } = useSelector((state) => state.address)
// //   const { locale } = useRouter()

// //   const openSansFont = '"Open Sans", sans-serif'

// //   // Combo/Set ekanligini tekshirish
// //   const isSpecialCategory = Boolean(item?.modifier_groups?.length > 0) || (() => {
// //     const title = item?.title?.toLowerCase() || ''
// //     const catName = item?.category_name?.toLowerCase() || ''
// //     return (
// //       title.includes('kombo') || title.includes('combo') ||
// //       title.includes('set') || title.includes('juftlik') ||
// //       catName.includes('combo') || catName.includes('kombo') ||
// //       catName.includes('set') || catName.includes('juftlik')
// //     )
// //   })()

// //   const addToCart = (event) => {
// //     event.stopPropagation()
// //     if (!currentAddress) {
// //       dispatch(setOpenAddress())
// //       return
// //     }
// //     // Combo/Set bo'lsa — modalni och, savatga qo'shma (modal ichidan qo'shiladi)
// //     if (isSpecialCategory) {
// //       setProductModalItem(item)
// //       return
// //     }
// //     addToCartWithAnimation(event, item, dispatch, addToCartAction)
// //   }

// //   const handleSubtract = (event) => {
// //     event.stopPropagation()
// //     if (cartItem.quantity !== 1) {
// //       dispatch(reduceCartItemQuantityAction(item))
// //     } else {
// //       dispatch(removeFromCartAction(item))
// //     }
// //   }

// //   const handleAdd = (event) => {
// //     event.stopPropagation()
// //     dispatch(addToCartAction(item))
// //   }

// //   const handleItemClick = () => {
// //     if (setProductModalItem) {
// //       setProductModalItem(item)
// //     }
// //   }

// //   return (
// //     <div
// //       className={`${cls.productCard} cart-item`}
// //       onClick={handleItemClick}
// //       style={{
// //         position: 'relative',
// //         display: 'flex',
// //         flexDirection: 'column',
// //         cursor: 'pointer',
// //         height: '100%',
// //         backgroundColor: '#fff',
// //         borderRadius: '16px',
// //         overflow: 'hidden',
// //         border: 'none',
// //         fontFamily: openSansFont,
// //         transition: 'all 0.3s ease',
// //       }}
// //     >
// //       <div
// //         id={item.id}
// //         style={{
// //           position: 'absolute',
// //           top: '20%',
// //           left: '50%',
// //           width: '1px',
// //           height: '1px',
// //           opacity: 0,
// //           pointerEvents: 'none'
// //         }}
// //       />

// //       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
// //         <Image
// //           loader={() => dynamicImageLink(item.dlvimg)}
// //           src={dynamicImageLink(item.dlvimg)}
// //           alt={item.title}
// //           layout="fill"
// //           objectFit="contain"
// //           unoptimized
// //         />
// //       </Box>

// //       <div
// //         className={cls.productBody}
// //         style={{
// //           display: 'flex',
// //           flexDirection: 'column',
// //           flexGrow: 1,
// //           padding: '16px 14px',
// //           backgroundColor: '#fff',
// //         }}
// //       >
// //         <div className={cls.productTexts} style={{ marginBottom: '12px' }}>
// //           <Typography
// //             variant="h3"
// //             sx={{
// //               fontWeight: 800,
// //               fontSize: { xs: '13px', sm: '16px', md: '20px' },
// //               color: '#000',
// //               lineHeight: '1.2',
// //               marginBottom: { xs: '3px', md: '6px' },
// //               fontFamily: openSansFont,
// //               display: '-webkit-box',
// //               WebkitLineClamp: 2,
// //               WebkitBoxOrient: 'vertical',
// //               overflow: 'hidden'
// //             }}
// //           >
// //             {item.title}
// //           </Typography>

// //           <Box height={38} overflow="hidden">
// //             <Typography
// //               variant="body2"
// //               sx={{
// //                 fontSize: '13px',
// //                 color: '#666',
// //                 fontFamily: openSansFont,
// //                 lineHeight: '1.4',
// //                 fontWeight: 400
// //               }}
// //               dangerouslySetInnerHTML={{ __html: item.desc }}
// //             />
// //           </Box>
// //         </div>

// //         <div
// //           style={{
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'space-between',
// //             marginTop: 'auto',
// //             gap: '8px',
// //           }}
// //         >
// //            <Typography
// //              variant="h2"
// //              sx={{
// //                fontSize: { xs: '13px', sm: '15px', md: '18px' },
// //                fontWeight: 800,
// //                color: 'rgb(7, 120, 85)',
// //                fontFamily: openSansFont,
// //                lineHeight: 1.1,
// //              }}
// //            >
// //              {numberToPrice(item.dprice.slice(0, -3))}
// //            </Typography>

// //           {cartItem ? (
// //             // Savatda bor — + - counter
// //             <div
// //               style={{
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 height: 'clamp(32px, 8vw, 42px)',
// //                 border: '2px solid #007855',
// //                 borderRadius: '25px',
// //                 padding: '0 2px',
// //                 backgroundColor: '#fff'
// //               }}
// //             >
// //               <IconButton onClick={handleSubtract} size="small" sx={{ color: '#007855' }}>
// //                 <MinusIcon />
// //               </IconButton>
// //               <Typography
// //                 sx={{
// //                   fontSize: '16px',
// //                   fontWeight: 700,
// //                   color: '#007855',
// //                   px: 1,
// //                   fontFamily: openSansFont
// //                 }}
// //               >
// //                 {cartItem.quantity}
// //               </Typography>
// //               <IconButton onClick={handleAdd} size="small" sx={{ color: '#007855' }}>
// //                 <PlusIcon />
// //               </IconButton>
// //             </div>
// //           ) : (
// //             <button
// //               className={cls.productButton}
// //               onClick={addToCart}
// //               style={{
// //                 padding: '6px 10px',
// //                 borderRadius: '20px',
// //                 border: '2px solid #007855',
// //                 backgroundColor: '#fff',
// //                 color: '#007855',
// //                 fontWeight: 700,
// //                 cursor: 'pointer',
// //                 fontSize: 'clamp(11px, 2.5vw, 14px)',
// //                 transition: 'all 0.2s ease',
// //                 fontFamily: openSansFont,
// //                 whiteSpace: 'nowrap',
// //               }}
// //             >
// //               {btnText[locale]?.addToCart}
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }


















// // import { Box, IconButton, Typography } from '@mui/material'
// // import Image from 'next/image'
// // import { useRouter } from 'next/router'
// // import React from 'react'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { toast } from 'react-toastify'
// // import { btnText } from '../../mock/menu'
// // import {
// //   addToCartAction,
// //   reduceCartItemQuantityAction,
// //   removeFromCartAction,
// // } from '../../store/actions/cartActions/cartActions'
// // import { addToCartWithAnimation } from '../../utils/addToCartWithAnimation'
// // import { numberToPrice } from '../../utils/numberToPrice'
// // import { MinusIcon, PlusIcon } from '../Icons'
// // import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// // import dynamicImageLink from '../../utils/dynamicImageLink'

// // export default function ProductItem({ item, cls, setProductModalItem }) {
// //   const dispatch = useDispatch()
// //   const { cartItems } = useSelector((state) => state.cart)
// //   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
// //   const { currentAddress } = useSelector((state) => state.address)
// //   const { locale } = useRouter()

// //   const openSansFont = '"Open Sans", sans-serif'

// //   // Combo/Set ekanligini tekshirish
// //   const isSpecialCategory = Boolean(item?.modifier_groups?.length > 0) || (() => {
// //     const title = item?.title?.toLowerCase() || ''
// //     const catName = item?.category_name?.toLowerCase() || ''
// //     return (
// //       title.includes('kombo') || title.includes('combo') ||
// //       title.includes('set') || title.includes('juftlik') ||
// //       catName.includes('combo') || catName.includes('kombo') ||
// //       catName.includes('set') || catName.includes('juftlik')
// //     )
// //   })()

// //   const addToCart = (event) => {
// //     event.stopPropagation()
// //     if (!currentAddress) {
// //       dispatch(setOpenAddress())
// //       return
// //     }
// //     // Combo/Set bo'lsa — modalni och, savatga qo'shma (modal ichidan qo'shiladi)
// //     if (isSpecialCategory) {
// //       setProductModalItem(item)
// //       return
// //     }
// //     addToCartWithAnimation(event, item, dispatch, addToCartAction)

// //     // ✅ Toast notification
// //     toast.success('Mahsulot savatga qo\'shildi', {
// //       position: 'top-right',
// //       autoClose: 2000,
// //       hideProgressBar: false,
// //       closeOnClick: true,
// //       pauseOnHover: false,
// //       draggable: true,
// //       style: {
// //         fontFamily: openSansFont,
// //         fontWeight: 600,
// //         fontSize: '14px',
// //         borderRadius: '12px',
// //       }
// //     })
// //   }

// //   const handleSubtract = (event) => {
// //     event.stopPropagation()
// //     if (cartItem.quantity !== 1) {
// //       dispatch(reduceCartItemQuantityAction(item))
// //     } else {
// //       dispatch(removeFromCartAction(item))
// //     }
// //   }

// //   const handleAdd = (event) => {
// //     event.stopPropagation()
// //     dispatch(addToCartAction(item))
// //   }

// //   const handleItemClick = () => {
// //     if (setProductModalItem) {
// //       setProductModalItem(item)
// //     }
// //   }

// //   return (
// //     <div
// //       className={`${cls.productCard} cart-item`}
// //       onClick={handleItemClick}
// //       style={{
// //         position: 'relative',
// //         display: 'flex',
// //         flexDirection: 'column',
// //         cursor: 'pointer',
// //         height: '100%',
// //         backgroundColor: '#fff',
// //         borderRadius: '16px',
// //         overflow: 'hidden',
// //         border: 'none',
// //         fontFamily: openSansFont,
// //         transition: 'all 0.3s ease',
// //       }}
// //     >
// //       <div
// //         id={item.id}
// //         style={{
// //           position: 'absolute',
// //           top: '20%',
// //           left: '50%',
// //           width: '1px',
// //           height: '1px',
// //           opacity: 0,
// //           pointerEvents: 'none'
// //         }}
// //       />

// //       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
// //         <Image
// //           loader={() => dynamicImageLink(item.dlvimg)}
// //           src={dynamicImageLink(item.dlvimg)}
// //           alt={item.title}
// //           layout="fill"
// //           objectFit="contain"
// //           unoptimized
// //         />
// //       </Box>

// //       <div
// //         className={cls.productBody}
// //         style={{
// //           display: 'flex',
// //           flexDirection: 'column',
// //           flexGrow: 1,
// //           padding: '16px 14px',
// //           backgroundColor: '#fff',
// //         }}
// //       >
// //         <div className={cls.productTexts} style={{ marginBottom: '12px' }}>
// //           <Typography
// //             variant="h3"
// //             sx={{
// //               fontWeight: 800,
// //               fontSize: { xs: '13px', sm: '16px', md: '20px' },
// //               color: '#000',
// //               lineHeight: '1.2',
// //               marginBottom: { xs: '3px', md: '6px' },
// //               fontFamily: openSansFont,
// //               display: '-webkit-box',
// //               WebkitLineClamp: 2,
// //               WebkitBoxOrient: 'vertical',
// //               overflow: 'hidden'
// //             }}
// //           >
// //             {item.title}
// //           </Typography>

// //           <Box height={38} overflow="hidden">
// //             <Typography
// //               variant="body2"
// //               sx={{
// //                 fontSize: '13px',
// //                 color: '#666',
// //                 fontFamily: openSansFont,
// //                 lineHeight: '1.4',
// //                 fontWeight: 400
// //               }}
// //               dangerouslySetInnerHTML={{ __html: item.desc }}
// //             />
// //           </Box>
// //         </div>

// //         <div
// //           style={{
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'space-between',
// //             marginTop: 'auto',
// //             gap: '8px',
// //           }}
// //         >
// //           <Typography
// //             variant="h2"
// //             sx={{
// //               fontSize: { xs: '13px', sm: '15px', md: '18px' },
// //               fontWeight: 800,
// //               color: 'rgb(7, 120, 85)',
// //               fontFamily: openSansFont,
// //               lineHeight: 1.1,
// //             }}
// //           >
// //             {numberToPrice(item.dprice.slice(0, -3))}
// //           </Typography>

// //           {cartItem ? (
// //             // Savatda bor — + - counter
// //             <div
// //               style={{
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 height: 'clamp(32px, 8vw, 42px)',
// //                 border: '2px solid #007855',
// //                 borderRadius: '25px',
// //                 padding: '0 2px',
// //                 backgroundColor: '#fff'
// //               }}
// //             >
// //               <IconButton onClick={handleSubtract} size="small" sx={{ color: '#007855' }}>
// //                 <MinusIcon />
// //               </IconButton>
// //               <Typography
// //                 sx={{
// //                   fontSize: '16px',
// //                   fontWeight: 700,
// //                   color: '#007855',
// //                   px: 1,
// //                   fontFamily: openSansFont
// //                 }}
// //               >
// //                 {cartItem.quantity}
// //               </Typography>
// //               <IconButton onClick={handleAdd} size="small" sx={{ color: '#007855' }}>
// //                 <PlusIcon />
// //               </IconButton>
// //             </div>
// //           ) : (
// //             <button
// //               className={cls.productButton}
// //               onClick={addToCart}
// //               style={{
// //                 padding: '6px 10px',
// //                 borderRadius: '20px',
// //                 border: '2px solid #007855',
// //                 backgroundColor: '#fff',
// //                 color: '#007855',
// //                 fontWeight: 700,
// //                 cursor: 'pointer',
// //                 fontSize: 'clamp(11px, 2.5vw, 14px)',
// //                 transition: 'all 0.2s ease',
// //                 fontFamily: openSansFont,
// //                 whiteSpace: 'nowrap',
// //               }}
// //             >
// //               {btnText[locale]?.addToCart}
// //             </button>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }















// import { Box, IconButton, Typography } from '@mui/material'
// import Image from 'next/image'
// import { useRouter } from 'next/router'
// import React, { useRef } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ✅ Rasm savatga uchib boruvchi animatsiya
// function flyToCart(cardEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !cardEl) return

//   const imgEl = cardEl.querySelector('img')
//   if (!imgEl) return

//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()

//   // Rasm kloni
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

//   // Ikki frame kutib animatsiya boshlash (CSS transition ishlashi uchun)
//   requestAnimationFrame(() => {
//     requestAnimationFrame(() => {
//       const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//       const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2

//       clone.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.6s ease'
//       clone.style.transform = `translate(${toX}px, ${toY}px) scale(0.12)`
//       clone.style.opacity = '0'
//     })
//   })

//   // Animatsiya tugagach: klonni o'chir + savat bounce
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => {
//       cartButton.style.transform = 'scale(1)'
//     }, 130)
//   }, 720)
// }

// export default function ProductItem({ item, cls, setProductModalItem }) {
//   const dispatch = useDispatch()
//   const { cartItems } = useSelector((state) => state.cart)
//   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
//   const { currentAddress } = useSelector((state) => state.address)
//   const { locale } = useRouter()
//   const cardRef = useRef(null)

//   const openSansFont = '"Open Sans", sans-serif'

//   const isSpecialCategory = Boolean(item?.modifier_groups?.length > 0) || (() => {
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   })()

//   const addToCart = (event) => {
//     event.stopPropagation()
//     if (!currentAddress) {
//       dispatch(setOpenAddress())
//       return
//     }
//     if (isSpecialCategory) {
//       setProductModalItem(item)
//       return
//     }

//     // ✅ Savatga qo'sh
//     dispatch(addToCartAction(item))

//     // ✅ Animatsiya
//     flyToCart(cardRef.current)


//   }

//   const handleSubtract = (event) => {
//     event.stopPropagation()
//     if (cartItem.quantity !== 1) {
//       dispatch(reduceCartItemQuantityAction(item))
//     } else {
//       dispatch(removeFromCartAction(item))
//     }
//   }

//   const handleAdd = (event) => {
//     event.stopPropagation()
//     dispatch(addToCartAction(item))
//   }

//   const handleItemClick = () => {
//     if (setProductModalItem) {
//       setProductModalItem(item)
//     }
//   }

//   return (
//     <div
//       ref={cardRef}
//       className={`${cls.productCard} cart-item`}
//       onClick={handleItemClick}
//       style={{
//         position: 'relative',
//         display: 'flex',
//         flexDirection: 'column',
//         cursor: 'pointer',
//         height: '100%',
//         backgroundColor: '#fff',
//         borderRadius: '16px',
//         overflow: 'hidden',
//         border: 'none',
//         fontFamily: openSansFont,
//         transition: 'all 0.3s ease',
//       }}
//     >
//       <div
//         id={item.id}
//         style={{
//           position: 'absolute',
//           top: '20%',
//           left: '50%',
//           width: '1px',
//           height: '1px',
//           opacity: 0,
//           pointerEvents: 'none'
//         }}
//       />

//       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
//         <Image
//           loader={() => dynamicImageLink(item.dlvimg)}
//           src={dynamicImageLink(item.dlvimg)}
//           alt={item.title}
//           layout="fill"
//           objectFit="contain"
//           unoptimized
//         />
//       </Box>

//       <div
//         className={cls.productBody}
//         style={{
//           display: 'flex',
//           flexDirection: 'column',
//           flexGrow: 1,
//           padding: '16px 14px',
//           backgroundColor: '#fff',
//         }}
//       >
//         <div className={cls.productTexts} style={{ marginBottom: '12px' }}>
//           <Typography
//             variant="h3"
//             sx={{
//               fontWeight: 800,
//               fontSize: { xs: '13px', sm: '16px', md: '20px' },
//               color: '#000',
//               lineHeight: '1.2',
//               marginBottom: { xs: '3px', md: '6px' },
//               fontFamily: openSansFont,
//               display: '-webkit-box',
//               WebkitLineClamp: 2,
//               WebkitBoxOrient: 'vertical',
//               overflow: 'hidden'
//             }}
//           >
//             {item.title}
//           </Typography>

//           <Box height={38} overflow="hidden">
//             <Typography
//               variant="body2"
//               sx={{
//                 fontSize: '13px',
//                 color: '#666',
//                 fontFamily: openSansFont,
//                 lineHeight: '1.4',
//                 fontWeight: 400
//               }}
//               dangerouslySetInnerHTML={{ __html: item.desc }}
//             />
//           </Box>
//         </div>

//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             marginTop: 'auto',
//             gap: '8px',
//           }}
//         >
//           <Typography
//             variant="h2"
//             sx={{
//               fontSize: { xs: '13px', sm: '15px', md: '18px' },
//               fontWeight: 800,
//               color: 'rgb(7, 120, 85)',
//               fontFamily: openSansFont,
//               lineHeight: 1.1,
//             }}
//           >
//             {numberToPrice(item.dprice.slice(0, -3))}
//           </Typography>

//           {cartItem ? (
//             <div
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 height: 'clamp(32px, 8vw, 42px)',
//                 border: '2px solid #007855',
//                 borderRadius: '25px',
//                 padding: '0 2px',
//                 backgroundColor: '#fff'
//               }}
//             >
//               <IconButton onClick={handleSubtract} size="small" sx={{ color: '#007855' }}>
//                 <MinusIcon />
//               </IconButton>
//               <Typography
//                 sx={{
//                   fontSize: '16px',
//                   fontWeight: 700,
//                   color: '#007855',
//                   px: 1,
//                   fontFamily: openSansFont
//                 }}
//               >
//                 {cartItem.quantity}
//               </Typography>
//               <IconButton onClick={handleAdd} size="small" sx={{ color: '#007855' }}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button
//               className={cls.productButton}
//               onClick={addToCart}
//               style={{
//                 padding: '6px 10px',
//                 borderRadius: '20px',
//                 border: '2px solid #007855',
//                 backgroundColor: '#fff',
//                 color: '#007855',
//                 fontWeight: 700,
//                 cursor: 'pointer',
//                 fontSize: 'clamp(11px, 2.5vw, 14px)',
//                 transition: 'all 0.2s ease',
//                 fontFamily: openSansFont,
//                 whiteSpace: 'nowrap',
//               }}
//             >
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }





// import { Box, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material'
// import Image from 'next/image'
// import { useRouter } from 'next/router'
// import React, { useRef } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function flyToCart(cardEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !cardEl) return
//   const imgEl = cardEl.querySelector('img')
//   if (!imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position: fixed; z-index: 99999; pointer-events: none;
//     border-radius: 50%; object-fit: contain; background: #fff;
//     box-shadow: 0 4px 20px rgba(0,0,0,0.2);
//     width: ${imgRect.width}px; height: ${imgRect.height}px;
//     top: ${imgRect.top}px; left: ${imgRect.left}px;
//     opacity: 1; transition: none;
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

// export default function ProductItem({ item, cls, setProductModalItem }) {
//   const dispatch = useDispatch()
//   const { cartItems } = useSelector((state) => state.cart)
//   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
//   const { currentAddress } = useSelector((state) => state.address)
//   const { locale } = useRouter()
//   const cardRef = useRef(null)

//   const theme = useTheme()
//   const isMobile = useMediaQuery('(max-width:480px)')

//   const openSansFont = '"Open Sans", sans-serif'

//   const isSpecialCategory = Boolean(item?.modifier_groups?.length > 0) || (() => {
//     const title = item?.title?.toLowerCase() || ''
//     const catName = item?.category_name?.toLowerCase() || ''
//     return (
//       title.includes('kombo') || title.includes('combo') ||
//       title.includes('set') || title.includes('juftlik') ||
//       catName.includes('combo') || catName.includes('kombo') ||
//       catName.includes('set') || catName.includes('juftlik')
//     )
//   })()

//   const addToCart = (event) => {
//     event.stopPropagation()
//     if (!currentAddress) { dispatch(setOpenAddress()); return }
//     if (isSpecialCategory) { setProductModalItem(item); return }
//     dispatch(addToCartAction(item))
//     flyToCart(cardRef.current)
//   }

//   const handleSubtract = (event) => {
//     event.stopPropagation()
//     cartItem.quantity !== 1
//       ? dispatch(reduceCartItemQuantityAction(item))
//       : dispatch(removeFromCartAction(item))
//   }

//   const handleAdd = (event) => {
//     event.stopPropagation()
//     dispatch(addToCartAction(item))
//   }

//   const handleItemClick = () => {
//     if (setProductModalItem) setProductModalItem(item)
//   }

//   return (
//     <div
//       ref={cardRef}
//       className={`${cls.productCard} cart-item`}
//       onClick={handleItemClick}
//       style={{
//         position: 'relative',
//         display: 'flex',
//         flexDirection: 'column',
//         cursor: 'pointer',
//         height: '100%',
//         backgroundColor: '#fff',
//         borderRadius: '16px',
//         overflow: 'hidden',
//         border: 'none',
//         fontFamily: openSansFont,
//         transition: 'all 0.3s ease',
//       }}
//     >
//       <div id={item.id} style={{ position: 'absolute', top: '20%', left: '50%', width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }} />

//       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
//         <Image
//           loader={() => dynamicImageLink(item.dlvimg)}
//           src={dynamicImageLink(item.dlvimg)}
//           alt={item.title}
//           layout="fill"
//           objectFit="contain"
//           unoptimized
//         />
//       </Box>

//       <div className={cls.productBody} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, padding: isMobile ? '10px' : '16px 14px', backgroundColor: '#fff' }}>
//         <div className={cls.productTexts} style={{ marginBottom: isMobile ? '8px' : '12px' }}>
//           <Typography
//             variant="h3"
//             sx={{
//               fontWeight: 800,
//               fontSize: { xs: '13px', sm: '16px', md: '20px' },
//               color: '#000',
//               lineHeight: '1.2',
//               marginBottom: { xs: '3px', md: '6px' },
//               fontFamily: openSansFont,
//               display: '-webkit-box',
//               WebkitLineClamp: 2,
//               WebkitBoxOrient: 'vertical',
//               overflow: 'hidden'
//             }}
//           >
//             {item.title}
//           </Typography>

//           <Box height={38} overflow="hidden">
//             <Typography
//               variant="body2"
//               sx={{ fontSize: '13px', color: '#666', fontFamily: openSansFont, lineHeight: '1.4', fontWeight: 400 }}
//               dangerouslySetInnerHTML={{ __html: item.desc }}
//             />
//           </Box>
//         </div>

//         {/* ── NARX + TUGMA ── */}
//         <div
//           style={{
//             display: 'flex',
//             // Mobilda column (narx ustida, tugma pastida), desktopda row
//             flexDirection: isMobile ? 'column' : 'row',
//             alignItems: isMobile ? 'flex-start' : 'center',
//             justifyContent: isMobile ? 'flex-start' : 'space-between',
//             marginTop: 'auto',
//             gap: isMobile ? '6px' : '8px',
//           }}
//         >
//           {/* Narx */}
//           <Typography
//             variant="h2"
//             sx={{
//               fontSize: { xs: '13px', sm: '15px', md: '18px' },
//               fontWeight: 800,
//               color: 'rgb(7, 120, 85)',
//               fontFamily: openSansFont,
//               lineHeight: 1.1,
//             }}
//           >
//             {numberToPrice(item.dprice.slice(0, -3))}
//           </Typography>

//           {/* Tugma yoki Counter */}
//           {cartItem ? (
//             <div
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 height: isMobile ? '32px' : 'clamp(32px, 8vw, 42px)',
//                 border: '2px solid #007855',
//                 borderRadius: '25px',
//                 padding: '0 2px',
//                 backgroundColor: '#fff'
//               }}
//             >
//               <IconButton onClick={handleSubtract} size="small" sx={{ color: '#007855', p: isMobile ? '2px' : '8px' }}>
//                 <MinusIcon />
//               </IconButton>
//               <Typography sx={{ fontSize: isMobile ? '13px' : '16px', fontWeight: 700, color: '#007855', px: isMobile ? '6px' : 1, fontFamily: openSansFont }}>
//                 {cartItem.quantity}
//               </Typography>
//               <IconButton onClick={handleAdd} size="small" sx={{ color: '#007855', p: isMobile ? '2px' : '8px' }}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button
//               className={cls.productButton}
//               onClick={addToCart}
//               style={{
//                 padding: isMobile ? '5px 10px' : '6px 10px',
//                 borderRadius: '20px',
//                 border: '2px solid #007855',
//                 backgroundColor: '#fff',
//                 color: '#007855',
//                 fontWeight: 700,
//                 cursor: 'pointer',
//                 fontSize: isMobile ? '11px' : 'clamp(11px, 2.5vw, 14px)',
//                 transition: 'all 0.2s ease',
//                 fontFamily: openSansFont,
//                 whiteSpace: 'nowrap',
//               }}
//             >
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }








// import { Box, IconButton, Typography, useMediaQuery } from '@mui/material'
// import Image from 'next/image'
// import { useRouter } from 'next/router'
// import React, { useRef } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function flyToCart(cardEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !cardEl) return
//   const imgEl = cardEl.querySelector('img')
//   if (!imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position: fixed; z-index: 99999; pointer-events: none;
//     border-radius: 50%; object-fit: contain; background: #fff;
//     box-shadow: 0 4px 20px rgba(0,0,0,0.2);
//     width: ${imgRect.width}px; height: ${imgRect.height}px;
//     top: ${imgRect.top}px; left: ${imgRect.left}px;
//     opacity: 1; transition: none;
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

// // ─── Narxni to'g'ri olish: parseFloat, slice emas ────────────────────────────
// function getDisplayPrice(item) {
//   if (item?.dprice) return parseFloat(item.dprice)
//   return item?.price?.deliveryPrice || item?.price?.salePrice || 0
// }

// export default function ProductItem({ item, cls, setProductModalItem }) {
//   const dispatch = useDispatch()
//   const { cartItems } = useSelector((state) => state.cart)
//   const cartItem = cartItems && cartItems.find((data) => data.id === item.id)
//   const { currentAddress } = useSelector((state) => state.address)
//   const { locale } = useRouter()
//   const cardRef = useRef(null)

//   const isMobile = useMediaQuery('(max-width:480px)')
//   const openSansFont = '"Open Sans", sans-serif'

//   const isSpecialCategory =
//     Boolean(item?.modifier_groups?.length > 0) ||
//     (() => {
//       const title = item?.title?.toLowerCase() || ''
//       const catName = item?.category_name?.toLowerCase() || ''
//       return (
//         title.includes('kombo') ||
//         title.includes('combo') ||
//         title.includes('set') ||
//         title.includes('juftlik') ||
//         catName.includes('combo') ||
//         catName.includes('kombo') ||
//         catName.includes('set') ||
//         catName.includes('juftlik')
//       )
//     })()

//   // ─── Savatga qo'shish (birinchi marta) ──────────────────────────────────────
//   // Special bo'lsa — modal ochiladi
//   // Oddiy bo'lsa — to'g'ridan qo'shiladi
//   const addToCart = (event) => {
//     event.stopPropagation()
//     if (!currentAddress) { dispatch(setOpenAddress()); return }
//     if (isSpecialCategory) { setProductModalItem(item); return }
//     dispatch(addToCartAction(item))
//     flyToCart(cardRef.current)
//   }

//   const handleSubtract = (event) => {
//     event.stopPropagation()
//     cartItem.quantity !== 1
//       ? dispatch(reduceCartItemQuantityAction(item))
//       : dispatch(removeFromCartAction(item))
//   }

//   // ─── + tugmasi ───────────────────────────────────────────────────────────────
//   // Special category bo'lsa — modal ochiladi (saqlangan modifierlar + narx bilan)
//   // Oddiy bo'lsa — cartItem (saqlangan dprice bilan) qo'shiladi
//   const handleAdd = (event) => {
//     event.stopPropagation()
//     if (isSpecialCategory) {
//       // Modal ochiladi — foydalanuvchi o'zi modiflarni tanlab savatga qo'shadi
//       // Yoki cartItem da saqlangan dprice bilan qo'shamiz (modifier narxi ichida)
//       if (cartItem) {
//         // cartItem da modal orqali saqlangan dprice (totalPrice) bor — shuni ishlatamiz
//         dispatch(addToCartAction(cartItem))
//       } else {
//         setProductModalItem(item)
//       }
//       return
//     }
//     dispatch(addToCartAction(item))
//   }

//   const handleItemClick = () => {
//     if (setProductModalItem) setProductModalItem(item)
//   }

//   // ─── Ko'rsatiladigan narx ────────────────────────────────────────────────────
//   // cartItem mavjud bo'lsa — u saqlangan (modifier + base) narxni ishlatadi
//   // Aks holda — itemning o'z narxi
//   const displayPrice = cartItem
//     ? parseFloat(cartItem.dprice || 0)
//     : getDisplayPrice(item)

//   return (
//     <div
//       ref={cardRef}
//       className={`${cls.productCard} cart-item`}
//       onClick={handleItemClick}
//       style={{
//         position: 'relative',
//         display: 'flex',
//         flexDirection: 'column',
//         cursor: 'pointer',
//         height: '100%',
//         backgroundColor: '#fff',
//         borderRadius: '16px',
//         overflow: 'hidden',
//         border: 'none',
//         fontFamily: openSansFont,
//         transition: 'all 0.3s ease',
//       }}
//     >
//       <div
//         id={item.id}
//         style={{
//           position: 'absolute',
//           top: '20%',
//           left: '50%',
//           width: '1px',
//           height: '1px',
//           opacity: 0,
//           pointerEvents: 'none',
//         }}
//       />

//       <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
//         <Image
//           loader={() => dynamicImageLink(item.dlvimg)}
//           src={dynamicImageLink(item.dlvimg)}
//           alt={item.title}
//           layout='fill'
//           objectFit='contain'
//           unoptimized
//         />
//       </Box>

//       <div
//         className={cls.productBody}
//         style={{
//           display: 'flex',
//           flexDirection: 'column',
//           flexGrow: 1,
//           padding: isMobile ? '10px' : '16px 14px',
//           backgroundColor: '#fff',
//         }}
//       >
//         <div className={cls.productTexts} style={{ marginBottom: isMobile ? '8px' : '12px' }}>
//           <Typography
//             variant='h3'
//             sx={{
//               fontWeight: 800,
//               fontSize: { xs: '13px', sm: '16px', md: '20px' },
//               color: '#000',
//               lineHeight: '1.2',
//               marginBottom: { xs: '3px', md: '6px' },
//               fontFamily: openSansFont,
//               display: '-webkit-box',
//               WebkitLineClamp: 2,
//               WebkitBoxOrient: 'vertical',
//               overflow: 'hidden',
//             }}
//           >
//             {item.title}
//           </Typography>

//           <Box height={38} overflow='hidden'>
//             <Typography
//               variant='body2'
//               sx={{
//                 fontSize: '13px',
//                 color: '#666',
//                 fontFamily: openSansFont,
//                 lineHeight: '1.4',
//                 fontWeight: 400,
//               }}
//               dangerouslySetInnerHTML={{ __html: item.desc }}
//             />
//           </Box>
//         </div>

//         {/* ── NARX + TUGMA ── */}
//         <div
//           style={{
//             display: 'flex',
//             flexDirection: isMobile ? 'column' : 'row',
//             alignItems: isMobile ? 'flex-start' : 'center',
//             justifyContent: isMobile ? 'flex-start' : 'space-between',
//             marginTop: 'auto',
//             gap: isMobile ? '6px' : '8px',
//           }}
//         >
//           {/* ✅ TUZATILDI: parseFloat — slice emas */}
//           <Typography
//             variant='h2'
//             sx={{
//               fontSize: { xs: '13px', sm: '15px', md: '18px' },
//               fontWeight: 800,
//               color: 'rgb(7, 120, 85)',
//               fontFamily: openSansFont,
//               lineHeight: 1.1,
//             }}
//           >
//             {numberToPrice(getDisplayPrice(item))}
//           </Typography>

//           {/* Tugma yoki Counter */}
//           {cartItem ? (
//             <div
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 height: isMobile ? '32px' : 'clamp(32px, 8vw, 42px)',
//                 border: '2px solid #007855',
//                 borderRadius: '25px',
//                 padding: '0 2px',
//                 backgroundColor: '#fff',
//               }}
//             >
//               <IconButton
//                 onClick={handleSubtract}
//                 size='small'
//                 sx={{ color: '#007855', p: isMobile ? '2px' : '8px' }}
//               >
//                 <MinusIcon />
//               </IconButton>
//               <Typography
//                 sx={{
//                   fontSize: isMobile ? '13px' : '16px',
//                   fontWeight: 700,
//                   color: '#007855',
//                   px: isMobile ? '6px' : 1,
//                   fontFamily: openSansFont,
//                 }}
//               >
//                 {cartItem.quantity}
//               </Typography>
//               {/* ✅ TUZATILDI: special bo'lsa modal ochiladi, aks holda oddiy qo'shiladi */}
//               <IconButton
//                 onClick={handleAdd}
//                 size='small'
//                 sx={{ color: '#007855', p: isMobile ? '2px' : '8px' }}
//               >
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button
//               className={cls.productButton}
//               onClick={addToCart}
//               style={{
//                 padding: isMobile ? '5px 10px' : '6px 10px',
//                 borderRadius: '20px',
//                 border: '2px solid #007855',
//                 backgroundColor: '#fff',
//                 color: '#007855',
//                 fontWeight: 700,
//                 cursor: 'pointer',
//                 fontSize: isMobile ? '11px' : 'clamp(11px, 2.5vw, 14px)',
//                 transition: 'all 0.2s ease',
//                 fontFamily: openSansFont,
//                 whiteSpace: 'nowrap',
//               }}
//             >
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }




import { Box, IconButton, Typography, useMediaQuery } from '@mui/material'
import Image from 'next/image'
import { useRouter } from 'next/router'
import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { btnText } from '../../mock/menu'
import {
  addToCartAction,
  reduceCartItemQuantityAction,
  removeFromCartAction,
} from '../../store/actions/cartActions/cartActions'
import { numberToPrice } from '../../utils/numberToPrice'
import { MinusIcon, PlusIcon } from '../Icons'
import { setOpenAddress } from '../../store/actions/addressActions/addressActions'
import dynamicImageLink from '../../utils/dynamicImageLink'

function flyToCart(cardEl) {
  const cartButton = document.getElementById('cartButton')
  if (!cartButton || !cardEl) return
  const imgEl = cardEl.querySelector('img')
  if (!imgEl) return
  const imgRect = imgEl.getBoundingClientRect()
  const cartRect = cartButton.getBoundingClientRect()
  const clone = document.createElement('img')
  clone.src = imgEl.src
  clone.style.cssText = `
    position: fixed; z-index: 99999; pointer-events: none;
    border-radius: 50%; object-fit: contain; background: #fff;
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    width: ${imgRect.width}px; height: ${imgRect.height}px;
    top: ${imgRect.top}px; left: ${imgRect.left}px;
    opacity: 1; transition: none;
  `
  document.body.appendChild(clone)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
      const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
      clone.style.transition = 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.6s ease'
      clone.style.transform = `translate(${toX}px, ${toY}px) scale(0.12)`
      clone.style.opacity = '0'
    })
  })
  setTimeout(() => {
    clone.remove()
    cartButton.style.transition = 'transform 0.12s ease'
    cartButton.style.transform = 'scale(1.2)'
    setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
  }, 720)
}

function getDisplayPrice(item) {
  if (item?.dprice) return parseFloat(item.dprice)
  return item?.price?.deliveryPrice || item?.price?.salePrice || 0
}

export default function ProductItem({ item, cls, setProductModalItem }) {
  const dispatch = useDispatch()
  const { cartItems } = useSelector((state) => state.cart)
  const { currentAddress } = useSelector((state) => state.address)
  const { locale } = useRouter()
  const cardRef = useRef(null)

  const isMobile = useMediaQuery('(max-width:480px)')
  const openSansFont = '"Open Sans", sans-serif'

  const isSpecialCategory =
    Boolean(item?.modifier_groups?.length > 0) ||
    (() => {
      const title = item?.title?.toLowerCase() || ''
      const catName = item?.category_name?.toLowerCase() || ''
      return (
        title.includes('kombo') ||
        title.includes('combo') ||
        title.includes('set') ||
        title.includes('juftlik') ||
        catName.includes('combo') ||
        catName.includes('kombo') ||
        catName.includes('set') ||
        catName.includes('juftlik')
      )
    })()

  // ─── Ushbu mahsulotning savattagi BARCHA instancelarini olish ─────────────
  // Special category bo'lsa, originalId bo'yicha topamiz
  // Oddiy bo'lsa — id bo'yicha
  const cartInstances = isSpecialCategory
    ? cartItems?.filter((c) => c.originalId === item.id) || []
    : cartItems?.filter((c) => c.id === item.id) || []

  // Jami savattagi soni (barcha instancelar yig'indisi)
  const totalQtyInCart = cartInstances.reduce((sum, c) => sum + (c.quantity || 1), 0)

  // Birinchi instance (oddiy mahsulot uchun)
  const cartItem = cartInstances[0] || null

  // ─── Savatga qo'shish (birinchi marta) ──────────────────────────────────────
  const addToCart = (event) => {
    event.stopPropagation()
    if (!currentAddress) { dispatch(setOpenAddress()); return }
    // Special bo'lsa — har doim modal ochiladi (modifier tanlash uchun)
    if (isSpecialCategory) { setProductModalItem(item); return }
    dispatch(addToCartAction(item))
    flyToCart(cardRef.current)
  }

  const handleSubtract = (event) => {
    event.stopPropagation()
    if (!isSpecialCategory) {
      // Oddiy mahsulot — standart kamaytirish
      cartItem?.quantity !== 1
        ? dispatch(reduceCartItemQuantityAction(item))
        : dispatch(removeFromCartAction(item))
      return
    }
    // Special — oxirgi instanceni topib, uning quantity ni kamaytiramiz yoki o'chiramiz
    if (cartInstances.length === 0) return
    const lastInstance = cartInstances[cartInstances.length - 1]
    if (lastInstance.quantity === 1) {
      dispatch(removeFromCartAction(lastInstance))
    } else {
      dispatch(reduceCartItemQuantityAction(lastInstance))
    }
  }

  // ─── + tugmasi: SPECIAL bo'lsa DOIM modal ochiladi ────────────────────────
  // Foydalanuvchi modifikatorlarni tanlab, "Savatga" bosganda yangi instance qo'shiladi
  const handleAdd = (event) => {
    event.stopPropagation()
    if (isSpecialCategory) {
      // Har safar + bosganda modal ochiladi — yangi modif tanlash imkoni
      setProductModalItem(item)
      return
    }
    // Oddiy mahsulot
    dispatch(addToCartAction(item))
  }

  const handleItemClick = () => {
    if (setProductModalItem) setProductModalItem(item)
  }

  return (
    <div
      ref={cardRef}
      className={`${cls.productCard} cart-item`}
      onClick={handleItemClick}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        height: '100%',
        backgroundColor: '#fff',
        borderRadius: '16px',
        overflow: 'hidden',
        border: 'none',
        fontFamily: openSansFont,
        transition: 'all 0.3s ease',
      }}
    >
      <div
        id={item.id}
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          width: '1px',
          height: '1px',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />

      <Box sx={{ position: 'relative', width: '100%', paddingTop: '80%', backgroundColor: '#fff' }}>
        <Image
          loader={() => dynamicImageLink(item.dlvimg)}
          src={dynamicImageLink(item.dlvimg)}
          alt={item.title}
          layout='fill'
          objectFit='contain'
          unoptimized
        />
      </Box>

      <div
        className={cls.productBody}
        style={{
          display: 'flex',
          flexDirection: 'column',
          flexGrow: 1,
          padding: isMobile ? '10px' : '16px 14px',
          backgroundColor: '#fff',
        }}
      >
        <div className={cls.productTexts} style={{ marginBottom: isMobile ? '8px' : '12px' }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 800,
              fontSize: { xs: '13px', sm: '16px', md: '20px' },
              color: '#000',
              lineHeight: '1.2',
              marginBottom: { xs: '3px', md: '6px' },
              fontFamily: openSansFont,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {item.title}
          </Typography>

          <Box height={38} overflow='hidden'>
            <Typography
              variant='body2'
              sx={{
                fontSize: '13px',
                color: '#666',
                fontFamily: openSansFont,
                lineHeight: '1.4',
                fontWeight: 400,
              }}
              dangerouslySetInnerHTML={{ __html: item.desc }}
            />
          </Box>
        </div>

        {/* ── NARX + TUGMA ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'flex-start' : 'center',
            justifyContent: isMobile ? 'flex-start' : 'space-between',
            marginTop: 'auto',
            gap: isMobile ? '6px' : '8px',
          }}
        >
          <Typography
            variant='h2'
            sx={{
              fontSize: { xs: '13px', sm: '15px', md: '18px' },
              fontWeight: 800,
              color: 'rgb(7, 120, 85)',
              fontFamily: openSansFont,
              lineHeight: 1.1,
            }}
          >
            {numberToPrice(getDisplayPrice(item))}
          </Typography>

          {/* Tugma yoki Counter */}
          {totalQtyInCart > 0 ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                height: isMobile ? '32px' : 'clamp(32px, 8vw, 42px)',
                border: '2px solid #007855',
                borderRadius: '25px',
                padding: '0 2px',
                backgroundColor: '#fff',
              }}
            >
              <IconButton
                onClick={handleSubtract}
                size='small'
                sx={{ color: '#007855', p: isMobile ? '2px' : '8px' }}
              >
                <MinusIcon />
              </IconButton>
              <Typography
                sx={{
                  fontSize: isMobile ? '13px' : '16px',
                  fontWeight: 700,
                  color: '#007855',
                  px: isMobile ? '6px' : 1,
                  fontFamily: openSansFont,
                }}
              >
                {totalQtyInCart}
              </Typography>
              {/*
                ✅ ASOSIY: + bosganda DOIM modal ochiladi (special uchun)
                Foydalanuvchi modiflarni tanlaydi va "Savatga" bosganda
                yangi alohida instance qo'shiladi
              */}
              <IconButton
                onClick={handleAdd}
                size='small'
                sx={{ color: '#007855', p: isMobile ? '2px' : '8px' }}
              >
                <PlusIcon />
              </IconButton>
            </div>
          ) : (
            <button
              className={cls.productButton}
              onClick={addToCart}
              style={{
                padding: isMobile ? '5px 10px' : '6px 10px',
                borderRadius: '20px',
                border: '2px solid #007855',
                backgroundColor: '#fff',
                color: '#007855',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: isMobile ? '11px' : 'clamp(11px, 2.5vw, 14px)',
                transition: 'all 0.2s ease',
                fontFamily: openSansFont,
                whiteSpace: 'nowrap',
              }}
            >
              {btnText[locale]?.addToCart}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}








