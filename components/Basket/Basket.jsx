// // import React, { useEffect, useState } from 'react'
// // import { Drawer, IconButton, Typography, Box } from '@mui/material'
// // import { useRouter } from 'next/router'
// // import CloseIcon from '@mui/icons-material/Close'
// // import Image from 'next/image'
// // import nookies, { parseCookies } from 'nookies'
// // import Counter from '../Counter/Counter'
// // import cls from './Basket.module.scss'
// // import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// // import { numberToPrice } from '../../utils/numberToPrice'
// // import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// // import { clearCartAction, removeFromCartAction } from '../../store/actions/cartActions/cartActions'
// // import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// // import FullButton from '../FullButton/FullButton'
// // import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// // import EmptyBasket from './EmptyBasket'
// // import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// // import Login from '../Login/Login'
// // import dynamicImageLink from '../../utils/dynamicImageLink'

// // function Basket() {
// //   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
// //   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
// //   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
// //   const dispatch = useDispatch()
// //   const router = useRouter()
// //   const { locale } = router

// //   const [isOpenPopup, setIsOpenPopup] = useState(false)
// //   const [isOpenLogin, setIsOpenLogin] = useState(false)
// //   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
// //   const [selectedItem, setSelectedItem] = useState(null)

// //   // Login uchun kerakli state-lar
// //   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' });
// //   const [isCheckCode, setIsCheckCode] = useState(false);

// //   const closeDrawer = () => dispatch(closeCartDrawer())

// //   const removeItemFromCart = (item) => {
// //     if (cartItems.length === 1) closeDrawer()
// //     dispatch(removeFromCartAction(item))
// //     setIsOpenProductPopup(false)
// //   }

// //   return (
// //     <div className={cls.root}>
// //       <Drawer
// //         anchor='right'
// //         open={isCartOpen}
// //         onClose={closeDrawer}
// //         classes={{ paper: cls.drawerPaper }}
// //         BackdropProps={{
// //           style: {
// //             backgroundColor: 'rgba(0, 0, 0, 0.4)',
// //             backdropFilter: 'blur(8px)',
// //             WebkitBackdropFilter: 'blur(8px)'
// //           }
// //         }}
// //       >
// //         <div className={cls.externalClose} onClick={closeDrawer}>
// //           <IconButton className={cls.closeIconButton}>
// //             <CloseIcon />
// //           </IconButton>
// //         </div>

// //         {cartItems.length > 0 ? (
// //           <div className={cls.container}>
// //             <div className={cls.header}>
// //               <Typography className={cls.title}>Buyurtmangiz</Typography>
// //               <Typography className={cls.clearBtn} onClick={() => setIsOpenPopup(true)}>
// //                 Tozalash
// //               </Typography>
// //             </div>

// //             <div className={cls.scrollArea}>
// //               {cartItems.map((item) => (
// //                 <div key={item.id} className={cls.card}>
// //                   <IconButton
// //                     className={cls.cardDelete}
// //                     onClick={() => { setSelectedItem(item); setIsOpenProductPopup(true); }}
// //                   >
// //                     <CloseIcon fontSize="small" />
// //                   </IconButton>

// //                   <div className={cls.cardMain}>
// //                     <div className={cls.imageWrapper}>
// //                       <Image
// //                         src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
// //                         alt={item.title}
// //                         width={80}
// //                         height={80}
// //                         objectFit="contain"
// //                         unoptimized={true}
// //                       />
// //                     </div>
// //                     <div className={cls.info}>
// //                       <Typography className={cls.itemTitle}>{item.title}</Typography>
// //                       <Typography
// //                         className={cls.itemDescription}
// //                         sx={{
// //                           fontSize: '13px',
// //                           color: '#666',
// //                           display: '-webkit-box',
// //                           WebkitLineClamp: 2,
// //                           WebkitBoxOrient: 'vertical',
// //                           overflow: 'hidden',
// //                           lineHeight: '1.4'
// //                         }}
// //                         dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
// //                       />
// //                     </div>
// //                   </div>

// //                   <div className={cls.cardFooter}>
// //                     <Typography className={cls.itemPrice}>
// //                       {numberToPrice((item?.dprice ? item?.dprice?.slice(0, -3) : (item.price.deliveryPrice || item.price.salePrice)) * item.quantity)}
// //                     </Typography>
// //                     <div className={cls.counterWrapper}><Counter data={item} /></div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>

// //             <div className={cls.footerActions}>
// //               <div className={cls.totalRow}>
// //                 <Typography className={cls.totalLabel}>To'plam:</Typography>
// //                 <Typography className={cls.totalValue}>{numberToPrice(totalPrice)}</Typography>
// //               </div>
// //               <FullButton
// //                 text="Buyurtma berish"
// //                 onClick={() => {
// //                   const { token } = nookies.get()
// //                   if (token) { 
// //                     router.push('/checkout'); 
// //                     closeDrawer(); 
// //                   } else {
// //                     setIsOpenLogin(true);
// //                   }
// //                 }}
// //               />
// //             </div>
// //           </div>
// //         ) : (
// //           <EmptyBasket closeDrawer={closeDrawer} />
// //         )}
// //       </Drawer>

// //       {/* MODAL OYNALAR */}
// //       <ConfirmationPopup
// //         open={isOpenPopup}
// //         onClose={() => setIsOpenPopup(false)}
// //         clearCart={() => {
// //           dispatch(clearCartAction());
// //           setIsOpenPopup(false);
// //           closeDrawer();
// //         }}
// //       />

// //       <DeletePopup 
// //         open={isOpenProductPopup} 
// //         onClose={() => setIsOpenProductPopup(false)} 
// //         clearProduct={removeItemFromCart} 
// //         selectedItem={selectedItem} 
// //       />

// //       <Login 
// //         open={isOpenLogin} 
// //         onClose={() => setIsOpenLogin(false)} 
// //         setOpenLoginDialog={setIsOpenLogin}
// //         data={authData}           // DATA UZATILDI
// //         setData={setAuthData}     // SETDATA FUNKSIYASI UZATILDI
// //         isCheckCode={isCheckCode} 
// //         setIsCheckCode={setIsCheckCode} 
// //       />
// //     </div>
// //   )
// // }

// // export default Basket



// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies, { parseCookies } from 'nookies'
// import Counter from '../Counter/Counter'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const { locale } = router

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)

//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   // Modifier item uchun alohida mini karta
//   const ModifierBadge = ({ item }) => (
//     <div style={{
//       display: 'flex',
//       alignItems: 'center',
//       gap: 6,
//       padding: '4px 8px',
//       backgroundColor: '#f0faf6',
//       borderRadius: 8,
//       border: '1px solid #d0ede3',
//       marginTop: 4,
//     }}>
//       <Image
//         src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//         alt={item.title}
//         width={24}
//         height={24}
//         objectFit="contain"
//         unoptimized
//       />
//       <Typography style={{ fontSize: 12, color: '#007855', fontWeight: 600 }}>
//         {item.title}
//       </Typography>
//       <IconButton
//         size="small"
//         style={{ padding: 2, marginLeft: 'auto' }}
//         onClick={() => dispatch(removeFromCartAction(item))}
//       >
//         <CloseIcon style={{ fontSize: 12, color: '#999' }} />
//       </IconButton>
//     </div>
//   )

//   // Oddiy itemlar (modifier emas)
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')
//   // Modifier itemlar
//   const modifierItems = cartItems.filter(i => i.type === 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0, 0, 0, 0.4)',
//             backdropFilter: 'blur(8px)',
//             WebkitBackdropFilter: 'blur(8px)'
//           }
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div className={cls.container}>
//             <div className={cls.header}>
//               <Typography className={cls.title}>Buyurtmangiz</Typography>
//               <Typography className={cls.clearBtn} onClick={() => setIsOpenPopup(true)}>
//                 Tozalash
//               </Typography>
//             </div>

//             <div className={cls.scrollArea}>
//               {regularItems.map((item) => (
//                 <div key={item.id} className={cls.card}>
//                   <IconButton
//                     className={cls.cardDelete}
//                     onClick={() => { setSelectedItem(item); setIsOpenProductPopup(true) }}
//                   >
//                     <CloseIcon fontSize="small" />
//                   </IconButton>

//                   <div className={cls.cardMain}>
//                     <div className={cls.imageWrapper}>
//                       <Image
//                         src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                         alt={item.title}
//                         width={80}
//                         height={80}
//                         objectFit="contain"
//                         unoptimized={true}
//                       />
//                     </div>
//                     <div className={cls.info}>
//                       <Typography className={cls.itemTitle}>{item.title}</Typography>
//                       <Typography
//                         className={cls.itemDescription}
//                         sx={{
//                           fontSize: '13px',
//                           color: '#666',
//                           display: '-webkit-box',
//                           WebkitLineClamp: 2,
//                           WebkitBoxOrient: 'vertical',
//                           overflow: 'hidden',
//                           lineHeight: '1.4'
//                         }}
//                         dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                       />

//                       {/* Shu itemga tegishli modifierlar — badge ko'rinishida */}
//                       {modifierItems.length > 0 && (
//                         <div style={{ marginTop: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
//                           {modifierItems.map(mod => (
//                             <ModifierBadge key={mod.id} item={mod} />
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                   <div className={cls.cardFooter}>
//                     <Typography className={cls.itemPrice}>
//                       {numberToPrice((item?.dprice ? item?.dprice?.slice(0, -3) : (item.price.deliveryPrice || item.price.salePrice)) * item.quantity)}
//                     </Typography>
//                     <div className={cls.counterWrapper}><Counter data={item} /></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className={cls.footerActions}>
//               <div className={cls.totalRow}>
//                 <Typography className={cls.totalLabel}>To'plam:</Typography>
//                 <Typography className={cls.totalValue}>{numberToPrice(totalPrice)}</Typography>
//               </div>
//               <FullButton
//                 text="Buyurtma berish"
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) {
//                     router.push('/checkout')
//                     closeDrawer()
//                   } else {
//                     setIsOpenLogin(true)
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />

//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />

//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div>
//   )
// }

// export default Basket




// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies, { parseCookies } from 'nookies'
// import Counter from '../Counter/Counter'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const { locale } = router

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)

//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   // Modifier item — 2 ustunli grid, x yo'q
//   const ModifierBadge = ({ item }) => (
//     <div style={{
//       display: 'flex',
//       alignItems: 'center',
//       gap: 8,
//       padding: '6px 10px',
//       backgroundColor: '#f0faf6',
//       borderRadius: 10,
//       border: '1px solid #c8ece1',
//       width: '100%',
//       boxSizing: 'border-box',
//       overflow: 'hidden',
//     }}>
//       <Image
//         src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//         alt={item.title}
//         width={28}
//         height={28}
//         objectFit="contain"
//         unoptimized
//       />
//       <Typography style={{ fontSize: 12, color: '#007855', fontWeight: 600, lineHeight: 1.3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
//         {item.title}
//       </Typography>
//     </div>
//   )

//   // Oddiy itemlar (modifier emas)
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')
//   // Modifier itemlar
//   const modifierItems = cartItems.filter(i => i.type === 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0, 0, 0, 0.4)',
//             backdropFilter: 'blur(8px)',
//             WebkitBackdropFilter: 'blur(8px)'
//           }
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div className={cls.container}>
//             <div className={cls.header}>
//               <Typography className={cls.title}>Buyurtmangiz</Typography>
//               <Typography className={cls.clearBtn} onClick={() => setIsOpenPopup(true)}>
//                 Tozalash
//               </Typography>
//             </div>

//             <div className={cls.scrollArea}>
//               {regularItems.map((item) => (
//                 <div key={item.id} className={cls.card}>
//                   <IconButton
//                     className={cls.cardDelete}
//                     onClick={() => { setSelectedItem(item); setIsOpenProductPopup(true) }}
//                   >
//                     <CloseIcon fontSize="small" />
//                   </IconButton>

//                   <div className={cls.cardMain} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
//                     {/* Yuqori qator: rasm + nom + tavsif */}
//                     <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%' }}>
//                       <div className={cls.imageWrapper} style={{ flexShrink: 0 }}>
//                         <Image
//                           src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                           alt={item.title}
//                           width={80}
//                           height={80}
//                           objectFit="contain"
//                           unoptimized={true}
//                         />
//                       </div>
//                       <div style={{ flex: 1, minWidth: 0 }}>
//                         <Typography className={cls.itemTitle}>{item.title}</Typography>
//                         <Typography
//                           className={cls.itemDescription}
//                           sx={{
//                             fontSize: '13px',
//                             color: '#666',
//                             display: '-webkit-box',
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: 'vertical',
//                             overflow: 'hidden',
//                             lineHeight: '1.4'
//                           }}
//                           dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                         />
//                       </div>
//                     </div>

//                     {/* Modifierlar — rasm tagida to'liq kenglikda 2 ustun */}
//                     {modifierItems.length > 0 && (
//                       <div style={{
//                         marginTop: 8,
//                         display: 'grid',
//                         gridTemplateColumns: '1fr 1fr',
//                         gap: 6,
//                         width: '100%',
//                       }}>
//                         {modifierItems.map(mod => (
//                           <ModifierBadge key={mod.id} item={mod} />
//                         ))}
//                       </div>
//                     )}
//                   </div>

//                   <div className={cls.cardFooter}>
//                     <Typography className={cls.itemPrice}>
//                       {numberToPrice((item?.dprice ? item?.dprice?.slice(0, -3) : (item.price.deliveryPrice || item.price.salePrice)) * item.quantity)}
//                     </Typography>
//                     <div className={cls.counterWrapper}><Counter data={item} /></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className={cls.footerActions}>
//               <div className={cls.totalRow}>
//                 <Typography className={cls.totalLabel}>To'plam:</Typography>
//                 <Typography className={cls.totalValue}>{numberToPrice(totalPrice)}</Typography>
//               </div>
//               <FullButton
//                 text="Buyurtma berish"
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) {
//                     router.push('/checkout')
//                     closeDrawer()
//                   } else {
//                     setIsOpenLogin(true)
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />

//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />

//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div>
//   )
// }

// export default Basket

















// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies, { parseCookies } from 'nookies'
// import Counter from '../Counter/Counter'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const { locale } = router

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)

//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   // Modifier item — 2 ustunli grid, x yo'q
//   const ModifierBadge = ({ item }) => (
//     <div style={{
//       display: 'flex',
//       alignItems: 'center',
//       gap: 8,
//       padding: '6px 10px',
//       backgroundColor: '#f0faf6',
//       borderRadius: 10,
//       border: '1px solid #c8ece1',
//       width: '100%',
//       boxSizing: 'border-box',
//       overflow: 'hidden',
//     }}>
//       <Image
//         src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//         alt={item.title}
//         width={28}
//         height={28}
//         objectFit="contain"
//         unoptimized
//       />
//       <Typography style={{ fontSize: 12, color: '#007855', fontWeight: 600, lineHeight: 1.3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
//         {item.title}
//       </Typography>
//     </div>
//   )

//   // Oddiy itemlar (modifier emas)
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')
//   // Modifier itemlar
//   const modifierItems = cartItems.filter(i => i.type === 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0, 0, 0, 0.4)',
//             backdropFilter: 'blur(8px)',
//             WebkitBackdropFilter: 'blur(8px)'
//           }
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div className={cls.container}>
//             <div className={cls.header}>
//               <Typography className={cls.title}>Buyurtmangiz</Typography>
//               <Typography className={cls.clearBtn} onClick={() => setIsOpenPopup(true)}>
//                 Tozalash
//               </Typography>
//             </div>

//             <div className={cls.scrollArea}>
//               {regularItems.map((item) => (
//                 <div key={item.id} className={cls.card}>
//                   <IconButton
//                     className={cls.cardDelete}
//                     onClick={() => { setSelectedItem(item); setIsOpenProductPopup(true) }}
//                   >
//                     <CloseIcon fontSize="small" />
//                   </IconButton>

//                   <div className={cls.cardMain} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
//                     {/* Yuqori qator: rasm + nom + tavsif */}
//                     <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%' }}>
//                       <div className={cls.imageWrapper} style={{ flexShrink: 0 }}>
//                         <Image
//                           src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                           alt={item.title}
//                           width={80}
//                           height={80}
//                           objectFit="contain"
//                           unoptimized={true}
//                         />
//                       </div>
//                       <div style={{ flex: 1, minWidth: 0 }}>
//                         <Typography className={cls.itemTitle}>{item.title}</Typography>
//                         <Typography
//                           className={cls.itemDescription}
//                           sx={{
//                             fontSize: '13px',
//                             color: '#666',
//                             display: '-webkit-box',
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: 'vertical',
//                             overflow: 'hidden',
//                             lineHeight: '1.4'
//                           }}
//                           dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                         />
//                       </div>
//                     </div>

//                     {/* Modifierlar — faqat shu item ga tegishlilar */}
//                     {(() => {
//                       const myMods = modifierItems.filter(mod => mod.parentId === item.id)
//                       return myMods.length > 0 ? (
//                         <div style={{
//                           marginTop: 8,
//                           display: 'grid',
//                           gridTemplateColumns: '1fr 1fr',
//                           gap: 6,
//                           width: '100%',
//                         }}>
//                           {myMods.map(mod => (
//                             <ModifierBadge key={mod.id} item={mod} />
//                           ))}
//                         </div>
//                       ) : null
//                     })()}
//                   </div>

//                   <div className={cls.cardFooter}>
//                     <Typography className={cls.itemPrice}>
//                       {numberToPrice((item?.dprice ? item?.dprice?.slice(0, -3) : (item.price.deliveryPrice || item.price.salePrice)) * item.quantity)}
//                     </Typography>
//                     <div className={cls.counterWrapper}><Counter data={item} /></div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className={cls.footerActions}>
//               <div className={cls.totalRow}>
//                 <Typography className={cls.totalLabel}>To'plam:</Typography>
//                 <Typography className={cls.totalValue}>{numberToPrice(totalPrice)}</Typography>
//               </div>
//               <FullButton
//                 text="Buyurtma berish"
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) {
//                     router.push('/checkout')
//                     closeDrawer()
//                   } else {
//                     setIsOpenLogin(true)
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />

//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />

//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div>
//   )
// }

// export default Basket






// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies, { parseCookies } from 'nookies'
// import Counter from '../Counter/Counter'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const { locale } = router

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)

//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   // Modifier item — 2 ustunli grid, x yo'q
//   const ModifierBadge = ({ item }) => (
//     <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//       <span style={{ color: '#007855', fontSize: 12, lineHeight: 1, flexShrink: 0 }}>•</span>
//       <Typography style={{ fontSize: 12, color: '#555', fontWeight: 500, lineHeight: 1.3 }}>
//         {item.title}
//       </Typography>
//     </div>
//   )



//   // Oddiy itemlar (modifier emas)
//   const regularItems = cartItems.filter(i => i.type !== 'modifier')
//   // Modifier itemlar
//   const modifierItems = cartItems.filter(i => i.type === 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0, 0, 0, 0.4)',
//             backdropFilter: 'blur(8px)',
//             WebkitBackdropFilter: 'blur(8px)'
//           }
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>


    
//         {
//           cartItems.length > 0 ? (
//             <div className={cls.container}>
//               <div className={cls.header}>
//                 <Typography className={cls.title}>Buyurtmangiz</Typography>
//                 <Typography className={cls.clearBtn} onClick={() => setIsOpenPopup(true)}>
//                   Tozalash
//                 </Typography>
//               </div>

//               <div className={cls.scrollArea}>
//                 {regularItems.map((item) => (
//                   <div key={item.id} className={cls.card}>
//                     <IconButton
//                       className={cls.cardDelete}
//                       onClick={() => { setSelectedItem(item); setIsOpenProductPopup(true) }}
//                     >
//                       <CloseIcon fontSize="small" />
//                     </IconButton>

//                     <div className={cls.cardMain} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
//                       {/* Yuqori qator: rasm + nom + tavsif */}
//                       <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%' }}>
//                         <div className={cls.imageWrapper} style={{ flexShrink: 0 }}>
//                           <Image
//                             src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                             alt={item.title}
//                             width={80}
//                             height={80}
//                             objectFit="contain"
//                             unoptimized={true}
//                           />
//                         </div>
//                         <div style={{ flex: 1, minWidth: 0 }}>
//                           <Typography className={cls.itemTitle} style={{ color: '#007d43', fontWeight: 900, fontSize: 20, }}>{item.title}</Typography>
//                           <Typography
//                             className={cls.itemDescription}
//                             sx={{
//                               fontSize: '12px',
//                               color: '#999',
//                               display: '-webkit-box',
//                               WebkitLineClamp: 2,
//                               WebkitBoxOrient: 'vertical',
//                               overflow: 'hidden',
//                               lineHeight: '1.4',
//                               marginTop: '20px',
//                             }}
//                             dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                           />
//                         </div>
//                       </div>

//                       {/* Modifierlar — faqat shu item ga tegishlilar */}
//                       {(() => {
//                         const myMods = modifierItems.filter(mod => mod.parentId === item.id)
//                         return myMods.length > 0 ? (
//                           <div style={{
//                             marginTop: 6,
//                             display: 'flex',
//                             flexDirection: 'column',
//                             gap: 3,
//                           }}>
//                             {myMods.map(mod => (
//                               <ModifierBadge key={mod.id} item={mod} />
//                             ))}
//                           </div>
//                         ) : null
//                       })()}
//                     </div>

//                     <div className={cls.cardFooter}>
//                       <Typography className={cls.itemPrice}>
//                         {numberToPrice((item?.dprice ? item?.dprice?.slice(0, -3) : (item.price.deliveryPrice || item.price.salePrice)) * item.quantity)}
//                       </Typography>
//                       <div className={cls.counterWrapper}><Counter data={item} /></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className={cls.footerActions}>
//                 <div className={cls.totalRow}>
//                   <Typography className={cls.totalLabel}>To'plam:</Typography>
//                   <Typography className={cls.totalValue}>{numberToPrice(totalPrice)}</Typography>
//                 </div>
//                 <FullButton
//                   text="Buyurtma berish"
//                   onClick={() => {
//                     const { token } = nookies.get()
//                     if (token) {
//                       router.push('/checkout')
//                       closeDrawer()
//                     } else {
//                       setIsOpenLogin(true)
//                     }
//                   }}
//                 />
//               </div>
//             </div>
//           ) : (
//             <EmptyBasket closeDrawer={closeDrawer} />
//           )
//         }
//       </Drawer >

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />

//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />

//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div >
//   )
// }

// export default Basket




// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies, { parseCookies } from 'nookies'
// import Counter from '../Counter/Counter'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const { locale } = router

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)

//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   // Modifier badge
//   const ModifierBadge = ({ item }) => (
//     <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//       <span style={{ color: '#007855', fontSize: 12, lineHeight: 1, flexShrink: 0 }}>•</span>
//       <Typography style={{ fontSize: 12, color: '#555', fontWeight: 500, lineHeight: 1.3 }}>
//         {item.title}
//       </Typography>
//     </div>
//   )

//   // Oddiy itemlar (modifier emas)
//   const regularItems = cartItems.filter((i) => i.type !== 'modifier')
//   // Modifier itemlar
//   const modifierItems = cartItems.filter((i) => i.type === 'modifier')

//   // ─── Narxni to'g'ri hisoblash ─────────────────────────────────────────────
//   // slice(0, -3) emas — parseFloat ishlatamiz
//   const getItemPrice = (item) => {
//     if (item?.dprice) {
//       return parseFloat(item.dprice) * item.quantity
//     }
//     return (item?.price?.deliveryPrice || item?.price?.salePrice || 0) * item.quantity
//   }

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0, 0, 0, 0.4)',
//             backdropFilter: 'blur(8px)',
//             WebkitBackdropFilter: 'blur(8px)',
//           },
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div className={cls.container}>
//             <div className={cls.header}>
//               <Typography className={cls.title}>Buyurtmangiz</Typography>
//               <Typography className={cls.clearBtn} onClick={() => setIsOpenPopup(true)}>
//                 Tozalash
//               </Typography>
//             </div>

//             <div className={cls.scrollArea}>
//               {regularItems.map((item) => (
//                 <div key={item.id} className={cls.card}>
//                   <IconButton
//                     className={cls.cardDelete}
//                     onClick={() => {
//                       setSelectedItem(item)
//                       setIsOpenProductPopup(true)
//                     }}
//                   >
//                     <CloseIcon fontSize='small' />
//                   </IconButton>

//                   <div
//                     className={cls.cardMain}
//                     style={{ flexDirection: 'column', alignItems: 'flex-start' }}
//                   >
//                     {/* Yuqori qator: rasm + nom + tavsif */}
//                     <div
//                       style={{ display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%' }}
//                     >
//                       <div className={cls.imageWrapper} style={{ flexShrink: 0 }}>
//                         <Image
//                           src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//                           alt={item.title}
//                           width={80}
//                           height={80}
//                           objectFit='contain'
//                           unoptimized={true}
//                         />
//                       </div>
//                       <div style={{ flex: 1, minWidth: 0 }}>
//                         <Typography
//                           className={cls.itemTitle}
//                           style={{ color: '#007d43', fontWeight: 900, fontSize: 20 }}
//                         >
//                           {item.title}
//                         </Typography>
//                         <Typography
//                           className={cls.itemDescription}
//                           sx={{
//                             fontSize: '12px',
//                             color: '#999',
//                             display: '-webkit-box',
//                             WebkitLineClamp: 2,
//                             WebkitBoxOrient: 'vertical',
//                             overflow: 'hidden',
//                             lineHeight: '1.4',
//                             marginTop: '20px',
//                           }}
//                           dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//                         />
//                       </div>
//                     </div>

//                     {/* Modifierlar — faqat shu item ga tegishlilar */}
//                     {(() => {
//                       const myMods = modifierItems.filter((mod) => mod.parentId === item.id)
//                       return myMods.length > 0 ? (
//                         <div
//                           style={{
//                             marginTop: 6,
//                             display: 'flex',
//                             flexDirection: 'column',
//                             gap: 3,
//                           }}
//                         >
//                           {myMods.map((mod) => (
//                             <ModifierBadge key={mod.id} item={mod} />
//                           ))}
//                         </div>
//                       ) : null
//                     })()}
//                   </div>

//                   <div className={cls.cardFooter}>
//                     {/* ✅ TUZATILDI: slice(0,-3) o'rniga parseFloat */}
//                     <Typography className={cls.itemPrice}>
//                       {numberToPrice(getItemPrice(item))}
//                     </Typography>
//                     <div className={cls.counterWrapper}>
//                       <Counter data={item} />
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className={cls.footerActions}>
//               <div className={cls.totalRow}>
//                 <Typography className={cls.totalLabel}>To'plam:</Typography>
//                 <Typography className={cls.totalValue}>{numberToPrice(totalPrice)}</Typography>
//               </div>
//               <FullButton
//                 text='Buyurtma berish'
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) {
//                     router.push('/checkout')
//                     closeDrawer()
//                   } else {
//                     setIsOpenLogin(true)
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />

//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />

//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div>
//   )
// }

// export default Basket












// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies from 'nookies'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction, addToCartAction, reduceCartItemQuantityAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narxni to'g'ri hisoblash ─────────────────────────────────────────────────
// const getItemPrice = (item) => {
//   if (item?.dprice) return parseFloat(item.dprice) * (item.quantity || 1)
//   return (item?.price?.deliveryPrice || item?.price?.salePrice || 0) * (item.quantity || 1)
// }

// // ─── Tanlangan modifikatorlar badge'i — chiroyli UI ─────────────────────────
// const ModifiersList = ({ mods }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div
//       style={{
//         marginTop: 8,
//         display: 'flex',
//         flexDirection: 'column',
//         gap: 3,
//         padding: '8px 10px',
//         background: 'linear-gradient(135deg, #f0faf6 0%, #e8f7f1 100%)',
//         borderRadius: 10,
//         borderLeft: '3px solid #007855',
//       }}
//     >
//       <Typography
//         style={{
//           fontSize: 10,
//           fontWeight: 700,
//           color: '#007855',
//           textTransform: 'uppercase',
//           letterSpacing: '0.5px',
//           marginBottom: 3,
//         }}
//       >
//         Tanlangan:
//       </Typography>
//       {mods.map((mod, idx) => (
//         <div
//           key={idx}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             gap: 6,
//           }}
//         >
//           <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
//             <span
//               style={{
//                 width: 5,
//                 height: 5,
//                 borderRadius: '50%',
//                 background: '#007855',
//                 flexShrink: 0,
//                 display: 'inline-block',
//               }}
//             />
//             <Typography
//               style={{
//                 fontSize: 12,
//                 color: '#333',
//                 fontWeight: 500,
//                 lineHeight: 1.3,
//               }}
//             >
//               {mod.name}
//               {mod.qty > 1 && (
//                 <span
//                   style={{
//                     marginLeft: 4,
//                     background: '#007855',
//                     color: '#fff',
//                     borderRadius: 8,
//                     padding: '0 5px',
//                     fontSize: 10,
//                     fontWeight: 700,
//                   }}
//                 >
//                   ×{mod.qty}
//                 </span>
//               )}
//             </Typography>
//           </div>
//           {mod.price > 0 && (
//             <Typography
//               style={{
//                 fontSize: 11,
//                 color: '#007855',
//                 fontWeight: 600,
//                 whiteSpace: 'nowrap',
//               }}
//             >
//               +{numberToPrice(mod.price * mod.qty)}
//             </Typography>
//           )}
//         </div>
//       ))}
//     </div>
//   )
// }

// // ─── Counter — kichik, chiroyli ───────────────────────────────────────────────
// const InlineCounter = ({ item, onAdd, onSubtract }) => (
//   <div
//     style={{
//       display: 'flex',
//       alignItems: 'center',
//       gap: 0,
//       border: '2px solid #007855',
//       borderRadius: 25,
//       padding: '2px 4px',
//       background: '#fff',
//     }}
//   >
//     <IconButton
//       size='small'
//       onClick={onSubtract}
//       sx={{
//         color: '#007855',
//         p: '4px',
//         '&:hover': { background: '#e8f7f1' },
//       }}
//     >
//       <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
//         <path d="M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
//       </svg>
//     </IconButton>
//     <Typography
//       sx={{
//         fontSize: 15,
//         fontWeight: 800,
//         color: '#007855',
//         px: '8px',
//         minWidth: 20,
//         textAlign: 'center',
//       }}
//     >
//       {item.quantity}
//     </Typography>
//     <IconButton
//       size='small'
//       onClick={onAdd}
//       sx={{
//         color: '#007855',
//         p: '4px',
//         '&:hover': { background: '#e8f7f1' },
//       }}
//     >
//       <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
//         <path d="M7 3V11M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
//       </svg>
//     </IconButton>
//   </div>
// )

// // ─── Yagona karta ─────────────────────────────────────────────────────────────
// const CartCard = ({ item, onDelete, onAdd, onSubtract }) => {
//   const isSpecial = Boolean(item.originalId)
//   const hasMods = item.selectedModsList && item.selectedModsList.length > 0

//   return (
//     <div
//       style={{
//         background: '#fff',
//         borderRadius: 16,
//         padding: '14px 14px 12px',
//         marginBottom: 10,
//         boxShadow: '0 2px 12px rgba(0,120,85,0.07)',
//         border: '1.5px solid #e8f5f0',
//         position: 'relative',
//         transition: 'box-shadow 0.2s ease',
//       }}
//     >
//       {/* O'chirish tugmasi */}
//       <IconButton
//         size='small'
//         onClick={onDelete}
//         sx={{
//           position: 'absolute',
//           top: 8,
//           right: 8,
//           color: '#bbb',
//           p: '4px',
//           '&:hover': { color: '#e53935', background: '#ffeaea' },
//           transition: 'all 0.2s',
//         }}
//       >
//         <CloseIcon sx={{ fontSize: 16 }} />
//       </IconButton>

//       {/* Yuqori qator: rasm + info */}
//       <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
//         {/* Rasm */}
//         <div
//           style={{
//             width: 72,
//             height: 72,
//             borderRadius: 12,
//             overflow: 'hidden',
//             flexShrink: 0,
//             background: '#f5faf8',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//           }}
//         >
//           <Image
//             src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//             alt={item.title}
//             width={68}
//             height={68}
//             objectFit='contain'
//             unoptimized
//           />
//         </div>

//         {/* Nom va tavsif */}
//         <div style={{ flex: 1, minWidth: 0, paddingRight: 20 }}>
//           <Typography
//             style={{
//               color: '#007d43',
//               fontWeight: 800,
//               fontSize: 15,
//               lineHeight: 1.2,
//               marginBottom: 3,
//             }}
//           >
//             {item.title}
//           </Typography>
//           {!hasMods && (
//             <Typography
//               style={{
//                 fontSize: 12,
//                 color: '#999',
//                 lineHeight: 1.4,
//                 display: '-webkit-box',
//                 WebkitLineClamp: 2,
//                 WebkitBoxOrient: 'vertical',
//                 overflow: 'hidden',
//               }}
//               dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//             />
//           )}
//         </div>
//       </div>

//       {/* Tanlangan modifikatorlar */}
//       {hasMods && <ModifiersList mods={item.selectedModsList} />}

//       {/* Narx + counter */}
//       <div
//         style={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           marginTop: 12,
//         }}
//       >
//         <Typography
//           style={{
//             fontSize: 18,
//             fontWeight: 900,
//             color: '#007855',
//             letterSpacing: '-0.3px',
//           }}
//         >
//           {numberToPrice(getItemPrice(item))}
//         </Typography>
//         <InlineCounter item={item} onAdd={onAdd} onSubtract={onSubtract} />
//       </div>
//     </div>
//   )
// }

// // ─── Asosiy Basket ────────────────────────────────────────────────────────────
// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)

//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   // ─── Faqat oddiy itemlar (modifier type emas) ─────────────────────────────
//   // Special (combo/set) itemlar originalId bilan, oddiy itemlar — id bilan
//   // Ikkalasi ham shu yerda ko'rinadi, lekin modifier type bo'lganlar ko'rsatilmaydi
//   const displayItems = cartItems.filter((i) => i.type !== 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0, 0, 0, 0.4)',
//             backdropFilter: 'blur(8px)',
//             WebkitBackdropFilter: 'blur(8px)',
//           },
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div className={cls.container}>
//             {/* Header */}
//             <div className={cls.header}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//                 <Typography className={cls.title}>Buyurtmangiz</Typography>
//                 <div
//                   style={{
//                     background: '#007855',
//                     color: '#fff',
//                     borderRadius: 20,
//                     padding: '2px 10px',
//                     fontSize: 12,
//                     fontWeight: 700,
//                   }}
//                 >
//                   {displayItems.reduce((sum, i) => sum + (i.quantity || 1), 0)} ta
//                 </div>
//               </div>
//               <Typography
//                 className={cls.clearBtn}
//                 onClick={() => setIsOpenPopup(true)}
//                 style={{ color: '#e53935', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
//               >
//                 Tozalash
//               </Typography>
//             </div>

//             {/* Scroll area */}
//             <div className={cls.scrollArea}>
//               {displayItems.map((item) => (
//                 <CartCard
//                   key={item.id}
//                   item={item}
//                   onDelete={() => {
//                     setSelectedItem(item)
//                     setIsOpenProductPopup(true)
//                   }}
//                   onSubtract={() => {
//                     if (item.quantity === 1) {
//                       setSelectedItem(item)
//                       setIsOpenProductPopup(true)
//                     } else {
//                       dispatch(reduceCartItemQuantityAction(item))
//                     }
//                   }}
//                   onAdd={() => {
//                     // ✅ Special item uchun — xuddi shu instanceni ko'paytirish
//                     // (modifikatorlar ham xuddi shu bo'ladi)
//                     dispatch(addToCartAction(item))
//                   }}
//                 />
//               ))}
//             </div>

//             {/* Footer */}
//             <div className={cls.footerActions}>
//               {/* Separator chiziq */}
//               <div
//                 style={{
//                   height: 1,
//                   background: 'linear-gradient(90deg, transparent, #e0f0e8, transparent)',
//                   marginBottom: 14,
//                 }}
//               />
//               <div className={cls.totalRow} style={{ marginBottom: 14 }}>
//                 <Typography className={cls.totalLabel} style={{ fontWeight: 600, color: '#555' }}>
//                   To'plam:
//                 </Typography>
//                 <Typography
//                   className={cls.totalValue}
//                   style={{ fontWeight: 900, fontSize: 22, color: '#007855' }}
//                 >
//                   {numberToPrice(totalPrice)}
//                 </Typography>
//               </div>
//               <FullButton
//                 text='Buyurtma berish'
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) {
//                     router.push('/checkout')
//                     closeDrawer()
//                   } else {
//                     setIsOpenLogin(true)
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />

//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />

//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div>
//   )
// }

// export default Basket







// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies from 'nookies'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction, addToCartAction, reduceCartItemQuantityAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narxni to'g'ri hisoblash ─────────────────────────────────────────────────
// const getItemPrice = (item) => {
//   if (item?.dprice) return parseFloat(item.dprice) * (item.quantity || 1)
//   return (item?.price?.deliveryPrice || item?.price?.salePrice || 0) * (item.quantity || 1)
// }

// // ─── Tanlangan modifikatorlar badge'i ───────────────────────────────────────
// const ModifiersList = ({ mods }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div
//       style={{
//         marginTop: 8,
//         display: 'flex',
//         flexDirection: 'column',
//         gap: 3,
//         padding: '8px 10px',
//         background: 'linear-gradient(135deg, #f0faf6 0%, #e8f7f1 100%)',
//         borderRadius: 10,
//         borderLeft: '3px solid #007855',
//       }}
//     >
//       <Typography style={{ fontSize: 10, fontWeight: 700, color: '#007855', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3 }}>
//         Tanlangan:
//       </Typography>
//       {mods.map((mod, idx) => (
//         <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
//             <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#007855', flexShrink: 0, display: 'inline-block' }} />
//             <Typography style={{ fontSize: 12, color: '#333', fontWeight: 500, lineHeight: 1.3 }}>
//               {mod.name}
//               {mod.qty > 1 && (
//                 <span style={{ marginLeft: 4, background: '#007855', color: '#fff', borderRadius: 8, padding: '0 5px', fontSize: 10, fontWeight: 700 }}>
//                   ×{mod.qty}
//                 </span>
//               )}
//             </Typography>
//           </div>
//           {mod.price > 0 && (
//             <Typography style={{ fontSize: 11, color: '#007855', fontWeight: 600, whiteSpace: 'nowrap' }}>
//               +{numberToPrice(mod.price * mod.qty)}
//             </Typography>
//           )}
//         </div>
//       ))}
//     </div>
//   )
// }

// // ─── Counter ─────────────────────────────────────────────────────────────────
// const InlineCounter = ({ item, onAdd, onSubtract }) => (
//   <div style={{ display: 'flex', alignItems: 'center', gap: 0, border: '2px solid #007855', borderRadius: 25, padding: '2px 4px', background: '#fff' }}>
//     <IconButton size='small' onClick={onSubtract} sx={{ color: '#007855', p: '4px', '&:hover': { background: '#e8f7f1' } }}>
//       <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
//         <path d="M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
//       </svg>
//     </IconButton>
//     <Typography sx={{ fontSize: 15, fontWeight: 800, color: '#007855', px: '8px', minWidth: 20, textAlign: 'center' }}>
//       {item.quantity}
//     </Typography>
//     <IconButton size='small' onClick={onAdd} sx={{ color: '#007855', p: '4px', '&:hover': { background: '#e8f7f1' } }}>
//       <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
//         <path d="M7 3V11M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
//       </svg>
//     </IconButton>
//   </div>
// )

// // ─── Yagona karta ─────────────────────────────────────────────────────────────
// const CartCard = ({ item, onDelete, onAdd, onSubtract }) => {
//   const hasMods = item.selectedModsList && item.selectedModsList.length > 0
//   return (
//     <div style={{ background: '#fff', borderRadius: 16, padding: '14px 14px 12px', marginBottom: 10, boxShadow: '0 2px 12px rgba(0,120,85,0.07)', border: '1.5px solid #e8f5f0', position: 'relative' }}>
//       <IconButton size='small' onClick={onDelete} sx={{ position: 'absolute', top: 8, right: 8, color: '#bbb', p: '4px', '&:hover': { color: '#e53935', background: '#ffeaea' } }}>
//         <CloseIcon sx={{ fontSize: 16 }} />
//       </IconButton>
//       <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
//         <div style={{ width: 72, height: 72, borderRadius: 12, overflow: 'hidden', flexShrink: 0, background: '#f5faf8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <Image src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)} alt={item.title} width={68} height={68} objectFit='contain' unoptimized />
//         </div>
//         <div style={{ flex: 1, minWidth: 0, paddingRight: 20 }}>
//           <Typography style={{ color: '#007d43', fontWeight: 800, fontSize: 15, lineHeight: 1.2, marginBottom: 3 }}>{item.title}</Typography>
//           {!hasMods && <Typography style={{ fontSize: 12, color: '#999', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }} dangerouslySetInnerHTML={{ __html: item.desc || item.description }} />}
//         </div>
//       </div>
//       {hasMods && <ModifiersList mods={item.selectedModsList} />}
//       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
//         <Typography style={{ fontSize: 18, fontWeight: 900, color: '#007855' }}>{numberToPrice(getItemPrice(item))}</Typography>
//         <InlineCounter item={item} onAdd={onAdd} onSubtract={onSubtract} />
//       </div>
//     </div>
//   )
// }

// // ─── Asosiy Basket ────────────────────────────────────────────────────────────
// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)
//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   const displayItems = cartItems.filter((i) => i.type !== 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{ style: { backgroundColor: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(8px)' } }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}><CloseIcon /></IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div className={cls.container} style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0 }}>
//             {/* Header */}
//             <div className={cls.header} style={{ padding: '20px 20px 10px' }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//                 <Typography className={cls.title} style={{ fontSize: 24, fontWeight: 900 }}>Buyurtmangiz</Typography>
//                 <div style={{ background: '#007855', color: '#fff', borderRadius: 20, padding: '2px 12px', fontSize: 14, fontWeight: 700 }}>
//                   {displayItems.reduce((sum, i) => sum + (i.quantity || 1), 0)} ta
//                 </div>
//               </div>
//               <Typography onClick={() => setIsOpenPopup(true)} style={{ color: '#e53935', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Tozalash</Typography>
//             </div>

//             {/* Scroll area */}
//             <div className={cls.scrollArea} style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
//               {displayItems.map((item) => (
//                 <CartCard
//                   key={item.id}
//                   item={item}
//                   onDelete={() => { setSelectedItem(item); setIsOpenProductPopup(true); }}
//                   onSubtract={() => {
//                     if (item.quantity === 1) { setSelectedItem(item); setIsOpenProductPopup(true); }
//                     else { dispatch(reduceCartItemQuantityAction(item)); }
//                   }}
//                   onAdd={() => { dispatch(addToCartAction(item)); }}
//                 />
//               ))}
//             </div>

//             {/* ✅ MODALGA YOPISHIB TURGAN FOOTER */}
//             <div 
//               style={{ 
//                 background: '#fff', 
//                 padding: '24px 20px 34px', // Pastki padding iPhone uchun
//                 borderRadius: '32px 32px 0 0', 
//                 boxShadow: '0 -10px 30px rgba(0,0,0,0.08)',
//                 borderTop: '1px solid #f0f0f0',
//                 width: '100%', // Yonlarga yopishishi uchun
//                 margin: 0      // Tashqi bo'shliqlarni olib tashlaymiz
//               }}
//             >
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
//                 <Typography style={{ fontSize: 20, fontWeight: 600, color: '#555' }}>To'plam:</Typography>
//                 <Typography style={{ fontWeight: 900, fontSize: 26, color: '#007855' }}>
//                   {numberToPrice(totalPrice)}
//                 </Typography>
//               </div>
              
//               <FullButton
//                 text='Buyurtma berish'
//                 style={{
//                     height: 56,
//                     borderRadius: 16,
//                     fontSize: 18,
//                     fontWeight: 700,
//                     backgroundColor: '#007855',
//                     width: '100%',
//                     boxShadow: '0 4px 15px rgba(0, 120, 85, 0.25)'
//                 }}
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) { router.push('/checkout'); closeDrawer(); }
//                   else { setIsOpenLogin(true); }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup open={isOpenPopup} onClose={() => setIsOpenPopup(false)} clearCart={() => { dispatch(clearCartAction()); setIsOpenPopup(false); closeDrawer(); }} />
//       <DeletePopup open={isOpenProductPopup} onClose={() => setIsOpenProductPopup(false)} clearProduct={removeItemFromCart} selectedItem={selectedItem} />
//       <Login open={isOpenLogin} onClose={() => setIsOpenLogin(false)} setOpenLoginDialog={setIsOpenLogin} data={authData} setData={setAuthData} isCheckCode={isCheckCode} setIsCheckCode={setIsCheckCode} />
//     </div>
//   )
// }

// export default Basket


// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies from 'nookies'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import {
//   clearCartAction,
//   removeFromCartAction,
//   addToCartAction,
//   reduceCartItemQuantityAction,
// } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'
// import { menu, btnText } from '../../mock/menu'

// // ─── Tarjimalar ───────────────────────────────────────────────────────────────
// const t = {
//   orderTitle: { uz: "Buyurtmangiz", ru: "Ваш заказ", en: "Your order" },
//   clear:      { uz: "Tozalash",     ru: "Очистить",  en: "Clear" },
//   total:      { uz: "To'plam:",     ru: "Итого:",     en: "Total:" },
//   checkout:   { uz: "Buyurtma berish", ru: "Оформить заказ", en: "Place order" },
//   selected:   { uz: "TANLANGAN:",   ru: "ВЫБРАНО:",   en: "SELECTED:" },
//   pieces:     { uz: "ta",           ru: "шт",         en: "pcs" },
// }

// const tr = (key, locale) => t[key]?.[locale] || t[key]?.ru || ''

// // ─── Narxni hisoblash ─────────────────────────────────────────────────────────
// const getItemPrice = (item) => {
//   if (item?.dprice) return parseFloat(item.dprice) * (item.quantity || 1)
//   return (item?.price?.deliveryPrice || item?.price?.salePrice || 0) * (item.quantity || 1)
// }

// // ─── Modifikatorlar ro'yxati ──────────────────────────────────────────────────
// const ModifiersList = ({ mods, locale }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div style={{
//       marginTop: 8,
//       display: 'flex',
//       flexDirection: 'column',
//       gap: 3,
//       padding: '8px 10px',
//       background: 'linear-gradient(135deg, #f0faf6 0%, #e8f7f1 100%)',
//       borderRadius: 10,
//       borderLeft: '3px solid #007855',
//     }}>
//       <Typography style={{
//         fontSize: 10, fontWeight: 700, color: '#007855',
//         textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3,
//       }}>
//         {tr('selected', locale)}
//       </Typography>
//       {mods.map((mod, idx) => (
//         <div key={idx} style={{
//           display: 'flex', alignItems: 'center',
//           justifyContent: 'space-between', gap: 6,
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
//             <span style={{
//               width: 5, height: 5, borderRadius: '50%',
//               background: '#007855', flexShrink: 0, display: 'inline-block',
//             }} />
//             <Typography style={{ fontSize: 12, color: '#333', fontWeight: 500, lineHeight: 1.3 }}>
//               {mod.name}
//               {mod.qty > 1 && (
//                 <span style={{
//                   marginLeft: 4, background: '#007855', color: '#fff',
//                   borderRadius: 8, padding: '0 5px', fontSize: 10, fontWeight: 700,
//                 }}>
//                   ×{mod.qty}
//                 </span>
//               )}
//             </Typography>
//           </div>
//           {mod.price > 0 && (
//             <Typography style={{ fontSize: 11, color: '#007855', fontWeight: 600, whiteSpace: 'nowrap' }}>
//               +{numberToPrice(mod.price * mod.qty)}
//             </Typography>
//           )}
//         </div>
//       ))}
//     </div>
//   )
// }

// // ─── Counter ──────────────────────────────────────────────────────────────────
// const InlineCounter = ({ item, onAdd, onSubtract }) => (
//   <div style={{
//     display: 'flex', alignItems: 'center', gap: 0,
//     border: '2px solid #007855', borderRadius: 25,
//     padding: '2px 4px', background: '#fff',
//   }}>
//     <IconButton size="small" onClick={onSubtract}
//       sx={{ color: '#007855', p: '4px', '&:hover': { background: '#e8f7f1' } }}>
//       <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
//         <path d="M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
//       </svg>
//     </IconButton>
//     <Typography sx={{
//       fontSize: 15, fontWeight: 800, color: '#007855',
//       px: '8px', minWidth: 20, textAlign: 'center',
//     }}>
//       {item.quantity}
//     </Typography>
//     <IconButton size="small" onClick={onAdd}
//       sx={{ color: '#007855', p: '4px', '&:hover': { background: '#e8f7f1' } }}>
//       <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
//         <path d="M7 3V11M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
//       </svg>
//     </IconButton>
//   </div>
// )

// // ─── Karta ────────────────────────────────────────────────────────────────────
// const CartCard = ({ item, onDelete, onAdd, onSubtract, locale }) => {
//   const hasMods = item.selectedModsList && item.selectedModsList.length > 0
//   return (
//     <div style={{
//       background: '#fff', borderRadius: 16,
//       padding: '14px 14px 12px', marginBottom: 10,
//       boxShadow: '0 2px 12px rgba(0,120,85,0.07)',
//       border: '1.5px solid #e8f5f0', position: 'relative',
//     }}>
//       <IconButton size="small" onClick={onDelete} sx={{
//         position: 'absolute', top: 8, right: 8,
//         color: '#bbb', p: '4px',
//         '&:hover': { color: '#e53935', background: '#ffeaea' },
//       }}>
//         <CloseIcon sx={{ fontSize: 16 }} />
//       </IconButton>

//       <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
//         <div style={{
//           width: 72, height: 72, borderRadius: 12, overflow: 'hidden',
//           flexShrink: 0, background: '#f5faf8',
//           display: 'flex', alignItems: 'center', justifyContent: 'center',
//         }}>
//           <Image
//             src={dynamicImageLink(item.dlvimg || item.deliveryImage)}
//             alt={item.title}
//             width={68} height={68}
//             objectFit="contain"
//             unoptimized
//           />
//         </div>
//         <div style={{ flex: 1, minWidth: 0, paddingRight: 20 }}>
//           <Typography style={{
//             color: '#007d43', fontWeight: 800,
//             fontSize: 15, lineHeight: 1.2, marginBottom: 3,
//           }}>
//             {item.title}
//           </Typography>
//           {!hasMods && (
//             <Typography style={{
//               fontSize: 12, color: '#999', lineHeight: 1.4,
//               display: '-webkit-box', WebkitLineClamp: 2,
//               WebkitBoxOrient: 'vertical', overflow: 'hidden',
//             }}
//               dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
//             />
//           )}
//         </div>
//       </div>

//       {hasMods && <ModifiersList mods={item.selectedModsList} locale={locale} />}

//       <div style={{
//         display: 'flex', alignItems: 'center',
//         justifyContent: 'space-between', marginTop: 12,
//       }}>
//         <Typography style={{ fontSize: 18, fontWeight: 900, color: '#007855' }}>
//           {numberToPrice(getItemPrice(item))}
//         </Typography>
//         <InlineCounter item={item} onAdd={onAdd} onSubtract={onSubtract} />
//       </div>
//     </div>
//   )
// }

// // ─── Asosiy Basket ────────────────────────────────────────────────────────────
// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   // ✅ locale ni shu yerdan olamiz
//   const { locale } = router

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)
//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   const displayItems = cartItems.filter((i) => i.type !== 'modifier')
//   const totalCount = displayItems.reduce((sum, i) => sum + (i.quantity || 1), 0)

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor="right"
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         BackdropProps={{
//           style: {
//             backgroundColor: 'rgba(0,0,0,0.4)',
//             backdropFilter: 'blur(8px)',
//           },
//         }}
//       >
//         <div className={cls.externalClose} onClick={closeDrawer}>
//           <IconButton className={cls.closeIconButton}>
//             <CloseIcon />
//           </IconButton>
//         </div>

//         {cartItems.length > 0 ? (
//           <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0 }}>

//             {/* ── Header ── */}
//             <div className={cls.header} style={{ padding: '20px 20px 10px' }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//                 {/* ✅ locale bo'yicha sarlavha */}
//                 <Typography className={cls.title} style={{ fontSize: 24, fontWeight: 900 }}>
//                   {tr('orderTitle', locale)}
//                 </Typography>
//                 <div style={{
//                   background: '#007855', color: '#fff',
//                   borderRadius: 20, padding: '2px 12px',
//                   fontSize: 14, fontWeight: 700,
//                 }}>
//                   {totalCount} {tr('pieces', locale)}
//                 </div>
//               </div>
//               {/* ✅ locale bo'yicha "Tozalash" */}
//               <Typography
//                 onClick={() => setIsOpenPopup(true)}
//                 style={{ color: '#e53935', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
//               >
//                 {tr('clear', locale)}
//               </Typography>
//             </div>

//             {/* ── Scroll area ── */}
//             <div className={cls.scrollArea} style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
//               {displayItems.map((item) => (
//                 <CartCard
//                   key={item.id}
//                   item={item}
//                   locale={locale}
//                   onDelete={() => { setSelectedItem(item); setIsOpenProductPopup(true) }}
//                   onSubtract={() => {
//                     if (item.quantity === 1) { setSelectedItem(item); setIsOpenProductPopup(true) }
//                     else { dispatch(reduceCartItemQuantityAction(item)) }
//                   }}
//                   onAdd={() => { dispatch(addToCartAction(item)) }}
//                 />
//               ))}
//             </div>

//             {/* ── Footer ── */}
//             <div style={{
//               background: '#fff',
//               padding: '24px 20px 34px',
//               borderRadius: '32px 32px 0 0',
//               boxShadow: '0 -10px 30px rgba(0,0,0,0.08)',
//               borderTop: '1px solid #f0f0f0',
//               width: '100%',
//               margin: 0,
//             }}>
//               <div style={{
//                 display: 'flex', justifyContent: 'space-between',
//                 alignItems: 'center', marginBottom: 20,
//               }}>
//                 {/* ✅ locale bo'yicha "To'plam" */}
//                 <Typography style={{ fontSize: 20, fontWeight: 600, color: '#555' }}>
//                   {tr('total', locale)}
//                 </Typography>
//                 <Typography style={{ fontWeight: 900, fontSize: 26, color: '#007855' }}>
//                   {numberToPrice(totalPrice)}
//                 </Typography>
//               </div>

//               {/* ✅ locale bo'yicha "Buyurtma berish" */}
//               <FullButton
//                 text={tr('checkout', locale)}
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) { router.push('/checkout'); closeDrawer() }
//                   else { setIsOpenLogin(true) }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup
//         open={isOpenPopup}
//         onClose={() => setIsOpenPopup(false)}
//         clearCart={() => {
//           dispatch(clearCartAction())
//           setIsOpenPopup(false)
//           closeDrawer()
//         }}
//       />
//       <DeletePopup
//         open={isOpenProductPopup}
//         onClose={() => setIsOpenProductPopup(false)}
//         clearProduct={removeItemFromCart}
//         selectedItem={selectedItem}
//       />
//       <Login
//         open={isOpenLogin}
//         onClose={() => setIsOpenLogin(false)}
//         setOpenLoginDialog={setIsOpenLogin}
//         data={authData}
//         setData={setAuthData}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//       />
//     </div>
//   )
// }

// export default Basket

import React, { useEffect, useState } from 'react'
import { Drawer, IconButton, Typography, Box } from '@mui/material'
import { useRouter } from 'next/router'
import CloseIcon from '@mui/icons-material/Close'
import Image from 'next/image'
import nookies from 'nookies'
import cls from './Basket.module.scss'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { numberToPrice } from '../../utils/numberToPrice'
import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
import {
  clearCartAction,
  removeFromCartAction,
  addToCartAction,
  reduceCartItemQuantityAction,
} from '../../store/actions/cartActions/cartActions'
import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
import FullButton from '../FullButton/FullButton'
import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
import EmptyBasket from './EmptyBasket'
import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
import Login from '../Login/Login'
import dynamicImageLink from '../../utils/dynamicImageLink'
import { menu, btnText } from '../../mock/menu'
import { toast } from 'react-toastify' // Toast qo'shildi
import { MAX_ORDER_AMOUNT } from '../../utils/cartLimits' // Limit utilitasi qo'shildi

// ─── Tarjimalar ───────────────────────────────────────────────────────────────
const t = {
  orderTitle: { uz: "Buyurtmangiz", ru: "Ваш заказ", en: "Your order" },
  clear:      { uz: "Tozalash",     ru: "Очистить",  en: "Clear" },
  total:      { uz: "To'plam:",     ru: "Итого:",     en: "Total:" },
  checkout:   { uz: "Buyurtma berish", ru: "Оформить заказ", en: "Place order" },
  selected:   { uz: "TANLANGAN:",   ru: "ВЫБРАНО:",   en: "SELECTED:" },
  pieces:     { uz: "ta",           ru: "шт",         en: "pcs" },
}

const tr = (key, locale) => t[key]?.[locale] || t[key]?.ru || ''

// ─── Narxni hisoblash ─────────────────────────────────────────────────────────
const getItemPrice = (item) => {
  if (item?.dprice) return parseFloat(item.dprice) * (item.quantity || 1)
  return (item?.price?.deliveryPrice || item?.price?.salePrice || 0) * (item.quantity || 1)
}

// ─── Modifikatorlar ro'yxati ──────────────────────────────────────────────────
const ModifiersList = ({ mods, locale }) => {
  if (!mods || mods.length === 0) return null
  return (
    <div style={{
      marginTop: 8,
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      padding: '8px 10px',
      background: 'linear-gradient(135deg, #f0faf6 0%, #e8f7f1 100%)',
      borderRadius: 10,
      borderLeft: '3px solid #007855',
    }}>
      <Typography style={{
        fontSize: 10, fontWeight: 700, color: '#007855',
        textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 3,
      }}>
        {tr('selected', locale)}
      </Typography>
      {mods.map((mod, idx) => (
        <div key={idx} style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 6,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{
              width: 5, height: 5, borderRadius: '50%',
              background: '#007855', flexShrink: 0, display: 'inline-block',
            }} />
            <Typography style={{ fontSize: 12, color: '#333', fontWeight: 500, lineHeight: 1.3 }}>
              {mod.name}
              {mod.qty > 1 && (
                <span style={{
                  marginLeft: 4, background: '#007855', color: '#fff',
                  borderRadius: 8, padding: '0 5px', fontSize: 10, fontWeight: 700,
                }}>
                  ×{mod.qty}
                </span>
              )}
            </Typography>
          </div>
          {mod.price > 0 && (
            <Typography style={{ fontSize: 11, color: '#007855', fontWeight: 600, whiteSpace: 'nowrap' }}>
              +{numberToPrice(mod.price * mod.qty)}
            </Typography>
          )}
        </div>
      ))}
    </div>
  )
}

// ─── Counter ──────────────────────────────────────────────────────────────────
const InlineCounter = ({ item, onAdd, onSubtract }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 0,
    border: '2px solid #007855', borderRadius: 25,
    padding: '2px 4px', background: '#fff',
  }}>
    <IconButton size="small" onClick={onSubtract}
      sx={{ color: '#007855', p: '4px', '&:hover': { background: '#e8f7f1' } }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </IconButton>
    <Typography sx={{
      fontSize: 15, fontWeight: 800, color: '#007855',
      px: '8px', minWidth: 20, textAlign: 'center',
    }}>
      {item.quantity}
    </Typography>
    <IconButton size="small" onClick={onAdd}
      sx={{ color: '#007855', p: '4px', '&:hover': { background: '#e8f7f1' } }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 3V11M3 7H11" stroke="#007855" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </IconButton>
  </div>
)

// ─── Karta ────────────────────────────────────────────────────────────────────
const CartCard = ({ item, onDelete, onAdd, onSubtract, locale }) => {
  const hasMods = item.selectedModsList && item.selectedModsList.length > 0
  return (
    <div style={{
      background: '#fff', borderRadius: 16,
      padding: '14px 14px 12px', marginBottom: 10,
      boxShadow: '0 2px 12px rgba(0,120,85,0.07)',
      border: '1.5px solid #e8f5f0', position: 'relative',
    }}>
      <IconButton size="small" onClick={onDelete} sx={{
        position: 'absolute', top: 8, right: 8,
        color: '#bbb', p: '4px',
        '&:hover': { color: '#e53935', background: '#ffeaea' },
      }}>
        <CloseIcon sx={{ fontSize: 16 }} />
      </IconButton>

      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <div style={{
          width: 72, height: 72, borderRadius: 12, overflow: 'hidden',
          flexShrink: 0, background: '#f5faf8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Image
            src={dynamicImageLink(item.dlvimg || item.deliveryImage)}
            alt={item.title}
            width={68} height={68}
            objectFit="contain"
            unoptimized
          />
        </div>
        <div style={{ flex: 1, minWidth: 0, paddingRight: 20 }}>
          <Typography style={{
            color: '#007d43', fontWeight: 800,
            fontSize: 15, lineHeight: 1.2, marginBottom: 3,
          }}>
            {item.title}
          </Typography>
          {!hasMods && (
            <Typography style={{
              fontSize: 12, color: '#999', lineHeight: 1.4,
              display: '-webkit-box', WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}
              dangerouslySetInnerHTML={{ __html: item.desc || item.description }}
            />
          )}
        </div>
      </div>

      {hasMods && <ModifiersList mods={item.selectedModsList} locale={locale} />}

      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginTop: 12,
      }}>
        <Typography style={{ fontSize: 18, fontWeight: 900, color: '#007855' }}>
          {numberToPrice(getItemPrice(item))}
        </Typography>
        <InlineCounter item={item} onAdd={onAdd} onSubtract={onSubtract} />
      </div>
    </div>
  )
}

// ─── Asosiy Basket ────────────────────────────────────────────────────────────
function Basket() {
  const { cartItems } = useSelector((state) => state.cart, shallowEqual)
  const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
  const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
  const dispatch = useDispatch()
  const router = useRouter()
  const { locale } = router

  const [isOpenPopup, setIsOpenPopup] = useState(false)
  const [isOpenLogin, setIsOpenLogin] = useState(false)
  const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
  const [isCheckCode, setIsCheckCode] = useState(false)

  const closeDrawer = () => dispatch(closeCartDrawer())

  const removeItemFromCart = (item) => {
    if (cartItems.length === 1) closeDrawer()
    dispatch(removeFromCartAction(item))
    setIsOpenProductPopup(false)
  }

  // Buyurtma berish bosilganda ishlaydigan yangi logika
  const handleOrderSubmit = () => {
    // 1. Jami summa limitdan oshganligini tekshirish
    if (totalPrice > MAX_ORDER_AMOUNT) {
      toast.warning(
        locale === 'ru' 
          ? 'Вы превысили лимит для розничных заказов. Пожалуйста, обратитесь в корпоративный отдел.' 
          : 'Siz chakana buyurtma limitidan oʻtdingiz. Iltimos, korporativ boʻlimga murojaat qiling.',
        { toastId: 'max-order-amount' }
      )
      return
    }

    // 2. Tokenni tekshirish va checkoutga o'tish
    const { token } = nookies.get()
    if (!!token) {
      router.push('/checkout')
      closeDrawer()
    } else {
      setIsOpenLogin(true)
    }
  }

  const displayItems = cartItems.filter((i) => i.type !== 'modifier')
  const totalCount = displayItems.reduce((sum, i) => sum + (i.quantity || 1), 0)

  return (
    <div className={cls.root}>
      <Drawer
        anchor="right"
        open={isCartOpen}
        onClose={closeDrawer}
        classes={{ paper: cls.drawerPaper }}
        BackdropProps={{
          style: {
            backgroundColor: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(8px)',
          },
        }}
      >
        <div className={cls.externalClose} onClick={closeDrawer}>
          <IconButton className={cls.closeIconButton}>
            <CloseIcon />
          </IconButton>
        </div>

        {cartItems.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0 }}>

            {/* ── Header ── */}
            <div className={cls.header} style={{ padding: '20px 20px 10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Typography className={cls.title} style={{ fontSize: 24, fontWeight: 900 }}>
                  {tr('orderTitle', locale)}
                </Typography>
                <div style={{
                  background: '#007855', color: '#fff',
                  borderRadius: 20, padding: '2px 12px',
                  fontSize: 14, fontWeight: 700,
                }}>
                  {totalCount} {tr('pieces', locale)}
                </div>
              </div>
              <Typography
                onClick={() => setIsOpenPopup(true)}
                style={{ color: '#e53935', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
              >
                {tr('clear', locale)}
              </Typography>
            </div>

            {/* ── Scroll area ── */}
            <div className={cls.scrollArea} style={{ flex: 1, overflowY: 'auto', padding: '0 20px' }}>
              {displayItems.map((item) => (
                <CartCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  onDelete={() => { setSelectedItem(item); setIsOpenProductPopup(true) }}
                  onSubtract={() => {
                    if (item.quantity === 1) { setSelectedItem(item); setIsOpenProductPopup(true) }
                    else { dispatch(reduceCartItemQuantityAction(item)) }
                  }}
                  onAdd={() => { dispatch(addToCartAction(item)) }}
                />
              ))}
            </div>

            {/* ── Footer ── */}
            <div style={{
              background: '#fff',
              padding: '24px 20px 34px',
              borderRadius: '32px 32px 0 0',
              boxShadow: '0 -10px 30px rgba(0,0,0,0.08)',
              borderTop: '1px solid #f0f0f0',
              width: '100%',
              margin: 0,
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: 20,
              }}>
                <Typography style={{ fontSize: 20, fontWeight: 600, color: '#555' }}>
                  {tr('total', locale)}
                </Typography>
                <Typography style={{ fontWeight: 900, fontSize: 26, color: '#007855' }}>
                  {numberToPrice(totalPrice)}
                </Typography>
              </div>

              <FullButton
                text={tr('checkout', locale)}
                onClick={handleOrderSubmit}
              />
            </div>
          </div>
        ) : (
          <EmptyBasket closeDrawer={closeDrawer} />
        )}
      </Drawer>

      <ConfirmationPopup
        open={isOpenPopup}
        onClose={() => setIsOpenPopup(false)}
        clearCart={() => {
          dispatch(clearCartAction())
          setIsOpenPopup(false)
          closeDrawer()
        }}
      />
      <DeletePopup
        open={isOpenProductPopup}
        onClose={() => setIsOpenProductPopup(false)}
        clearProduct={removeItemFromCart}
        selectedItem={selectedItem}
      />
      <Login
        open={isOpenLogin}
        onClose={() => setIsOpenLogin(false)}
        setOpenLoginDialog={setIsOpenLogin}
        data={authData}
        setData={setAuthData}
        isCheckCode={isCheckCode}
        setIsCheckCode={setIsCheckCode}
      />
    </div>
  )
}

export default Basket







// NEW UI 05.05.26

// import React, { useEffect, useState } from 'react'
// import { Drawer, IconButton, Typography, Box } from '@mui/material'
// import { useRouter } from 'next/router'
// import CloseIcon from '@mui/icons-material/Close'
// import Image from 'next/image'
// import nookies from 'nookies'
// import cls from './Basket.module.scss'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { clearCartAction, removeFromCartAction, addToCartAction, reduceCartItemQuantityAction } from '../../store/actions/cartActions/cartActions'
// import { closeCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import FullButton from '../FullButton/FullButton'
// import ConfirmationPopup from '../ConfirmationPopup/ConfirmationPopup'
// import EmptyBasket from './EmptyBasket'
// import DeletePopup from '../ConfirmationPopup/DeleteConfirmationPopup'
// import Login from '../Login/Login'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narxni hisoblash ────────────────────────────────────────────────────────
// const getItemPrice = (item) => {
//   if (item?.dprice) return parseFloat(item.dprice) * (item.quantity || 1)
//   return (item?.price?.deliveryPrice || item?.price?.salePrice || 0) * (item.quantity || 1)
// }

// // ─── Tanlangan modifikatorlar (Rasmga mos dizayn) ─────────────────────────────
// const ModifiersList = ({ mods }) => {
//   if (!mods || mods.length === 0) return null
//   return (
//     <div
//       style={{
//         marginTop: 12,
//         padding: '12px 16px',
//         backgroundColor: '#F1F9F6',
//         borderRadius: 12,
//       }}
//     >
//       <Typography
//         style={{
//           fontSize: 11,
//           fontWeight: 700,
//           color: '#007D43',
//           textTransform: 'uppercase',
//           marginBottom: 8,
//           letterSpacing: '0.5px'
//         }}
//       >
//         Tanlangan:
//       </Typography>
//       {mods.map((mod, idx) => (
//         <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
//           <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#007D43' }} />
//           <Typography style={{ fontSize: 13, color: '#333', fontWeight: 500 }}>
//             {mod.name} {mod.qty > 1 ? `x${mod.qty}` : ''}
//           </Typography>
//         </div>
//       ))}
//     </div>
//   )
// }

// // ─── Counter (Rasmga mos dizayn) ──────────────────────────────────────────────
// const InlineCounter = ({ item, onAdd, onSubtract }) => (
//   <div
//     style={{
//       display: 'flex',
//       alignItems: 'center',
//       border: '1.5px solid #007D43',
//       borderRadius: 20,
//       padding: '2px 8px',
//       gap: 12
//     }}
//   >
//     <IconButton size='small' onClick={onSubtract} sx={{ color: '#007D43', p: 0.5 }}>
//         <svg width="16" height="2" viewBox="0 0 16 2" fill="none"><path d="M1 1H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
//     </IconButton>
//     <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#333', minWidth: 15, textAlign: 'center' }}>
//       {item.quantity}
//     </Typography>
//     <IconButton size='small' onClick={onAdd} sx={{ color: '#007D43', p: 0.5 }}>
//         <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
//     </IconButton>
//   </div>
// )

// // ─── Yagona karta ─────────────────────────────────────────────────────────────
// const CartCard = ({ item, onDelete, onAdd, onSubtract }) => {
//   const hasMods = item.selectedModsList && item.selectedModsList.length > 0

//   return (
//     <div
//       style={{
//         background: '#fff',
//         borderRadius: 20,
//         padding: 16,
//         marginBottom: 16,
//         boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
//         position: 'relative',
//         border: '1px solid #f0f0f0'
//       }}
//     >
//       <IconButton
//         size='small'
//         onClick={onDelete}
//         sx={{ position: 'absolute', top: 12, right: 12, color: '#ccc' }}
//       >
//         <CloseIcon sx={{ fontSize: 18 }} />
//       </IconButton>

//       <div style={{ display: 'flex', gap: 16 }}>
//         <div style={{ width: 80, height: 80, flexShrink: 0, position: 'relative' }}>
//           <Image
//             src={dynamicImageLink(item.dlvimg ? item.dlvimg : item.deliveryImage)}
//             alt={item.title}
//             layout="fill"
//             objectFit='contain'
//             unoptimized
//           />
//         </div>

//         <div style={{ flex: 1 }}>
//           <Typography style={{ color: '#007D43', fontWeight: 800, fontSize: 18, marginBottom: 4 }}>
//             {item.title}
//           </Typography>
          
//           {hasMods && <ModifiersList mods={item.selectedModsList} />}

//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
//             <Typography style={{ fontSize: 20, fontWeight: 800, color: '#007D43' }}>
//               {numberToPrice(getItemPrice(item))}
//             </Typography>
//             <InlineCounter item={item} onAdd={onAdd} onSubtract={onSubtract} />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// // ─── Asosiy Basket Komponenti ─────────────────────────────────────────────────
// function Basket() {
//   const { cartItems } = useSelector((state) => state.cart, shallowEqual)
//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)
//   const { isCartOpen } = useSelector((state) => state.drawer, shallowEqual)
//   const dispatch = useDispatch()
//   const router = useRouter()

//   const [isOpenPopup, setIsOpenPopup] = useState(false)
//   const [isOpenLogin, setIsOpenLogin] = useState(false)
//   const [isOpenProductPopup, setIsOpenProductPopup] = useState(false)
//   const [selectedItem, setSelectedItem] = useState(null)
//   const [authData, setAuthData] = useState({ phone: '', fullName: '', sms: '' })
//   const [isCheckCode, setIsCheckCode] = useState(false)

//   const closeDrawer = () => dispatch(closeCartDrawer())

//   const removeItemFromCart = (item) => {
//     if (cartItems.length === 1) closeDrawer()
//     dispatch(removeFromCartAction(item))
//     setIsOpenProductPopup(false)
//   }

//   const displayItems = cartItems.filter((i) => i.type !== 'modifier')

//   return (
//     <div className={cls.root}>
//       <Drawer
//         anchor='right'
//         open={isCartOpen}
//         onClose={closeDrawer}
//         classes={{ paper: cls.drawerPaper }}
//         sx={{ '& .MuiDrawer-paper': { width: { xs: '100%', sm: 450 }, backgroundColor: '#F5F5F5' } }}
//         BackdropProps={{ style: { backdropFilter: 'blur(4px)', backgroundColor: 'rgba(0,0,0,0.4)' } }}
//       >
//         {/* Tashqi yopish tugmasi (Rasmda chap tomonda) */}
//         <div 
//             onClick={closeDrawer}
//             style={{ 
//                 position: 'absolute', left: -60, top: '50%', transform: 'translateY(-50%)',
//                 backgroundColor: '#fff', borderRadius: '50%', padding: 10, cursor: 'pointer',
//                 display: isCartOpen ? 'flex' : 'none'
//             }}
//         >
//           <CloseIcon style={{ color: '#000' }} />
//         </div>

//         {cartItems.length > 0 ? (
//           <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px 20px' }}>
            
//             {/* Header */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                 <Typography style={{ fontSize: 28, fontWeight: 900, color: '#000' }}>Buyurtmangiz</Typography>
//                 <Box sx={{ bgcolor: '#007D43', color: '#fff', px: 1.5, py: 0.5, borderRadius: 10, fontSize: 14, fontWeight: 700 }}>
//                   {displayItems.reduce((sum, i) => sum + (i.quantity || 1), 0)} ta
//                 </Box>
//               </div>
//               <Typography 
//                 onClick={() => setIsOpenPopup(true)}
//                 style={{ color: '#E53935', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}
//               >
//                 Tozalash
//               </Typography>
//             </div>

//             {/* Scroll Area */}
//             <div style={{ flex: 1, overflowY: 'auto', marginBottom: 20, paddingRight: 4 }}>
//               {displayItems.map((item) => (
//                 <CartCard
//                   key={item.id}
//                   item={item}
//                   onDelete={() => { setSelectedItem(item); setIsOpenProductPopup(true); }}
//                   onSubtract={() => {
//                     if (item.quantity === 1) { setSelectedItem(item); setIsOpenProductPopup(true); } 
//                     else { dispatch(reduceCartItemQuantityAction(item)); }
//                   }}
//                   onAdd={() => dispatch(addToCartAction(item))}
//                 />
//               ))}
//             </div>

//             {/* Footer */}
//             <div style={{ backgroundColor: '#fff', margin: '0 -20px -24px', padding: '24px 20px', borderRadius: '24px 24px 0 0' }}>
//               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
//                 <Typography style={{ fontSize: 20, fontWeight: 600, color: '#666' }}>To'plam:</Typography>
//                 <Typography style={{ fontSize: 26, fontWeight: 900, color: '#007D43' }}>
//                   {numberToPrice(totalPrice)}
//                 </Typography>
//               </div>
//               <FullButton
//                 text='Buyurtma berish'
//                 style={{ height: 56, borderRadius: 16, fontSize: 18, fontWeight: 800 }}
//                 onClick={() => {
//                   const { token } = nookies.get()
//                   if (token) { router.push('/checkout'); closeDrawer(); } 
//                   else { setIsOpenLogin(true); }
//                 }}
//               />
//             </div>
//           </div>
//         ) : (
//           <EmptyBasket closeDrawer={closeDrawer} />
//         )}
//       </Drawer>

//       <ConfirmationPopup open={isOpenPopup} onClose={() => setIsOpenPopup(false)} clearCart={() => { dispatch(clearCartAction()); setIsOpenPopup(false); closeDrawer(); }} />
//       <DeletePopup open={isOpenProductPopup} onClose={() => setIsOpenProductPopup(false)} clearProduct={removeItemFromCart} selectedItem={selectedItem} />
//       <Login open={isOpenLogin} onClose={() => setIsOpenLogin(false)} setOpenLoginDialog={setIsOpenLogin} data={authData} setData={setAuthData} isCheckCode={isCheckCode} setIsCheckCode={setIsCheckCode} />
//     </div>
//   )
// }

// export default Basket