// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import Image from 'next/image'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'

// import basket from '../../public/images/svg/basket.svg'

// /* ICONS */
// import {
//   ExpandIcon,
//   EvosLogo,
//   MenuIcon,
//   User
// } from '../Icons'

// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
// import LanguageIcon from '@mui/icons-material/Language'

// import AddressPopup from './AddressPopup'

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const totalPrice = useSelector(
//     (state) => cartTotalPriceSelector(state),
//     shallowEqual
//   )

//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2] = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)

//   const handleOpenDrawer = () => {
//     dispatch(openCartDrawer())
//   }

//   const handleOpenRightMenu = () => {
//     setOpenRightMenu(!openRightMenu)
//   }

//   const handleCloseRightMenu = () => {
//     setOpenRightMenu(false)
//   }

//   const handleClick2 = (event) => {
//     setAnchorEl2(event.currentTarget)
//   }

//   const handleClose = () => {
//     setAnchorEl2(null)
//   }

//   const handleLoginClick = (event) => {
//     setAnchorLoginEl(event.currentTarget)
//   }

//   const handleLoginClose = () => {
//     setAnchorLoginEl(null)
//   }

//   const openLogin = Boolean(anchorLoginEl)
//   const idLogin = openLogin ? 'login-popover' : undefined
//   const { token } = nookies.get()

//   // Tanlangan til matnini aniqlash (Kichik harf yoki katta harfda)
//   const getLocaleLabel = (loc) => {
//     switch (loc) {
//       case 'uz': return 'UZ';
//       case 'ru': return 'RU';
//       case 'en': return 'EN';
//       default: return 'UZ';
//     }
//   }

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>

//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/">
//                 <a className={cls.brandLogo}>
//                   <EvosLogo />
//                 </a>
//               </Link>
//               <Box className={cls.navbar}>
//                 <Navbar />
//               </Box>
//             </div>

//             {/* RIGHT */}
//             <div className={cls.headerRightBox}>

//               {/* ADDRESS */}
//               <button className={cls.address} onClick={handleClick2}>
//                 {/* LOKATSIYA ICONI SHU YERDA O'ZGARTIRILDI VA RANG BERILDI */}
//                 <LocationOnRoundedIcon sx={{ color: '#007855' }} />
//                 <p>
//                   {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}
//                 </p>
//                 <ExpandIcon />
//               </button>

//               {/* LANGUAGE SECTION */}
//               <div className={cls.lang} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
//                 {/* YERSAYORA ICONI - RANGI #309b42 */}
//                 <LanguageIcon sx={{ color: '#007855' }} />

//                 {/* TANLANGAN TIL MATNI */}
//                 <Typography 
//                    variant="body1" 
//                    sx={{ 
//                      ml: 1, 
//                      fontWeight: 600, 
//                      fontSize: '14px', 
//                      textTransform: 'uppercase',
//                      color: '#000' 
//                    }}
//                 >
//                   {getLocaleLabel(locale)}
//                 </Typography>

//                 <div className={cls.expandIcon} style={{ marginLeft: '4px' }}>
//                   <ExpandIcon />
//                 </div>

//                 {/* HOVER QILGANDA CHIQADIGAN RO'YXAT */}
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     <Link href={router.asPath} locale="uz">
//                       <a className={cls.listItem}>
//                         <img src="/images/svg/uz.svg" alt="uz" />
//                         <Typography sx={{ ml: 2 }}>O’zbekcha</Typography>
//                       </a>
//                     </Link>

//                     <Link href={router.asPath} locale="ru">
//                       <a className={cls.listItem}>
//                         <img src="/images/svg/ru.svg" alt="ru" />
//                         <Typography sx={{ ml: 2 }}>Русский</Typography>
//                       </a>
//                     </Link>

//                     <Link href={router.asPath} locale="en">
//                       <a className={cls.listItem}>
//                         <img src="/images/svg/en.svg" alt="en" />
//                         <Typography sx={{ ml: 2 }}>English</Typography>
//                       </a>
//                     </Link>
//                   </div>
//                 </div>
//               </div>

//               {/* USER ACCOUNT */}
//               <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
//                 <User className={cls.userIcon} color="#007855" />
//               </div>

//             </div>
//           </div>
//         </Container>

//         <RightMenu open={openRightMenu} onClose={handleCloseRightMenu} />
//       </div>

//       <AddressPopup
//         onOpenAddress={onOpenAddress}
//         anchorEl={anchorEl2}
//         handleClose={handleClose}
//       />

//       <Popover
//         id={idLogin}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//       >
//         <LoginPopover />
//       </Popover>
//     </>
//   )
// }

// export default Header


// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import Image from 'next/image'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'

// import basket from '../../public/images/svg/basket.svg'

// /* ICONS */
// import {
//   ExpandIcon,
//   EvosLogo,
//   MenuIcon,
//   User
// } from '../Icons'

// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded'
// import LanguageIcon from '@mui/icons-material/Language'

// import AddressPopup from './AddressPopup'

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const totalPrice = useSelector(
//     (state) => cartTotalPriceSelector(state),
//     shallowEqual
//   )

//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2] = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)

//   const handleOpenDrawer = () => {
//     dispatch(openCartDrawer())
//   }

//   const handleOpenRightMenu = () => {
//     setOpenRightMenu(!openRightMenu)
//   }

//   const handleCloseRightMenu = () => {
//     setOpenRightMenu(false)
//   }

//   const handleClick2 = (event) => {
//     setAnchorEl2(event.currentTarget)
//   }

//   const handleClose = () => {
//     setAnchorEl2(null)
//   }

//   const handleLoginClick = (event) => {
//     setAnchorLoginEl(event.currentTarget)
//   }

//   const handleLoginClose = () => {
//     setAnchorLoginEl(null)
//   }

//   const openLogin = Boolean(anchorLoginEl)
//   const idLogin = openLogin ? 'login-popover' : undefined
//   const { token } = nookies.get()

//   // Tanlangan til matnini aniqlash
//   const getLocaleLabel = (loc) => {
//     switch (loc) {
//       case 'uz': return 'UZ';
//       case 'ru': return 'RU';
//       case 'en': return 'EN';
//       default: return 'UZ';
//     }
//   }

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>

//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/">
//                 <a className={cls.brandLogo}>
//                   <EvosLogo />
//                 </a>
//               </Link>
//               <Box className={cls.navbar}>
//                 <Navbar />
//               </Box>
//             </div>

//             {/* RIGHT */}
//             <div className={cls.headerRightBox}>

//               {/* ADDRESS SECTION */}
//               <button className={cls.address} onClick={handleClick2} style={{ display: 'flex', alignItems: 'center' }}>
//                 {/* LOKATSIYA ICONI: FAQAT BORDER RANGI VA KATTAROQ HAJM */}
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   color: '#309b42',
//                   transform: 'scale(1.0)', // Iconni kattalashtirish
//                   marginRight: '8px'
//                 }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>
//                   {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}
//                 </p>
//                 <ExpandIcon />
//               </button>

//               {/* LANGUAGE SECTION */}
//               <div className={cls.lang} style={{ display: 'flex', alignItems: 'center', transform: 'scale(1.3)', cursor: 'pointer' }}>
//                 <LanguageIcon sx={{ color: '#007855' }} />

//                 <Typography
//                   variant="body1"
//                   sx={{
//                     ml: 1,
//                     fontWeight: 600,
//                     fontSize: '14px',
//                     textTransform: 'uppercase',
//                     color: '#000'
//                   }}
//                 >
//                   {getLocaleLabel(locale)}
//                 </Typography>

//                 <div className={cls.expandIcon} style={{ marginLeft: '4px' }}>
//                   <ExpandIcon />
//                 </div>

//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     <Link href={router.asPath} locale="uz">
//                       <a className={cls.listItem}>
//                         <img src="/images/svg/uz.svg" alt="uz" />
//                         <Typography sx={{ ml: 2 }}>O’zbekcha</Typography>
//                       </a>
//                     </Link>
//                     <Link href={router.asPath} locale="ru">
//                       <a className={cls.listItem}>
//                         <img src="/images/svg/ru.svg" alt="ru" />
//                         <Typography sx={{ ml: 2 }}>Русский</Typography>
//                       </a>
//                     </Link>
//                     <Link href={router.asPath} locale="en">
//                       <a className={cls.listItem}>
//                         <img src="/images/svg/en.svg" alt="en" />
//                         <Typography sx={{ ml: 2 }}>English</Typography>
//                       </a>
//                     </Link>
//                   </div>
//                 </div>
//               </div>

//               {/* USER ACCOUNT */}
//               {/* <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick} style={{transform: 'scale(1.0)' }}>
//                 <User className={cls.userIcon} color="#007855" />
//               </div> */}
//               <div
//                 className={token ? cls.userActive : cls.user}
//                 onClick={handleLoginClick}
//               >
//                 {/* Agar token bo'lsa (registratsiya o'tgan bo'lsa) oq rang, bo'lmasa yashil */}
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>
//           </div>
//         </Container>

//         <RightMenu open={openRightMenu} onClose={handleCloseRightMenu} />
//       </div>

//       <AddressPopup
//         onOpenAddress={onOpenAddress}
//         anchorEl={anchorEl2}
//         handleClose={handleClose}
//       />

//       <Popover
//         id={idLogin}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//       >
//         <LoginPopover />
//       </Popover>
//     </>
//   )
// }

// export default Header





















// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'

// /* ICONS */
// import {
//   ExpandIcon,
//   EvosLogo,
//   User
// } from '../Icons'

// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LanguageIcon from '@mui/icons-material/Language'
// import AddressPopup from './AddressPopup'

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const totalPrice = useSelector(
//     (state) => cartTotalPriceSelector(state),
//     shallowEqual
//   )

//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2] = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)

//   const handleOpenDrawer = () => {
//     dispatch(openCartDrawer())
//   }

//   const handleClick2 = (event) => {
//     setAnchorEl2(event.currentTarget)
//   }

//   const handleClose = () => {
//     setAnchorEl2(null)
//   }

//   const handleLoginClick = (event) => {
//     setAnchorLoginEl(event.currentTarget)
//   }

//   const handleLoginClose = () => {
//     setAnchorLoginEl(null)
//   }

//   const openLogin = Boolean(anchorLoginEl)
//   const idLogin = openLogin ? 'login-popover' : undefined
//   const { token } = nookies.get()

//   const getLocaleLabel = (loc) => {
//     switch (loc) {
//       case 'uz': return 'UZ';
//       case 'ru': return 'RU';
//       case 'en': return 'EN';
//       default: return 'UZ';
//     }
//   }

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>

//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/">
//                 <a className={cls.brandLogo}>
//                   <EvosLogo />
//                 </a>
//               </Link>
//               <Box className={cls.navbar}>
//                 <Navbar />
//               </Box>
//             </div>

//             {/* RIGHT */}
//             <div className={cls.headerRightBox}>

//               {/* ADDRESS SECTION */}
//               <button className={cls.address} onClick={handleClick2}>
//                 <div style={{ display: 'flex', alignItems: 'center', marginRight: '8px' }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>
//                   {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}

//                 </p>
//                 <ExpandIcon />
//               </button>

//               {/* LANGUAGE SECTION - DROPDOWN QISMI SHU YERDA */}
//               <div className={cls.lang}>
//                 <div style={{ display: 'flex', alignItems: 'center' }}>
//                     <LanguageIcon sx={{ color: '#007855', fontSize: '32px'}} />
//                     <Typography
//                         variant="body1"
//                         sx={{
//                             ml: 1,
//                             fontWeight: 600,
//                             fontSize: '14px',
//                             textTransform: 'uppercase',
//                             color: '#000'
//                         }}
//                     >
//                         {getLocaleLabel(locale)}
//                     </Typography>
//                     <div className={cls.expandIcon} style={{ marginLeft: '4px' }}>
//                         <ExpandIcon />
//                     </div>
//                 </div>

//                 {/* SCSS dagi .wrapper klassi hoverda ishlashi uchun */}
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     {['uz', 'ru', 'en'].map((lng) => (
//                         <Link key={lng} href={router.asPath} locale={lng}>
//                             <a className={cls.listItem}>
//                                 <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
//                                 <Typography sx={{ ml: 2 }}>
//                                     {lng === 'uz' ? 'O’zbekcha' : lng === 'ru' ? 'Русский' : 'English'}
//                                 </Typography>
//                             </a>
//                         </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* USER ACCOUNT */}
//               <div
//                 className={token ? cls.userActive : cls.user}
//                 onClick={handleLoginClick}
//               >
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>
//           </div>
//         </Container>

//         <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
//       </div>

//       <AddressPopup
//         onOpenAddress={onOpenAddress}
//         anchorEl={anchorEl2}
//         handleClose={handleClose}
//       />

//       <Popover
//         id={idLogin}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//         transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <LoginPopover />
//       </Popover>
//     </>
//   )
// }

// export default Header




















// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'

// import { ExpandIcon, EvosLogo, User } from '../Icons'

// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LanguageIcon from '@mui/icons-material/Language'
// import MenuIcon from '@mui/icons-material/Menu'
// import CloseIcon from '@mui/icons-material/Close'
// import AddressPopup from './AddressPopup'

// // ─── MOBILE MENU (inline) ───────────────────────────────────────────────────
// function MobileDrawer({ open, onClose, onOpenAddress, onLoginClick, currentAddress, locale, router, token }) {
//   const [aboutOpen, setAboutOpen] = useState(false)
//   const [kidsOpen, setKidsOpen]   = useState(false)
//   const [langOpen, setLangOpen]   = useState(false)
//   const { pathname } = router

//   const close = () => { onClose(); setAboutOpen(false); setKidsOpen(false); setLangOpen(false) }

//   const getLangLabel = (l) => ({ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l] || l)

//   const row = (onClick, children, active) => (
//     <button onClick={onClick} style={{
//       display:'flex', alignItems:'center', justifyContent:'space-between',
//       width:'100%', padding:'14px 20px', background:'none', border:'none',
//       borderBottom:'1px solid #f5f5f5', cursor:'pointer',
//       fontSize:15, fontWeight: active ? 700 : 500, color: active ? '#007855' : '#111',
//     }}>{children}</button>
//   )

//   const chevron = (isOpen) => (
//     <span style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition:'0.25s', display:'flex', flexShrink:0 }}>
//       <ExpandIcon />
//     </span>
//   )

//   return (
//     <>
//       {/* Overlay */}
//       {open && (
//         <div onClick={close} style={{
//           position:'fixed', inset:0, backgroundColor:'rgba(0,0,0,0.45)',
//           backdropFilter:'blur(4px)', zIndex:10000,
//         }}/>
//       )}

//       {/* Drawer */}
//       <div style={{
//         position:'fixed', top:0, right:0,
//         width:'85vw', maxWidth:340, height:'100vh',
//         backgroundColor:'#fff', zIndex:10001,
//         transform: open ? 'translateX(0)' : 'translateX(110%)',
//         transition:'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
//         display:'flex', flexDirection:'column', overflowY:'auto',
//         boxShadow:'-4px 0 24px rgba(0,0,0,0.13)',
//       }}>

//         {/* Bosh */}
//         <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 20px', borderBottom:'1px solid #f0f0f0' }}>
//           <span style={{ fontSize:16, fontWeight:700, color:'#111' }}>Menyu</span>
//           <button onClick={close} style={{ background:'none', border:'none', cursor:'pointer', padding:4, display:'flex' }}>
//             <CloseIcon style={{ fontSize:24, color:'#555' }} />
//           </button>
//         </div>

//         {/* Manzil */}
//         <button onClick={(e) => { close(); onOpenAddress?.(e) }} style={{
//           display:'flex', alignItems:'center', gap:10,
//           padding:'14px 20px', background:'#f8fffe',
//           border:'none', borderBottom:'1px solid #f0f0f0',
//           cursor:'pointer', width:'100%', textAlign:'left',
//         }}>
//           <LocationIcon stroke="#007855" fill="none" />
//           <span style={{ fontSize:14, color:'#007855', fontWeight:500, flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
//             {currentAddress?.address?.replace('Узбекистан, Ташкент,','') || menu[locale].selectYourAddress}
//           </span>
//           <ExpandIcon />
//         </button>

//         {/* Nav */}
//         <div style={{ flex:1 }}>

//           {/* Biz haqimizda */}
//           {row(() => setAboutOpen(v=>!v), <><span>{menu[locale].abouts}</span>{chevron(aboutOpen)}</>, false)}
//           {aboutOpen && (
//             <div style={{ background:'#f9f9f9', paddingLeft:12 }}>
//               {[
//                 { href:'/news',    label:menu[locale].news },
//                 { href:'/contacts',label:menu[locale].contacts },
//                 { href:'/about/gallery/gallery-item/#gallery', label:menu[locale].certificates },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{ display:'block', padding:'12px 20px', fontSize:14, color:'#444', textDecoration:'none' }}>
//                     {item.label}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* Oddiy linklar */}
//           {[
//             { href:'/branches',      label:menu[locale].branches },
//             { href:'/vacancy',       label:menu[locale].vacancies },
//             { href:'/table-service', label:menu[locale].tableService },
//           ].map(item => (
//             <Link key={item.href} href={item.href}>
//               <a onClick={close} style={{
//                 display:'block', padding:'14px 20px', fontSize:15,
//                 color: pathname===item.href ? '#007855' : '#111',
//                 fontWeight: pathname===item.href ? 700 : 500,
//                 textDecoration:'none', borderBottom:'1px solid #f5f5f5',
//               }}>{item.label}</a>
//             </Link>
//           ))}

//           {/* Kids */}
//           {row(() => setKidsOpen(v=>!v),
//             <><span style={{ fontWeight:900, color:'#0a8cdc', fontSize:18 }}>kids</span>{chevron(kidsOpen)}</>,
//           false)}
//           {kidsOpen && (
//             <div style={{ background:'#f9f9f9', padding:'8px 20px 12px', borderBottom:'1px solid #f5f5f5' }}>
//               {[
//                 { href:'/kids/playgrounds/', label:menu[locale].playground, bg:'#fa6464' },
//                 { href:'/kids/aquagrim/',    label:menu[locale].aquagrim,   bg:'#00b987' },
//                 { href:'/kids/events/',      label:menu[locale].events,     bg:'#ffeb32', color:'#fa6464' },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{
//                     display:'inline-block', margin:'4px 4px 4px 0',
//                     padding:'6px 14px', borderRadius:20,
//                     background:item.bg, color: item.color || '#fff',
//                     fontSize:13, fontWeight:700, textDecoration:'none',
//                   }}>{item.label}</a>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Pastki qism */}
//         <div style={{ borderTop:'1px solid #f0f0f0', padding:'16px 20px', display:'flex', flexDirection:'column', gap:10 }}>

//           {/* Til */}
//           <button onClick={() => setLangOpen(v=>!v)} style={{
//             display:'flex', alignItems:'center', gap:8,
//             background:'none', border:'none', cursor:'pointer', padding:'8px 0', width:'100%',
//           }}>
//             <LanguageIcon style={{ color:'#007855', fontSize:22 }} />
//             <span style={{ fontSize:14, fontWeight:600, color:'#111' }}>{getLangLabel(locale)}</span>
//             <span style={{ marginLeft:'auto', transform: langOpen?'rotate(180deg)':'none', transition:'0.25s', display:'flex' }}>
//               <ExpandIcon />
//             </span>
//           </button>
//           {langOpen && (
//             <div style={{ paddingLeft:8 }}>
//               {['uz','ru','en'].map(lng => (
//                 <Link key={lng} href={router.asPath} locale={lng}>
//                   <a onClick={close} style={{
//                     display:'flex', alignItems:'center', gap:10, padding:'10px 8px',
//                     textDecoration:'none', fontSize:14,
//                     color: locale===lng ? '#007855' : '#444',
//                     fontWeight: locale===lng ? 700 : 400,
//                   }}>
//                     <img src={`/images/svg/${lng}.svg`} alt={lng} width={22} height={22} />
//                     {getLangLabel(lng)}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* Login */}
//           <button onClick={() => { close(); onLoginClick?.() }} style={{
//             display:'flex', alignItems:'center', gap:10,
//             padding:'12px 16px', borderRadius:12,
//             border:'2px solid #007855',
//             background: token ? '#007855' : 'transparent',
//             cursor:'pointer', width:'100%',
//           }}>
//             <User color={token ? '#fff' : '#007855'} />
//             <span style={{ fontSize:14, fontWeight:600, color: token ? '#fff' : '#007855' }}>
//               {token ? (menu[locale].myOrders || 'Buyurtmalarim') : (menu[locale].login || 'Kirish')}
//             </span>
//           </button>
//         </div>
//       </div>
//     </>
//   )
// }
// // ────────────────────────────────────────────────────────────────────────────

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2]         = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)
//   const [mobileOpen, setMobileOpen]       = useState(false)

//   const handleOpenDrawer = () => dispatch(openCartDrawer())
//   const handleClick2     = (e) => setAnchorEl2(e?.currentTarget || null)
//   const handleClose      = ()  => setAnchorEl2(null)
//   const handleLoginClick = (e) => setAnchorLoginEl(e.currentTarget)
//   const handleLoginClose = ()  => setAnchorLoginEl(null)

//   const openLogin = Boolean(anchorLoginEl)
//   const { token } = nookies.get()

//   const getLocaleLabel = (loc) => ({ uz:'UZ', ru:'RU', en:'EN' }[loc] || 'UZ')

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>

//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/"><a className={cls.brandLogo}><EvosLogo /></a></Link>
//               <Box className={cls.navbar}><Navbar /></Box>
//             </div>

//             {/* RIGHT — Desktop */}
//             <div className={cls.headerRightBox}>
//               <button className={cls.address} onClick={handleClick2}>
//                 <div style={{ display:'flex', alignItems:'center', marginRight:'8px' }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>{currentAddress?.address?.replace('Узбекистан, Ташкент,','') || menu[locale].selectYourAddress}</p>
//                 <ExpandIcon />
//               </button>

//               <div className={cls.lang}>
//                 <div style={{ display:'flex', alignItems:'center' }}>
//                   <LanguageIcon sx={{ color:'#007855', fontSize:'32px' }} />
//                   <Typography variant="body1" sx={{ ml:1, fontWeight:600, fontSize:'14px', textTransform:'uppercase', color:'#000' }}>
//                     {getLocaleLabel(locale)}
//                   </Typography>
//                   <div className={cls.expandIcon} style={{ marginLeft:'4px' }}><ExpandIcon /></div>
//                 </div>
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     {['uz','ru','en'].map((lng) => (
//                       <Link key={lng} href={router.asPath} locale={lng}>
//                         <a className={cls.listItem}>
//                           <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
//                           <Typography sx={{ ml:2 }}>{lng==='uz'?"O'zbekcha":lng==='ru'?'Русский':'English'}</Typography>
//                         </a>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>

//             {/* RIGHT — Mobile hamburger */}
//             <button
//               className={cls.mobileMenuBtn}
//               onClick={() => setMobileOpen(true)}
//             >
//               <MenuIcon style={{ fontSize:28, color:'#007855' }} />
//             </button>

//           </div>
//         </Container>
//         <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
//       </div>

//       {/* Mobile Drawer */}
//       <MobileDrawer
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         onOpenAddress={onOpenAddress}
//         onLoginClick={handleLoginClick}
//         currentAddress={currentAddress}
//         locale={locale}
//         router={router}
//         token={token}
//       />

//       <AddressPopup onOpenAddress={onOpenAddress} anchorEl={anchorEl2} handleClose={handleClose} />

//       <Popover
//         id={openLogin ? 'login-popover' : undefined}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//         anchorOrigin={{ vertical:'bottom', horizontal:'right' }}
//         transformOrigin={{ vertical:'top', horizontal:'right' }}
//       >
//         <LoginPopover />
//       </Popover>
//     </>
//   )
// }

// export default Header
























// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'

// import { ExpandIcon, EvosLogo, User } from '../Icons'

// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LanguageIcon from '@mui/icons-material/Language'
// import MenuIcon from '@mui/icons-material/Menu'
// import CloseIcon from '@mui/icons-material/Close'
// import AddressPopup from './AddressPopup'

// // ─── MOBILE MENU (inline) ───────────────────────────────────────────────────
// function MobileDrawer({ open, onClose, onOpenAddress, onLoginClick, currentAddress, locale, router, token }) {
//   const [aboutOpen, setAboutOpen] = useState(false)
//   const [kidsOpen, setKidsOpen]   = useState(false)
//   const [langOpen, setLangOpen]   = useState(false)
//   const { pathname } = router

//   const close = () => { onClose(); setAboutOpen(false); setKidsOpen(false); setLangOpen(false) }

//   const getLangLabel = (l) => ({ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l] || l)

//   const row = (onClick, children, active) => (
//     <button onClick={onClick} style={{
//       display:'flex', alignItems:'center', justifyContent:'space-between',
//       width:'100%', padding:'14px 20px', background:'none', border:'none',
//       borderBottom:'1px solid #f5f5f5', cursor:'pointer',
//       fontSize:15, fontWeight: active ? 700 : 500, color: active ? '#007855' : '#111',
//     }}>{children}</button>
//   )

//   const chevron = (isOpen) => (
//     <span style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition:'0.25s', display:'flex', flexShrink:0 }}>
//       <ExpandIcon />
//     </span>
//   )

//   return (
//     <>
//       {/* Overlay */}
//       {open && (
//         <div onClick={close} style={{
//           position:'fixed', inset:0, backgroundColor:'rgba(0,0,0,0.45)',
//           backdropFilter:'blur(4px)', zIndex:10000,
//         }}/>
//       )}

//       {/* Drawer */}
//       <div style={{
//         position:'fixed', top:0, right:0,
//         width:'85vw', maxWidth:340, height:'100vh',
//         backgroundColor:'#fff', zIndex:10001,
//         transform: open ? 'translateX(0)' : 'translateX(110%)',
//         transition:'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
//         display:'flex', flexDirection:'column', overflowY:'auto',
//         boxShadow:'-4px 0 24px rgba(0,0,0,0.13)',
//       }}>

//         {/* Bosh */}
//         <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 20px', borderBottom:'1px solid #f0f0f0' }}>
//           <span style={{ fontSize:16, fontWeight:700, color:'#111' }}>Menyu</span>
//           <button onClick={close} style={{ background:'none', border:'none', cursor:'pointer', padding:4, display:'flex' }}>
//             <CloseIcon style={{ fontSize:24, color:'#555' }} />
//           </button>
//         </div>

//         {/* Manzil */}
//         <button onClick={(e) => { close(); onOpenAddress?.(e) }} style={{
//           display:'flex', alignItems:'center', gap:10,
//           padding:'14px 20px', background:'#f8fffe',
//           border:'none', borderBottom:'1px solid #f0f0f0',
//           cursor:'pointer', width:'100%', textAlign:'left',
//         }}>
//           <LocationIcon stroke="#007855" fill="none" />
//           <span style={{ fontSize:14, color:'#007855', fontWeight:500, flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
//             {currentAddress?.address?.replace('Узбекистан, Ташкент,','') || menu[locale].selectYourAddress}
//           </span>
//           <ExpandIcon />
//         </button>

//         {/* Nav */}
//         <div style={{ flex:1 }}>

//           {/* Biz haqimizda */}
//           {row(() => setAboutOpen(v=>!v), <><span>{menu[locale].abouts}</span>{chevron(aboutOpen)}</>, false)}
//           {aboutOpen && (
//             <div style={{ background:'#f9f9f9', paddingLeft:12 }}>
//               {[
//                 { href:'/news',    label:menu[locale].news },
//                 { href:'/contacts',label:menu[locale].contacts },
//                 { href:'/about/gallery/gallery-item/#gallery', label:menu[locale].certificates },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{ display:'block', padding:'12px 20px', fontSize:14, color:'#444', textDecoration:'none' }}>
//                     {item.label}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* Oddiy linklar */}
//           {[
//             { href:'/branches',      label:menu[locale].branches },
//             { href:'/vacancy',       label:menu[locale].vacancies },
//             { href:'/table-service', label:menu[locale].tableService },
//           ].map(item => (
//             <Link key={item.href} href={item.href}>
//               <a onClick={close} style={{
//                 display:'block', padding:'14px 20px', fontSize:15,
//                 color: pathname===item.href ? '#007855' : '#111',
//                 fontWeight: pathname===item.href ? 700 : 500,
//                 textDecoration:'none', borderBottom:'1px solid #f5f5f5',
//               }}>{item.label}</a>
//             </Link>
//           ))}

//           {/* Kids */}
//           {row(() => setKidsOpen(v=>!v),
//             <><span style={{ fontWeight:900, color:'#0a8cdc', fontSize:18 }}>kids</span>{chevron(kidsOpen)}</>,
//           false)}
//           {kidsOpen && (
//             <div style={{ background:'#f9f9f9', padding:'8px 20px 12px', borderBottom:'1px solid #f5f5f5' }}>
//               {[
//                 { href:'/kids/playgrounds/', label:menu[locale].playground, bg:'#fa6464' },
//                 { href:'/kids/aquagrim/',    label:menu[locale].aquagrim,   bg:'#00b987' },
//                 { href:'/kids/events/',      label:menu[locale].events,     bg:'#ffeb32', color:'#fa6464' },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{
//                     display:'inline-block', margin:'4px 4px 4px 0',
//                     padding:'6px 14px', borderRadius:20,
//                     background:item.bg, color: item.color || '#fff',
//                     fontSize:13, fontWeight:700, textDecoration:'none',
//                   }}>{item.label}</a>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Pastki qism */}
//         <div style={{ borderTop:'1px solid #f0f0f0', padding:'16px 20px', display:'flex', flexDirection:'column', gap:10 }}>

//           {/* Til */}
//           <button onClick={() => setLangOpen(v=>!v)} style={{
//             display:'flex', alignItems:'center', gap:8,
//             background:'none', border:'none', cursor:'pointer', padding:'8px 0', width:'100%',
//           }}>
//             <LanguageIcon style={{ color:'#007855', fontSize:22 }} />
//             <span style={{ fontSize:14, fontWeight:600, color:'#111' }}>{getLangLabel(locale)}</span>
//             <span style={{ marginLeft:'auto', transform: langOpen?'rotate(180deg)':'none', transition:'0.25s', display:'flex' }}>
//               <ExpandIcon />
//             </span>
//           </button>
//           {langOpen && (
//             <div style={{ paddingLeft:8 }}>
//               {['uz','ru','en'].map(lng => (
//                 <Link key={lng} href={router.asPath} locale={lng}>
//                   <a onClick={close} style={{
//                     display:'flex', alignItems:'center', gap:10, padding:'10px 8px',
//                     textDecoration:'none', fontSize:14,
//                     color: locale===lng ? '#007855' : '#444',
//                     fontWeight: locale===lng ? 700 : 400,
//                   }}>
//                     <img src={`/images/svg/${lng}.svg`} alt={lng} width={22} height={22} />
//                     {getLangLabel(lng)}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* ✅ Login — event yuboriladi, keyin drawer yopiladi */}
//           <button onClick={(e) => { close(); onLoginClick?.(e) }} style={{
//             display:'flex', alignItems:'center', gap:10,
//             padding:'12px 16px', borderRadius:12,
//             border:'2px solid #007855',
//             background: token ? '#007855' : 'transparent',
//             cursor:'pointer', width:'100%',
//           }}>
//             <User color={token ? '#fff' : '#007855'} />
//             <span style={{ fontSize:14, fontWeight:600, color: token ? '#fff' : '#007855' }}>
//               {token ? (menu[locale].myOrders || 'Buyurtmalarim') : (menu[locale].login || 'Kirish')}
//             </span>
//           </button>
//         </div>
//       </div>
//     </>
//   )
// }
// // ────────────────────────────────────────────────────────────────────────────

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2]         = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)
//   const [mobileOpen, setMobileOpen]       = useState(false)

//   const handleOpenDrawer = () => dispatch(openCartDrawer())
//   const handleClick2     = (e) => setAnchorEl2(e?.currentTarget || null)
//   const handleClose      = ()  => setAnchorEl2(null)
//   // ✅ FIX: e bo'lmasa null o'rnatadi, xato chiqmaydi
//   const handleLoginClick = (e) => setAnchorLoginEl(e?.currentTarget || null)
//   const handleLoginClose = ()  => setAnchorLoginEl(null)

//   const openLogin = Boolean(anchorLoginEl)
//   const { token } = nookies.get()

//   const getLocaleLabel = (loc) => ({ uz:'UZ', ru:'RU', en:'EN' }[loc] || 'UZ')

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>

//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/"><a className={cls.brandLogo}><EvosLogo /></a></Link>
//               <Box className={cls.navbar}><Navbar /></Box>
//             </div>

//             {/* RIGHT — Desktop */}
//             <div className={cls.headerRightBox}>
//               <button className={cls.address} onClick={handleClick2}>
//                 <div style={{ display:'flex', alignItems:'center', marginRight:'8px' }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>{currentAddress?.address?.replace('Узбекистан, Ташкент,','') || menu[locale].selectYourAddress}</p>
//                 <ExpandIcon />
//               </button>

//               <div className={cls.lang}>
//                 <div style={{ display:'flex', alignItems:'center' }}>
//                   <LanguageIcon sx={{ color:'#007855', fontSize:'32px' }} />
//                   <Typography variant="body1" sx={{ ml:1, fontWeight:600, fontSize:'14px', textTransform:'uppercase', color:'#000' }}>
//                     {getLocaleLabel(locale)}
//                   </Typography>
//                   <div className={cls.expandIcon} style={{ marginLeft:'4px' }}><ExpandIcon /></div>
//                 </div>
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     {['uz','ru','en'].map((lng) => (
//                       <Link key={lng} href={router.asPath} locale={lng}>
//                         <a className={cls.listItem}>
//                           <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
//                           <Typography sx={{ ml:2 }}>{lng==='uz'?"O'zbekcha":lng==='ru'?'Русский':'English'}</Typography>
//                         </a>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>

//             {/* RIGHT — Mobile hamburger */}
//             <button
//               className={cls.mobileMenuBtn}
//               onClick={() => setMobileOpen(true)}
//             >
//               <MenuIcon style={{ fontSize:28, color:'#007855' }} />
//             </button>

//           </div>
//         </Container>
//         <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
//       </div>

//       {/* Mobile Drawer */}
//       <MobileDrawer
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         onOpenAddress={onOpenAddress}
//         onLoginClick={handleLoginClick}
//         currentAddress={currentAddress}
//         locale={locale}
//         router={router}
//         token={token}
//       />

//       <AddressPopup onOpenAddress={onOpenAddress} anchorEl={anchorEl2} handleClose={handleClose} />

//       <Popover
//         id={openLogin ? 'login-popover' : undefined}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//         anchorOrigin={{ vertical:'bottom', horizontal:'right' }}
//         transformOrigin={{ vertical:'top', horizontal:'right' }}
//       >
//         <LoginPopover />
//       </Popover>
//     </>
//   )
// }

// export default Header



















// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover, Dialog, DialogContent, useMediaQuery, useTheme } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import { useDispatch, useSelector } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'
// import { ExpandIcon, EvosLogo, User } from '../Icons'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LanguageIcon from '@mui/icons-material/Language'
// import MenuIcon from '@mui/icons-material/Menu'
// import CloseIcon from '@mui/icons-material/Close'
// import AddressPopup from './AddressPopup'

// // ─── MOBILE MENU ─────────────────────────────────────────────────────────────
// function MobileDrawer({ open, onClose, onOpenAddress, onLoginClick, currentAddress, locale, router, token }) {
//   const [aboutOpen, setAboutOpen] = useState(false)
//   const [kidsOpen, setKidsOpen] = useState(false)
//   const [langOpen, setLangOpen] = useState(false)
//   const { pathname } = router

//   const close = () => { onClose(); setAboutOpen(false); setKidsOpen(false); setLangOpen(false) }
//   const getLangLabel = (l) => ({ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l] || l)

//   const row = (onClick, children, active) => (
//     <button onClick={onClick} style={{
//       display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//       width: '100%', padding: '14px 20px', background: 'none', border: 'none',
//       borderBottom: '1px solid #f5f5f5', cursor: 'pointer',
//       fontSize: 15, fontWeight: active ? 700 : 500, color: active ? '#007855' : '#111',
//     }}>{children}</button>
//   )

//   const chevron = (isOpen) => (
//     <span style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex', flexShrink: 0 }}>
//       <ExpandIcon />
//     </span>
//   )

//   return (
//     <>
//       {open && (
//         <div onClick={close} style={{
//           position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
//           backdropFilter: 'blur(4px)', zIndex: 10000,
//         }} />
//       )}

//       <div style={{
//         position: 'fixed', top: 0, right: 0,
//         width: '85vw', maxWidth: 340, height: '100vh',
//         backgroundColor: '#fff', zIndex: 10001,
//         transform: open ? 'translateX(0)' : 'translateX(110%)',
//         transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
//         display: 'flex', flexDirection: 'column', overflowY: 'auto',
//         boxShadow: '-4px 0 24px rgba(0,0,0,0.13)',
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
//           <span style={{ fontSize: 16, fontWeight: 700, color: '#111' }}>Menyu</span>
//           <button onClick={close} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
//             <CloseIcon style={{ fontSize: 24, color: '#555' }} />
//           </button>
//         </div>

//         <button onClick={(e) => { close(); onOpenAddress?.(e) }} style={{
//           display: 'flex', alignItems: 'center', gap: 10,
//           padding: '14px 20px', background: '#f8fffe',
//           border: 'none', borderBottom: '1px solid #f0f0f0',
//           cursor: 'pointer', width: '100%', textAlign: 'left',
//         }}>
//           <LocationIcon stroke="#007855" fill="none" />
//           <span style={{ fontSize: 14, color: '#007855', fontWeight: 500, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//             {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}
//           </span>
//           <ExpandIcon />
//         </button>

//         <div style={{ flex: 1 }}>
//           {row(() => setAboutOpen(v => !v), <><span>{menu[locale].abouts}</span>{chevron(aboutOpen)}</>, false)}
//           {aboutOpen && (
//             <div style={{ background: '#f9f9f9', paddingLeft: 12 }}>
//               {[
//                 { href: '/news', label: menu[locale].news },
//                 { href: '/contacts', label: menu[locale].contacts },
//                 { href: '/about/gallery/gallery-item/#gallery', label: menu[locale].certificates },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{ display: 'block', padding: '12px 20px', fontSize: 14, color: '#444', textDecoration: 'none' }}>
//                     {item.label}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {[
//             { href: '/branches', label: menu[locale].branches },
//             { href: '/vacancy', label: menu[locale].vacancies },
//             { href: '/table-service', label: menu[locale].tableService },
//           ].map(item => (
//             <Link key={item.href} href={item.href}>
//               <a onClick={close} style={{
//                 display: 'block', padding: '14px 20px', fontSize: 15,
//                 color: pathname === item.href ? '#007855' : '#111',
//                 fontWeight: pathname === item.href ? 700 : 500,
//                 textDecoration: 'none', borderBottom: '1px solid #f5f5f5',
//               }}>{item.label}</a>
//             </Link>
//           ))}

//           {row(() => setKidsOpen(v => !v),
//             <><span style={{ fontWeight: 900, color: '#0a8cdc', fontSize: 18 }}>kids</span>{chevron(kidsOpen)}</>,
//             false)}
//           {kidsOpen && (
//             <div style={{ background: '#f9f9f9', padding: '8px 20px 12px', borderBottom: '1px solid #f5f5f5' }}>
//               {[
//                 { href: '/kids/playgrounds/', label: menu[locale].playground, bg: '#fa6464' },
//                 { href: '/kids/aquagrim/', label: menu[locale].aquagrim, bg: '#00b987' },
//                 { href: '/kids/events/', label: menu[locale].events, bg: '#ffeb32', color: '#fa6464' },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{
//                     display: 'inline-block', margin: '4px 4px 4px 0',
//                     padding: '6px 14px', borderRadius: 20,
//                     background: item.bg, color: item.color || '#fff',
//                     fontSize: 13, fontWeight: 700, textDecoration: 'none',
//                   }}>{item.label}</a>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         <div style={{ borderTop: '1px solid #f0f0f0', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//           <button onClick={() => setLangOpen(v => !v)} style={{
//             display: 'flex', alignItems: 'center', gap: 8,
//             background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0', width: '100%',
//           }}>
//             <LanguageIcon style={{ color: '#007855', fontSize: 22 }} />
//             <span style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{getLangLabel(locale)}</span>
//             <span style={{ marginLeft: 'auto', transform: langOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex' }}>
//               <ExpandIcon />
//             </span>
//           </button>
//           {langOpen && (
//             <div style={{ paddingLeft: 8 }}>
//               {['uz', 'ru', 'en'].map(lng => (
//                 <Link key={lng} href={router.asPath} locale={lng}>
//                   <a onClick={close} style={{
//                     display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px',
//                     textDecoration: 'none', fontSize: 14,
//                     color: locale === lng ? '#007855' : '#444',
//                     fontWeight: locale === lng ? 700 : 400,
//                   }}>
//                     <img src={`/images/svg/${lng}.svg`} alt={lng} width={22} height={22} />
//                     {getLangLabel(lng)}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}

//           {/* ✅ Drawer yopiladi → animatsiya tugashi kutiladi → modal ochiladi */}
//           <button
//             onClick={() => { close(); setTimeout(() => onLoginClick?.(), 320) }}
//             style={{
//               display: 'flex', alignItems: 'center', gap: 10,
//               padding: '12px 16px', borderRadius: 12,
//               border: '2px solid #007855',
//               background: token ? '#007855' : 'transparent',
//               cursor: 'pointer', width: '100%',
//             }}
//           >
//             <User color={token ? '#fff' : '#007855'} />
//             <span style={{ fontSize: 14, fontWeight: 600, color: token ? '#fff' : '#007855' }}>
//               {token ? (menu[locale].myOrders || 'Buyurtmalarim') : (menu[locale].login || 'Kirish')}
//             </span>
//           </button>
//         </div>
//       </div>
//     </>
//   )
// }
// // ─────────────────────────────────────────────────────────────────────────────

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2] = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)
//   const [mobileOpen, setMobileOpen] = useState(false)
//   // ✅ Mobil login modal
//   const [mobileLoginOpen, setMobileLoginOpen] = useState(false)

//   const theme = useTheme()
//   const isMobileScreen = useMediaQuery(theme.breakpoints.down('sm'))

//   const handleOpenDrawer = () => dispatch(openCartDrawer())
//   const handleClick2 = (e) => setAnchorEl2(e?.currentTarget || null)
//   const handleClose = () => setAnchorEl2(null)

//   // ✅ Mobilda Dialog, desktopda Popover
//   const handleLoginClick = (e) => {
//     if (isMobileScreen) {
//       setMobileLoginOpen(true)
//     } else {
//       setAnchorLoginEl(e?.currentTarget || null)
//     }
//   }

//   const handleLoginClose = () => {
//     setAnchorLoginEl(null)
//     setMobileLoginOpen(false)
//   }

//   const openLogin = Boolean(anchorLoginEl)
//   const { token } = nookies.get()
//   const getLocaleLabel = (loc) => ({ uz: 'UZ', ru: 'RU', en: 'EN' }[loc] || 'UZ')

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>

//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/"><a className={cls.brandLogo}><EvosLogo /></a></Link>
//               <Box className={cls.navbar}><Navbar /></Box>
//             </div>

//             {/* RIGHT — Desktop */}
//             <div className={cls.headerRightBox}>
//               <button className={cls.address} onClick={handleClick2}>
//                 <div style={{ display: 'flex', alignItems: 'center', marginRight: '8px' }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>{currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}</p>
//                 <ExpandIcon />
//               </button>

//               <div className={cls.lang}>
//                 <div style={{ display: 'flex', alignItems: 'center' }}>
//                   <LanguageIcon sx={{ color: '#007855', fontSize: '32px' }} />
//                   <Typography variant="body1" sx={{ ml: 1, fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', color: '#000' }}>
//                     {getLocaleLabel(locale)}
//                   </Typography>
//                   <div className={cls.expandIcon} style={{ marginLeft: '4px' }}><ExpandIcon /></div>
//                 </div>
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     {['uz', 'ru', 'en'].map((lng) => (
//                       <Link key={lng} href={router.asPath} locale={lng}>
//                         <a className={cls.listItem}>
//                           <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
//                           <Typography sx={{ ml: 2 }}>{lng === 'uz' ? "O'zbekcha" : lng === 'ru' ? 'Русский' : 'English'}</Typography>
//                         </a>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>

//             {/* Mobile hamburger */}
//             <button className={cls.mobileMenuBtn} onClick={() => setMobileOpen(true)}>
//               <MenuIcon style={{ fontSize: 28, color: '#007855' }} />
//             </button>

//           </div>
//         </Container>
//         <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
//       </div>

//       {/* Mobile Drawer */}
//       <MobileDrawer
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         onOpenAddress={onOpenAddress}
//         onLoginClick={handleLoginClick}
//         currentAddress={currentAddress}
//         locale={locale}
//         router={router}
//         token={token}
//       />

//       <AddressPopup onOpenAddress={onOpenAddress} anchorEl={anchorEl2} handleClose={handleClose} />

//       {/* DESKTOP — Popover */}
//       <Popover
//         id={openLogin ? 'login-popover' : undefined}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//         transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <LoginPopover onClose={handleLoginClose} />
//       </Popover>

//       {/* ✅ MOBIL — ekran o'rtasida Dialog */}
//       <Dialog
//         open={mobileLoginOpen}
//         onClose={handleLoginClose}
//         fullWidth
//         maxWidth="xs"
//         PaperProps={{
//           sx: {
//             borderRadius: '20px',
//             margin: '16px',
//             width: 'calc(100% - 32px)',
//             maxWidth: '400px',
//             overflow: 'visible',
//             boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
//           }
//         }}
//         sx={{ zIndex: 10002 }}
//       >
//         {/* Header qismi */}
//         <Box sx={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           padding: '16px 20px',
//           borderBottom: '1px solid #f0f0f0',
//         }}>
//           <Typography sx={{ fontSize: 17, fontWeight: 700, color: '#111', fontFamily: '"Open Sans", sans-serif' }}>
//             {token
//               ? (menu[locale].myOrders || 'Buyurtmalarim')
//               : (menu[locale].login || 'Kirish')
//             }
//           </Typography>
//           <button
//             onClick={handleLoginClose}
//             style={{
//               background: '#f5f5f5',
//               border: 'none',
//               borderRadius: '50%',
//               width: 36,
//               height: 36,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               cursor: 'pointer',
//             }}
//           >
//             <CloseIcon style={{ fontSize: 20, color: '#555' }} />
//           </button>
//         </Box>

//         {/* LoginPopover content */}
//         <DialogContent sx={{ padding: '20px 20px 24px' }}>
//           <LoginPopover onClose={handleLoginClose} />
//         </DialogContent>
//       </Dialog>
//     </>
//   )
// }

// export default Header


































// import React, { useState } from 'react'
// import cls from './Header.module.scss'
// import { Container, Typography, Box, Popover, Dialog, DialogContent, useMediaQuery, useTheme } from '@mui/material'
// import nookies from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import { useDispatch, useSelector, shallowEqual } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'
// import { ExpandIcon, EvosLogo, User } from '../Icons'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'

// import LanguageIcon from '@mui/icons-material/Language'
// import MenuIcon from '@mui/icons-material/Menu'
// import CloseIcon from '@mui/icons-material/Close'
// import AddressPopup from './AddressPopup'

// // ─── BOTTOM NAV ICONS ────────────────────────────────────────────────────────
// const HomeIcon = ({ active }) => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <path d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
//       fill={active ? '#007855' : 'none'} stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" strokeLinejoin="round" />
//   </svg>
// )
// const BurgerMenuIcon = ({ active }) => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <rect x="3" y="5" width="18" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
//     <rect x="3" y="10.8" width="18" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
//     <rect x="3" y="16.6" width="12" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
//   </svg>
// )
// const CartBagIcon = ({ active, count }) => (
//   <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
//     <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//       <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z"
//         fill={count > 0 ? '#007855' : 'none'} stroke={count > 0 ? '#007855' : '#aaa'} strokeWidth="1.8" strokeLinejoin="round" />
//       <line x1="3" y1="6" x2="21" y2="6" stroke={count > 0 ? '#fff' : '#aaa'} strokeWidth="1.8" />
//       <path d="M16 10C16 12.21 14.21 14 12 14C9.79 14 8 12.21 8 10"
//         stroke={count > 0 ? '#fff' : '#aaa'} strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//     {count > 0 && (
//       <span style={{
//         position: 'absolute', top: -6, right: -8,
//         background: '#e53935', color: '#fff',
//         fontSize: 9, fontWeight: 800,
//         minWidth: 16, height: 16, borderRadius: 10,
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         padding: '0 3px', border: '2px solid #fff',
//         fontFamily: '"Open Sans", sans-serif',
//         animation: 'bnBadgePop 0.25s cubic-bezier(0.34,1.56,0.64,1)',
//       }}>
//         {count > 99 ? '99+' : count}
//       </span>
//     )}
//   </div>
// )
// const ProfileIcon = ({ active }) => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <circle cx="12" cy="8" r="4" fill={active ? '#007855' : 'none'} stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" />
//     <path d="M4 20C4 17 7.58 14.5 12 14.5C16.42 14.5 20 17 20 20"
//       stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" strokeLinecap="round" />
//   </svg>
// )
// // ─────────────────────────────────────────────────────────────────────────────

// // ─── MOBILE DRAWER ───────────────────────────────────────────────────────────
// function MobileDrawer({ open, onClose, onOpenAddress, onLoginClick, currentAddress, locale, router, token }) {
//   const [aboutOpen, setAboutOpen] = useState(false)
//   const [kidsOpen, setKidsOpen] = useState(false)
//   const [langOpen, setLangOpen] = useState(false)
//   const { pathname } = router

//   const close = () => { onClose(); setAboutOpen(false); setKidsOpen(false); setLangOpen(false) }
//   const getLangLabel = (l) => ({ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l] || l)

//   const row = (onClick, children, active) => (
//     <button onClick={onClick} style={{
//       display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//       width: '100%', padding: '14px 20px', background: 'none', border: 'none',
//       borderBottom: '1px solid #f5f5f5', cursor: 'pointer',
//       fontSize: 15, fontWeight: active ? 700 : 500, color: active ? '#007855' : '#111',
//     }}>{children}</button>
//   )

//   const chevron = (isOpen) => (
//     <span style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex', flexShrink: 0 }}>
//       <ExpandIcon />
//     </span>
//   )

//   return (
//     <>
//       {open && (
//         <div onClick={close} style={{
//           position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
//           backdropFilter: 'blur(4px)', zIndex: 10000,
//         }} />
//       )}
//       <div style={{
//         position: 'fixed', top: 0, right: 0,
//         width: '85vw', maxWidth: 340, height: '100vh',
//         backgroundColor: '#fff', zIndex: 10001,
//         transform: open ? 'translateX(0)' : 'translateX(110%)',
//         transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
//         display: 'flex', flexDirection: 'column', overflowY: 'auto',
//         boxShadow: '-4px 0 24px rgba(0,0,0,0.13)',
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
//           <span style={{ fontSize: 16, fontWeight: 700, color: '#111' }}>Menyu</span>
//           <button onClick={close} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
//             <CloseIcon style={{ fontSize: 24, color: '#555' }} />
//           </button>
//         </div>

//         <button onClick={(e) => { close(); onOpenAddress?.(e) }} style={{
//           display: 'flex', alignItems: 'center', gap: 10,
//           padding: '14px 20px', background: '#f8fffe',
//           border: 'none', borderBottom: '1px solid #f0f0f0',
//           cursor: 'pointer', width: '100%', textAlign: 'left',
//         }}>
//           <LocationIcon stroke="#007855" fill="none" />
//           <span style={{ fontSize: 14, color: '#007855', fontWeight: 500, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//             {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}
//           </span>
//           <ExpandIcon />
//         </button>

//         <div style={{ flex: 1 }}>
//           {row(() => setAboutOpen(v => !v), <><span>{menu[locale].abouts}</span>{chevron(aboutOpen)}</>, false)}
//           {aboutOpen && (
//             <div style={{ background: '#f9f9f9', paddingLeft: 12 }}>
//               {[
//                 { href: '/news', label: menu[locale].news },
//                 { href: '/contacts', label: menu[locale].contacts },
//                 { href: '/about/gallery/gallery-item/#gallery', label: menu[locale].certificates },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{ display: 'block', padding: '12px 20px', fontSize: 14, color: '#444', textDecoration: 'none' }}>
//                     {item.label}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}
//           {[
//             { href: '/branches', label: menu[locale].branches },
//             { href: '/vacancy', label: menu[locale].vacancies },
//             { href: '/table-service', label: menu[locale].tableService },
//           ].map(item => (
//             <Link key={item.href} href={item.href}>
//               <a onClick={close} style={{
//                 display: 'block', padding: '14px 20px', fontSize: 15,
//                 color: pathname === item.href ? '#007855' : '#111',
//                 fontWeight: pathname === item.href ? 700 : 500,
//                 textDecoration: 'none', borderBottom: '1px solid #f5f5f5',
//               }}>{item.label}</a>
//             </Link>
//           ))}
//           {row(() => setKidsOpen(v => !v),
//             <><span style={{ fontWeight: 900, color: '#0a8cdc', fontSize: 18 }}>kids</span>{chevron(kidsOpen)}</>,
//             false)}
//           {kidsOpen && (
//             <div style={{ background: '#f9f9f9', padding: '8px 20px 12px', borderBottom: '1px solid #f5f5f5' }}>
//               {[
//                 { href: '/kids/playgrounds/', label: menu[locale].playground, bg: '#fa6464' },
//                 { href: '/kids/aquagrim/', label: menu[locale].aquagrim, bg: '#00b987' },
//                 { href: '/kids/events/', label: menu[locale].events, bg: '#ffeb32', color: '#fa6464' },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{
//                     display: 'inline-block', margin: '4px 4px 4px 0',
//                     padding: '6px 14px', borderRadius: 20,
//                     background: item.bg, color: item.color || '#fff',
//                     fontSize: 13, fontWeight: 700, textDecoration: 'none',
//                   }}>{item.label}</a>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>

//         <div style={{ borderTop: '1px solid #f0f0f0', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//           <button onClick={() => setLangOpen(v => !v)} style={{
//             display: 'flex', alignItems: 'center', gap: 8,
//             background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0', width: '100%',
//           }}>
//             <LanguageIcon style={{ color: '#007855', fontSize: 22 }} />
//             <span style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{getLangLabel(locale)}</span>
//             <span style={{ marginLeft: 'auto', transform: langOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex' }}>
//               <ExpandIcon />
//             </span>
//           </button>
//           {langOpen && (
//             <div style={{ paddingLeft: 8 }}>
//               {['uz', 'ru', 'en'].map(lng => (
//                 <Link key={lng} href={router.asPath} locale={lng}>
//                   <a onClick={close} style={{
//                     display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px',
//                     textDecoration: 'none', fontSize: 14,
//                     color: locale === lng ? '#007855' : '#444',
//                     fontWeight: locale === lng ? 700 : 400,
//                   }}>
//                     <img src={`/images/svg/${lng}.svg`} alt={lng} width={22} height={22} />
//                     {getLangLabel(lng)}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}
//           <button
//             onClick={() => { close(); setTimeout(() => onLoginClick?.(), 320) }}
//             style={{
//               display: 'flex', alignItems: 'center', gap: 10,
//               padding: '12px 16px', borderRadius: 12,
//               border: '2px solid #007855',
//               background: token ? '#007855' : 'transparent',
//               cursor: 'pointer', width: '100%',
//             }}
//           >
//             <User color={token ? '#fff' : '#007855'} />
//             <span style={{ fontSize: 14, fontWeight: 600, color: token ? '#fff' : '#007855' }}>
//               {token ? (menu[locale].myOrders || 'Buyurtmalarim') : (menu[locale].login || 'Kirish')}
//             </span>
//           </button>
//         </div>
//       </div>
//     </>
//   )
// }
// // ─────────────────────────────────────────────────────────────────────────────

// // ─── BOTTOM NAV ──────────────────────────────────────────────────────────────
// function BottomNav({ onLoginClick, token, locale }) {
//   const router = useRouter()
//   const dispatch = useDispatch()
//   const { pathname } = router

//   const cartItems = useSelector((state) => state.cart.cartItems, shallowEqual)
//   const totalCount = cartItems
//     .filter(item => item.type !== 'modifier')
//     .reduce((total, item) => total + item.quantity, 0)

//   const isHome = pathname === '/'
//   const isProfile = pathname === '/profile' || pathname === '/orders'

//   const tabs = [
//     {
//       key: 'home',
//       label: 'Bosh sahifa',
//       icon: <HomeIcon active={isHome} />,
//       active: isHome,
//       action: () => router.push('/'),
//     },
//     {
//       key: 'menu',
//       label: 'Menyu',
//       icon: <BurgerMenuIcon active={false} />,
//       active: false,
//       action: () => {
//         if (pathname !== '/') {
//           router.push('/').then(() => {
//             setTimeout(() => {
//               document.getElementById('productRoot')?.scrollIntoView({ behavior: 'smooth' })
//             }, 400)
//           })
//         } else {
//           document.getElementById('productRoot')?.scrollIntoView({ behavior: 'smooth' })
//         }
//       },
//     },
//     {
//       key: 'cart',
//       label: 'Savat',
//       icon: <CartBagIcon active={false} count={totalCount} />,
//       active: false,
//       action: () => dispatch(openCartDrawer()),
//     },
//     {
//       key: 'profile',
//       label: 'Profil',
//       icon: <ProfileIcon active={isProfile} />,
//       active: isProfile,
//       action: () => onLoginClick?.(),
//     },
//   ]

//   return (
//     <>
//       {/* Badge pop animatsiya keyframe */}
//       <style>{`
//         @keyframes bnBadgePop {
//           0%   { transform: scale(0.3); opacity: 0; }
//           100% { transform: scale(1);   opacity: 1; }
//         }
//         @keyframes bnTabTap {
//           0%   { transform: scale(1); }
//           50%  { transform: scale(0.88); }
//           100% { transform: scale(1); }
//         }
//       `}</style>

//       <nav style={{
//         display: 'none',
//         position: 'fixed',
//         bottom: 0, left: 0, right: 0,
//         zIndex: 9998,
//         paddingBottom: 'env(safe-area-inset-bottom, 0px)',
//       }}
//         className="bottom-nav-mobile"
//       >
//         <style>{`
//           @media (max-width: 800px) {
//             .bottom-nav-mobile { display: block !important; }
//             body { padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px)); }
//           }
//         `}</style>

//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-around',
//           background: 'rgba(255,255,255,0.95)',
//           backdropFilter: 'blur(20px)',
//           WebkitBackdropFilter: 'blur(20px)',
//           borderTop: '1px solid rgba(0,0,0,0.07)',
//           boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
//           height: 64,
//           padding: '0 4px',
//         }}>
//           {tabs.map((tab) => (
//             <button
//               key={tab.key}
//               onClick={tab.action}
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 gap: 3,
//                 flex: 1,
//                 height: '100%',
//                 background: 'none',
//                 border: 'none',
//                 cursor: 'pointer',
//                 padding: '8px 4px 6px',
//                 position: 'relative',
//                 borderRadius: 16,
//                 WebkitTapHighlightColor: 'transparent',
//                 transition: 'background 0.15s',
//               }}
//               onTouchStart={e => e.currentTarget.style.background = 'rgba(0,120,85,0.07)'}
//               onTouchEnd={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.animation = 'bnTabTap 0.2s ease' }}
//             >
//               {/* Icon */}
//               <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, position: 'relative' }}>
//                 {tab.icon}
//               </span>

//               {/* Label */}
//               <span style={{
//                 fontSize: 10,
//                 fontWeight: tab.active || (tab.key === 'cart' && totalCount > 0) ? 700 : 500,
//                 color: tab.active || (tab.key === 'cart' && totalCount > 0) ? '#007855' : '#aaa',
//                 fontFamily: '"Open Sans", sans-serif',
//                 lineHeight: 1,
//                 whiteSpace: 'nowrap',
//                 transition: 'color 0.2s',
//               }}>
//                 {tab.label}
//               </span>

//               {/* Aktiv dot */}
//               {tab.active && (
//                 <span style={{
//                   position: 'absolute',
//                   bottom: 4,
//                   left: '50%',
//                   transform: 'translateX(-50%)',
//                   width: 4, height: 4,
//                   borderRadius: '50%',
//                   background: '#007855',
//                 }} />
//               )}
//             </button>
//           ))}
//         </div>
//       </nav>
//     </>
//   )
// }
// // ─────────────────────────────────────────────────────────────────────────────



// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2] = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const [mobileLoginOpen, setMobileLoginOpen] = useState(false)

//   const theme = useTheme()
//   const isMobileScreen = useMediaQuery(theme.breakpoints.down('sm'))

//   const handleOpenDrawer = () => dispatch(openCartDrawer())
//   const handleClick2 = (e) => setAnchorEl2(e?.currentTarget || null)
//   const handleClose = () => setAnchorEl2(null)

//   const handleLoginClick = (e) => {
//     if (isMobileScreen) {
//       setMobileLoginOpen(true)
//     } else {
//       setAnchorLoginEl(e?.currentTarget || null)
//     }
//   }

//   const handleLoginClose = () => {
//     setAnchorLoginEl(null)
//     setMobileLoginOpen(false)
//   }

//   const openLogin = Boolean(anchorLoginEl)
//   const { token } = nookies.get()
//   const getLocaleLabel = (loc) => ({ uz: 'UZ', ru: 'RU', en: 'EN' }[loc] || 'UZ')

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>
//             {/* LEFT */}
//             <div className={cls.headerLeftBox}>
//               <Link href="/"><a className={cls.brandLogo}><EvosLogo /></a></Link>
//               <Box className={cls.navbar}><Navbar /></Box>
//             </div>

//             {/* RIGHT — Desktop */}
//             <div className={cls.headerRightBox}>
//               <button className={cls.address} onClick={handleClick2}>
//                 <div style={{ display: 'flex', alignItems: 'center', marginRight: '8px' }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>{currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}</p>
//                 <ExpandIcon />
//               </button>

//               <div className={cls.lang}>
//                 <div style={{ display: 'flex', alignItems: 'center' }}>
//                   <LanguageIcon sx={{ color: '#007855', fontSize: '32px' }} />
//                   <Typography variant="body1" sx={{ ml: 1, fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', color: '#000' }}>
//                     {getLocaleLabel(locale)}
//                   </Typography>
//                   <div className={cls.expandIcon} style={{ marginLeft: '4px' }}><ExpandIcon /></div>
//                 </div>
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     {['uz', 'ru', 'en'].map((lng) => (
//                       <Link key={lng} href={router.asPath} locale={lng}>
//                         <a className={cls.listItem}>
//                           <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
//                           <Typography sx={{ ml: 2 }}>{lng === 'uz' ? "O'zbekcha" : lng === 'ru' ? 'Русский' : 'English'}</Typography>
//                         </a>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>

//             {/* Mobile hamburger */}
//             <button className={cls.mobileMenuBtn} onClick={() => setMobileOpen(true)}>
//               <MenuIcon style={{ fontSize: 28, color: '#007855' }} />
//             </button>
//           </div>
//         </Container>
//         <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
//       </div>

//       {/* Mobile Drawer */}
//       <MobileDrawer
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         onOpenAddress={onOpenAddress}
//         onLoginClick={handleLoginClick}
//         currentAddress={currentAddress}
//         locale={locale}
//         router={router}
//         token={token}
//       />

//       {/* ✅ BOTTOM NAV — mobilda pastda */}
//       <BottomNav
//         onLoginClick={handleLoginClick}
//         token={token}
//         locale={locale}
//       />

//       <AddressPopup onOpenAddress={onOpenAddress} anchorEl={anchorEl2} handleClose={handleClose} />

//       {/* DESKTOP — Popover */}
//       <Popover
//         id={openLogin ? 'login-popover' : undefined}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//         transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <LoginPopover onClose={handleLoginClose} />
//       </Popover>

//       {/* MOBIL — Dialog */}
//       <Dialog
//         open={mobileLoginOpen}
//         onClose={handleLoginClose}
//         fullWidth
//         maxWidth="xs"
//         PaperProps={{
//           sx: {
//             borderRadius: '20px',
//             margin: '16px',
//             width: 'calc(100% - 32px)',
//             maxWidth: '400px',
//             overflow: 'visible',
//             boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
//           }
//         }}
//         sx={{ zIndex: 10002 }}
//       >
//         <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
//           <Typography sx={{ fontSize: 17, fontWeight: 700, color: '#111', fontFamily: '"Open Sans", sans-serif' }}>
//             {token ? (menu[locale].myOrders || 'Buyurtmalarim') : (menu[locale].login || 'Kirish')}
//           </Typography>
//           <button onClick={handleLoginClose} style={{ background: '#f5f5f5', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
//             <CloseIcon style={{ fontSize: 20, color: '#555' }} />
//           </button>
//         </Box>
//         <DialogContent sx={{ padding: '20px 20px 24px' }}>
//           <LoginPopover onClose={handleLoginClose} />
//         </DialogContent>
//       </Dialog>
//     </>
//   )
// }

// export default Header

















// import React, { useState, useEffect } from 'react'
// import cls from './Header.module.scss'
// import {
//   Container, Typography, Box, Popover,
//   Dialog, DialogContent, useMediaQuery, useTheme
// } from '@mui/material'
// import nookies, { destroyCookie } from 'nookies'
// import Link from 'next/link'
// import { useRouter } from 'next/router'
// import { useDispatch, useSelector, shallowEqual } from 'react-redux'

// import LoginPopover from '../LoginPopover/LoginPopover'
// import Login from '../Login/Login'
// import RightMenu from '../RightMenu/RightMenu'
// import Navbar from '../Navbar/Navbar'
// import { LocationIcon } from '../Icons/LocationIcon'
// import { ExpandIcon, EvosLogo, User } from '../Icons'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { clearCartAction } from '../../store/actions/cartActions/cartActions'
// import { menu } from '../../mock/menu'
// import { useIsMobile } from '../../utils/useIsMobile'
// import { requestV2 } from '../../utils/axios'

// import LanguageIcon from '@mui/icons-material/Language'
// import MenuIcon from '@mui/icons-material/Menu'
// import CloseIcon from '@mui/icons-material/Close'
// import PhoneIcon from '@mui/icons-material/Phone'
// import PersonIcon from '@mui/icons-material/Person'
// import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
// import LoginIcon from '@mui/icons-material/Login'
// import LogoutIcon from '@mui/icons-material/Logout'
// import AddressPopup from './AddressPopup'

// // ─── BOTTOM NAV ICONS ────────────────────────────────────────────────────────
// const OrdersIcon = ({ active }) => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <rect x="4" y="2" width="16" height="20" rx="2"
//       fill={active ? '#007855' : 'none'}
//       stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" />
//     <line x1="8" y1="7" x2="16" y2="7" stroke={active ? '#fff' : '#aaa'} strokeWidth="1.6" strokeLinecap="round" />
//     <line x1="8" y1="11" x2="16" y2="11" stroke={active ? '#fff' : '#aaa'} strokeWidth="1.6" strokeLinecap="round" />
//     <line x1="8" y1="15" x2="12" y2="15" stroke={active ? '#fff' : '#aaa'} strokeWidth="1.6" strokeLinecap="round" />
//   </svg>
// )
// const BurgerMenuIcon = ({ active }) => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <rect x="3" y="5" width="18" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
//     <rect x="3" y="10.8" width="18" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
//     <rect x="3" y="16.6" width="12" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
//   </svg>
// )
// const CartBagIcon = ({ count }) => (
//   <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
//     <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//       <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z"
//         fill={count > 0 ? '#007855' : 'none'} stroke={count > 0 ? '#007855' : '#aaa'}
//         strokeWidth="1.8" strokeLinejoin="round" />
//       <line x1="3" y1="6" x2="21" y2="6" stroke={count > 0 ? '#fff' : '#aaa'} strokeWidth="1.8" />
//       <path d="M16 10C16 12.21 14.21 14 12 14C9.79 14 8 12.21 8 10"
//         stroke={count > 0 ? '#fff' : '#aaa'} strokeWidth="1.8" strokeLinecap="round" />
//     </svg>
//     {count > 0 && (
//       <span style={{
//         position: 'absolute', top: -6, right: -8,
//         background: '#e53935', color: '#fff', fontSize: 9, fontWeight: 800,
//         minWidth: 16, height: 16, borderRadius: 10,
//         display: 'flex', alignItems: 'center', justifyContent: 'center',
//         padding: '0 3px', border: '2px solid #fff',
//         fontFamily: '"Open Sans", sans-serif',
//       }}>
//         {count > 99 ? '99+' : count}
//       </span>
//     )}
//   </div>
// )
// const ProfileIcon = ({ active }) => (
//   <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
//     <circle cx="12" cy="8" r="4"
//       fill={active ? '#007855' : 'none'}
//       stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" />
//     <path d="M4 20C4 17 7.58 14.5 12 14.5C16.42 14.5 20 17 20 20"
//       stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" strokeLinecap="round" />
//   </svg>
// )
// // ─────────────────────────────────────────────────────────────────────────────

// // ─── MOBILE LOGIN SHEET ───────────────────────────────────────────────────────
// function MobileLoginSheet({ open, onClose }) {
//   const router = useRouter()
//   const { locale } = router
//   const dispatch = useDispatch()
//   const { token } = nookies.get()
//   const [client, setClient] = useState(null)
//   const [openLogin, setOpenLogin] = useState(false)
//   const [isCheckCode, setIsCheckCode] = useState(false)
//   const [data, setData] = useState({ phone: '', fullName: '', sms: '' })

//   useEffect(() => {
//     if (open && token) {
//       requestV2.get('/service/client-info')
//         .then(res => setClient(res.data))
//         .catch(() => { })
//     }
//   }, [open, token])

//   const handleLogout = () => {
//     destroyCookie(null, 'token', { path: '/' })
//     localStorage.removeItem('persist:address')
//     dispatch(clearCartAction())
//     onClose()
//     window.location.replace('/')
//   }

//   // ✅ FIX: token bo'lsa orders ga o'tadi, bo'lmasa login modali ochiladi
//   const handleOrders = () => {
//     if (token) {
//       onClose()
//       router.push('/orders')
//     } else {
//       onClose()
//       setTimeout(() => {
//         setOpenLogin(true)
//       }, 300)
//     }
//   }

//   const handleLoginOpen = () => {
//     onClose()
//     setTimeout(() => {
//       setOpenLogin(true)
//     }, 300)
//   }

//   const handleLoginClose = () => {
//     setData({ phone: '', fullName: '', sms: '' })
//     setIsCheckCode(false)
//     setOpenLogin(false)
//   }

//   const MenuItem = ({ icon, label, onClick, color = '#111', bg = '#fff', borderColor = '#f0f0f0' }) => (
//     <button
//       onClick={onClick}
//       style={{
//         display: 'flex', alignItems: 'center', gap: 14,
//         width: '100%', padding: '15px 20px',
//         background: bg, border: 'none', borderBottom: `1px solid ${borderColor}`,
//         cursor: 'pointer', textAlign: 'left',
//         transition: 'background 0.15s',
//       }}
//       onTouchStart={e => e.currentTarget.style.background = '#f5f5f5'}
//       onTouchEnd={e => e.currentTarget.style.background = bg}
//     >
//       <span style={{
//         width: 40, height: 40, borderRadius: 12,
//         background: color === '#007855' ? '#e8f5ef' : color === '#e53935' ? '#ffeaea' : '#f5f5f5',
//         display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
//       }}>
//         {React.cloneElement(icon, { style: { fontSize: 20, color } })}
//       </span>
//       <span style={{ fontSize: 15, fontWeight: 600, color, fontFamily: '"Open Sans", sans-serif' }}>
//         {label}
//       </span>
//     </button>
//   )

//   return (
//     <>
//       <Dialog
//         open={open}
//         onClose={onClose}
//         fullWidth
//         maxWidth="xs"
//         PaperProps={{
//           sx: {
//             borderRadius: '24px 24px 0 0',
//             margin: 0,
//             width: '100%',
//             maxWidth: '100% !important',
//             position: 'fixed',
//             bottom: 0,
//             overflow: 'hidden',
//             boxShadow: '0 -8px 40px rgba(0,0,0,0.15)',
//           }
//         }}
//         sx={{
//           zIndex: 10002,
//           '& .MuiDialog-container': {
//             alignItems: 'flex-end',
//           }
//         }}
//       >
//         {/* Handle bar */}
//         <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
//           <div style={{ width: 40, height: 4, borderRadius: 2, background: '#e0e0e0' }} />
//         </div>

//         {/* Header */}
//         <div style={{
//           display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//           padding: '8px 20px 16px',
//         }}>
//           <Typography style={{ fontSize: 18, fontWeight: 800, color: '#111', fontFamily: '"Open Sans", sans-serif' }}>
//             {token ? 'Profilim' : 'Kirish'}
//           </Typography>
//           <button onClick={onClose} style={{
//             background: '#f5f5f5', border: 'none', borderRadius: '50%',
//             width: 34, height: 34, display: 'flex', alignItems: 'center',
//             justifyContent: 'center', cursor: 'pointer',
//           }}>
//             <CloseIcon style={{ fontSize: 18, color: '#555' }} />
//           </button>
//         </div>

//         {/* Token bor — foydalanuvchi ma'lumotlari */}
//         {token && client && (
//           <div style={{
//             margin: '0 16px 12px',
//             padding: '14px 16px',
//             background: 'linear-gradient(135deg, #007855 0%, #00a86b 100%)',
//             borderRadius: 16,
//             display: 'flex', alignItems: 'center', gap: 12,
//           }}>
//             <div style={{
//               width: 44, height: 44, borderRadius: '50%',
//               background: 'rgba(255,255,255,0.2)',
//               display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
//             }}>
//               <PersonIcon style={{ color: '#fff', fontSize: 24 }} />
//             </div>
//             <div>
//               {client.name && (
//                 <Typography style={{ fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: '"Open Sans", sans-serif' }}>
//                   {client.name}
//                 </Typography>
//               )}
//               <Typography style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: '"Open Sans", sans-serif' }}>
//                 +{client.phone_number}
//               </Typography>
//             </div>
//           </div>
//         )}

//         {/* Menyu items */}
//         <div style={{ borderTop: '1px solid #f0f0f0', marginBottom: 8 }}>

//           {/* Buyurtmalarim */}
//           <MenuItem
//             icon={<ReceiptLongIcon />}
//             label={menu[locale]?.myOrders || 'Buyurtmalarim'}
//             onClick={handleOrders}
//             color="#007855"
//           />

//           {/* Kirish yoki Chiqish */}
//           {!token ? (
//             <MenuItem
//               icon={<LoginIcon />}
//               label={menu[locale]?.login || 'Kirish'}
//               onClick={handleLoginOpen}
//               color="#007855"
//             />
//           ) : (
//             <MenuItem
//               icon={<LogoutIcon />}
//               label={menu[locale]?.logout || 'Chiqish'}
//               onClick={handleLogout}
//               color="#e53935"
//             />
//           )}
//         </div>

//         {/* Bottom safe area */}
//         <div style={{ height: 'env(safe-area-inset-bottom, 8px)', minHeight: 8 }} />
//       </Dialog>

//       {/* Login dialog — sheet yopilgandan keyin ochiladi */}
//       <Login
//         open={openLogin}
//         onClose={handleLoginClose}
//         setOpenLoginDialog={setOpenLogin}
//         isCheckCode={isCheckCode}
//         setIsCheckCode={setIsCheckCode}
//         data={data}
//         setData={setData}
//       />
//     </>
//   )
// }
// // ─────────────────────────────────────────────────────────────────────────────

// // ─── MOBILE DRAWER ───────────────────────────────────────────────────────────
// function MobileDrawer({ open, onClose, onOpenAddress, onLoginClick, currentAddress, locale, router, token }) {
//   const [aboutOpen, setAboutOpen] = useState(false)
//   const [kidsOpen, setKidsOpen] = useState(false)
//   const [langOpen, setLangOpen] = useState(false)
//   const { pathname } = router

//   const close = () => { onClose(); setAboutOpen(false); setKidsOpen(false); setLangOpen(false) }
//   const getLangLabel = (l) => ({ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l] || l)

//   const row = (onClick, children, active) => (
//     <button onClick={onClick} style={{
//       display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//       width: '100%', padding: '14px 20px', background: 'none', border: 'none',
//       borderBottom: '1px solid #f5f5f5', cursor: 'pointer',
//       fontSize: 15, fontWeight: active ? 700 : 500, color: active ? '#007855' : '#111',
//     }}>{children}</button>
//   )

//   const chevron = (isOpen) => (
//     <span style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex', flexShrink: 0 }}>
//       <ExpandIcon />
//     </span>
//   )

//   return (
//     <>
//       {open && (
//         <div onClick={close} style={{
//           position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
//           backdropFilter: 'blur(4px)', zIndex: 10000,
//         }} />
//       )}
//       <div style={{
//         position: 'fixed', top: 0, right: 0,
//         width: '85vw', maxWidth: 340, height: '100vh',
//         backgroundColor: '#fff', zIndex: 10001,
//         transform: open ? 'translateX(0)' : 'translateX(110%)',
//         transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
//         display: 'flex', flexDirection: 'column', overflowY: 'auto',
//         boxShadow: '-4px 0 24px rgba(0,0,0,0.13)',
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
//           <span style={{ fontSize: 16, fontWeight: 700, color: '#111' }}>Menyu</span>
//           <button onClick={close} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
//             <CloseIcon style={{ fontSize: 24, color: '#555' }} />
//           </button>
//         </div>
//         <button onClick={(e) => { close(); onOpenAddress?.(e) }} style={{
//           display: 'flex', alignItems: 'center', gap: 10,
//           padding: '14px 20px', background: '#f8fffe',
//           border: 'none', borderBottom: '1px solid #f0f0f0',
//           cursor: 'pointer', width: '100%', textAlign: 'left',
//         }}>
//           <LocationIcon stroke="#007855" fill="none" />
//           <span style={{ fontSize: 14, color: '#007855', fontWeight: 500, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//             {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}
//           </span>
//           <ExpandIcon />
//         </button>
//         <div style={{ flex: 1 }}>
//           {row(() => setAboutOpen(v => !v), <><span>{menu[locale].abouts}</span>{chevron(aboutOpen)}</>, false)}
//           {aboutOpen && (
//             <div style={{ background: '#f9f9f9', paddingLeft: 12 }}>
//               {[
//                 { href: '/news', label: menu[locale].news },
//                 { href: '/contacts', label: menu[locale].contacts },
//                 { href: '/about/gallery/gallery-item/#gallery', label: menu[locale].certificates },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{ display: 'block', padding: '12px 20px', fontSize: 14, color: '#444', textDecoration: 'none' }}>
//                     {item.label}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}
//           {[
//             { href: '/branches', label: menu[locale].branches },
//             { href: '/vacancy', label: menu[locale].vacancies },
//             { href: '/table-service', label: menu[locale].tableService },
//           ].map(item => (
//             <Link key={item.href} href={item.href}>
//               <a onClick={close} style={{
//                 display: 'block', padding: '14px 20px', fontSize: 15,
//                 color: pathname === item.href ? '#007855' : '#111',
//                 fontWeight: pathname === item.href ? 700 : 500,
//                 textDecoration: 'none', borderBottom: '1px solid #f5f5f5',
//               }}>{item.label}</a>
//             </Link>
//           ))}
//           {row(() => setKidsOpen(v => !v),
//             <><span style={{ fontWeight: 900, color: '#0a8cdc', fontSize: 18 }}>kids</span>{chevron(kidsOpen)}</>,
//             false)}
//           {kidsOpen && (
//             <div style={{ background: '#f9f9f9', padding: '8px 20px 12px', borderBottom: '1px solid #f5f5f5' }}>
//               {[
//                 { href: '/kids/playgrounds/', label: menu[locale].playground, bg: '#fa6464' },
//                 { href: '/kids/aquagrim/', label: menu[locale].aquagrim, bg: '#00b987' },
//                 { href: '/kids/events/', label: menu[locale].events, bg: '#ffeb32', color: '#fa6464' },
//               ].map(item => (
//                 <Link key={item.href} href={item.href}>
//                   <a onClick={close} style={{
//                     display: 'inline-block', margin: '4px 4px 4px 0',
//                     padding: '6px 14px', borderRadius: 20,
//                     background: item.bg, color: item.color || '#fff',
//                     fontSize: 13, fontWeight: 700, textDecoration: 'none',
//                   }}>{item.label}</a>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>
//         <div style={{ borderTop: '1px solid #f0f0f0', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
//           <button onClick={() => setLangOpen(v => !v)} style={{
//             display: 'flex', alignItems: 'center', gap: 8,
//             background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0', width: '100%',
//           }}>
//             <LanguageIcon style={{ color: '#007855', fontSize: 22 }} />
//             <span style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{getLangLabel(locale)}</span>
//             <span style={{ marginLeft: 'auto', transform: langOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex' }}>
//               <ExpandIcon />
//             </span>
//           </button>
//           {langOpen && (
//             <div style={{ paddingLeft: 8 }}>
//               {['uz', 'ru', 'en'].map(lng => (
//                 <Link key={lng} href={router.asPath} locale={lng}>
//                   <a onClick={close} style={{
//                     display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px',
//                     textDecoration: 'none', fontSize: 14,
//                     color: locale === lng ? '#007855' : '#444',
//                     fontWeight: locale === lng ? 700 : 400,
//                   }}>
//                     <img src={`/images/svg/${lng}.svg`} alt={lng} width={22} height={22} />
//                     {getLangLabel(lng)}
//                   </a>
//                 </Link>
//               ))}
//             </div>
//           )}
//           <button
//             onClick={() => { close(); setTimeout(() => onLoginClick?.(), 320) }}
//             style={{
//               display: 'flex', alignItems: 'center', gap: 10,
//               padding: '12px 16px', borderRadius: 12,
//               border: '2px solid #007855',
//               background: token ? '#007855' : 'transparent',
//               cursor: 'pointer', width: '100%',
//             }}
//           >
//             <User color={token ? '#fff' : '#007855'} />
//             <span style={{ fontSize: 14, fontWeight: 600, color: token ? '#fff' : '#007855' }}>
//               {token ? (menu[locale].myOrders || 'Buyurtmalarim') : (menu[locale].login || 'Kirish')}
//             </span>
//           </button>
//         </div>
//       </div>
//     </>
//   )
// }
// // ─────────────────────────────────────────────────────────────────────────────

// // ─── BOTTOM NAV ──────────────────────────────────────────────────────────────
// function BottomNav({ onProfileClick, token, locale }) {
//   const router = useRouter()
//   const dispatch = useDispatch()
//   const { pathname } = router

//   const cartItems = useSelector((state) => state.cart.cartItems, shallowEqual)
//   const totalCount = cartItems
//     .filter(item => item.type !== 'modifier')
//     .reduce((total, item) => total + item.quantity, 0)

//   const isOrders = pathname === '/orders' || pathname.startsWith('/orders/')
//   const isProfile = pathname === '/profile'

//   const handleOrdersClick = () => {
//     if (token) {
//       router.push('/orders')
//     } else {
//       onProfileClick?.()
//     }
//   }

//   const tabs = [
//     {
//       key: 'orders',
//       label: 'Buyurtmalar',
//       icon: <OrdersIcon active={isOrders} />,
//       active: isOrders,
//       action: handleOrdersClick,
//     },
//     {
//       key: 'menu',
//       label: 'Menyu',
//       icon: <BurgerMenuIcon active={false} />,
//       active: false,
//       action: () => {
//         if (pathname !== '/') {
//           router.push('/').then(() => setTimeout(() => {
//             document.getElementById('productRoot')?.scrollIntoView({ behavior: 'smooth' })
//           }, 400))
//         } else {
//           document.getElementById('productRoot')?.scrollIntoView({ behavior: 'smooth' })
//         }
//       },
//     },
//     {
//       key: 'cart',
//       label: 'Savat',
//       icon: <CartBagIcon count={totalCount} />,
//       active: false,
//       action: () => dispatch(openCartDrawer()),
//     },
//     {
//       key: 'profile',
//       label: 'Profil',
//       icon: <ProfileIcon active={isProfile} />,
//       active: isProfile,
//       action: () => onProfileClick?.(),
//     },
//   ]

//   return (
//     <nav className="bottom-nav-mobile" style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9998, paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
//       <style>{`
//         @media (max-width: 800px) {
//           .bottom-nav-mobile { display: block !important; }
//           body { padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px)); }
//         }
//       `}</style>
//       <div style={{
//         display: 'flex', alignItems: 'center', justifyContent: 'space-around',
//         background: 'rgba(255,255,255,0.96)',
//         backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
//         borderTop: '1px solid rgba(0,0,0,0.07)',
//         boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
//         height: 64, padding: '0 4px',
//       }}>
//         {tabs.map((tab) => (
//           <button key={tab.key} onClick={tab.action} style={{
//             display: 'flex', flexDirection: 'column', alignItems: 'center',
//             justifyContent: 'center', gap: 3, flex: 1, height: '100%',
//             background: 'none', border: 'none', cursor: 'pointer',
//             padding: '8px 4px 6px', position: 'relative', borderRadius: 16,
//             WebkitTapHighlightColor: 'transparent',
//           }}
//             onTouchStart={e => e.currentTarget.style.background = 'rgba(0,120,85,0.07)'}
//             onTouchEnd={e => e.currentTarget.style.background = 'none'}
//           >
//             <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, position: 'relative' }}>
//               {tab.icon}
//             </span>
//             <span style={{
//               fontSize: 10,
//               fontWeight: tab.active || (tab.key === 'cart' && totalCount > 0) ? 700 : 500,
//               color: tab.active || (tab.key === 'cart' && totalCount > 0) ? '#007855' : '#aaa',
//               fontFamily: '"Open Sans", sans-serif',
//               lineHeight: 1, whiteSpace: 'nowrap',
//             }}>
//               {tab.label}
//             </span>
//             {tab.active && (
//               <span style={{
//                 position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)',
//                 width: 4, height: 4, borderRadius: '50%', background: '#007855',
//               }} />
//             )}
//           </button>
//         ))}
//       </div>
//     </nav>
//   )
// }
// // ─────────────────────────────────────────────────────────────────────────────

// function Header({ onOpenAddress }) {
//   const dispatch = useDispatch()
//   const { currentAddress } = useSelector((state) => state.address)
//   const router = useRouter()
//   const { locale } = router
//   const [isMobile] = useIsMobile(800)

//   const [anchorLoginEl, setAnchorLoginEl] = useState(null)
//   const [anchorEl2, setAnchorEl2] = useState(null)
//   const [openRightMenu, setOpenRightMenu] = useState(false)
//   const [mobileOpen, setMobileOpen] = useState(false)
//   const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

//   const theme = useTheme()
//   const isMobileScreen = useMediaQuery(theme.breakpoints.down('sm'))

//   const handleClick2 = (e) => setAnchorEl2(e?.currentTarget || null)
//   const handleClose = () => setAnchorEl2(null)

//   const handleLoginClick = (e) => {
//     if (isMobileScreen) {
//       setMobileSheetOpen(true)
//     } else {
//       setAnchorLoginEl(e?.currentTarget || null)
//     }
//   }

//   const handleLoginClose = () => setAnchorLoginEl(null)

//   const openLogin = Boolean(anchorLoginEl)
//   const { token } = nookies.get()
//   const getLocaleLabel = (loc) => ({ uz: 'UZ', ru: 'RU', en: 'EN' }[loc] || 'UZ')

//   return (
//     <>
//       <div className={cls.root}>
//         <Container maxWidth="xl">
//           <div className={cls.header}>
//             <div className={cls.headerLeftBox}>
//               <Link href="/"><a className={cls.brandLogo}><EvosLogo /></a></Link>
//               <Box className={cls.navbar}><Navbar /></Box>
//             </div>
//             <div className={cls.headerRightBox}>
//               <button className={cls.address} onClick={handleClick2}>
//                 <div style={{ display: 'flex', alignItems: 'center', marginRight: '8px' }}>
//                   <LocationIcon stroke="#007855" fill="none" />
//                 </div>
//                 <p>{currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale].selectYourAddress}</p>
//                 <ExpandIcon />
//               </button>
//               <div className={cls.lang}>
//                 <div style={{ display: 'flex', alignItems: 'center' }}>
//                   <LanguageIcon sx={{ color: '#007855', fontSize: '32px' }} />
//                   <Typography variant="body1" sx={{ ml: 1, fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', color: '#000' }}>
//                     {getLocaleLabel(locale)}
//                   </Typography>
//                   <div className={cls.expandIcon} style={{ marginLeft: '4px' }}><ExpandIcon /></div>
//                 </div>
//                 <div className={cls.wrapper}>
//                   <div className={cls.langList}>
//                     {['uz', 'ru', 'en'].map((lng) => (
//                       <Link key={lng} href={router.asPath} locale={lng}>
//                         <a className={cls.listItem}>
//                           <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
//                           <Typography sx={{ ml: 2 }}>{lng === 'uz' ? "O'zbekcha" : lng === 'ru' ? 'Русский' : 'English'}</Typography>
//                         </a>
//                       </Link>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//               <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
//                 <User color={token ? "#fff" : "#007855"} />
//               </div>
//             </div>
//             <button className={cls.mobileMenuBtn} onClick={() => setMobileOpen(true)}>
//               <MenuIcon style={{ fontSize: 28, color: '#007855' }} />
//             </button>
//           </div>
//         </Container>
//         <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
//       </div>

//       <MobileDrawer
//         open={mobileOpen}
//         onClose={() => setMobileOpen(false)}
//         onOpenAddress={onOpenAddress}
//         onLoginClick={handleLoginClick}
//         currentAddress={currentAddress}
//         locale={locale}
//         router={router}
//         token={token}
//       />

//       {/* BOTTOM NAV */}
//       <BottomNav
//         onProfileClick={() => setMobileSheetOpen(true)}
//         token={token}
//         locale={locale}
//       />

//       {/* MOBIL PROFILE SHEET */}
//       <MobileLoginSheet
//         open={mobileSheetOpen}
//         onClose={() => setMobileSheetOpen(false)}
//       />

//       <AddressPopup onOpenAddress={onOpenAddress} anchorEl={anchorEl2} handleClose={handleClose} />

//       {/* DESKTOP Popover */}
//       <Popover
//         id={openLogin ? 'login-popover' : undefined}
//         open={openLogin}
//         anchorEl={anchorLoginEl}
//         onClose={handleLoginClose}
//         anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//         transformOrigin={{ vertical: 'top', horizontal: 'right' }}
//       >
//         <LoginPopover onClose={handleLoginClose} />
//       </Popover>
//     </>
//   )
// }

// export default Header





import React, { useState, useEffect } from 'react'
import cls from './Header.module.scss'
import {
  Container, Typography, Box, Popover,
  Dialog, useMediaQuery, useTheme
} from '@mui/material'
import nookies, { destroyCookie } from 'nookies'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useDispatch, useSelector, shallowEqual } from 'react-redux'

import LoginPopover from '../LoginPopover/LoginPopover'
import Login from '../Login/Login'
import RightMenu from '../RightMenu/RightMenu'
import Navbar from '../Navbar/Navbar'
import { LocationIcon } from '../Icons/LocationIcon'
import { ExpandIcon, EvosLogo, User } from '../Icons'
import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
import { clearCartAction } from '../../store/actions/cartActions/cartActions'
import { menu } from '../../mock/menu'
import { useIsMobile } from '../../utils/useIsMobile'
import { requestV2 } from '../../utils/axios'
import AddressPopup from './AddressPopup'

import LanguageIcon from '@mui/icons-material/Language'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import PersonIcon from '@mui/icons-material/Person'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import LoginIcon from '@mui/icons-material/Login'
import LogoutIcon from '@mui/icons-material/Logout'

// ─── BOTTOM NAV ICONS ─────────────────────────────────────────────────────────
const OrdersIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="2" width="16" height="20" rx="2"
      fill={active ? '#007855' : 'none'}
      stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" />
    <line x1="8" y1="7" x2="16" y2="7" stroke={active ? '#fff' : '#aaa'} strokeWidth="1.6" strokeLinecap="round" />
    <line x1="8" y1="11" x2="16" y2="11" stroke={active ? '#fff' : '#aaa'} strokeWidth="1.6" strokeLinecap="round" />
    <line x1="8" y1="15" x2="12" y2="15" stroke={active ? '#fff' : '#aaa'} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

const BurgerMenuIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="5" width="18" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
    <rect x="3" y="10.8" width="18" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
    <rect x="3" y="16.6" width="12" height="2.4" rx="1.2" fill={active ? '#007855' : '#aaa'} />
  </svg>
)

const CartBagIcon = ({ count }) => (
  <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z"
        fill={count > 0 ? '#007855' : 'none'} stroke={count > 0 ? '#007855' : '#aaa'}
        strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="3" y1="6" x2="21" y2="6" stroke={count > 0 ? '#fff' : '#aaa'} strokeWidth="1.8" />
      <path d="M16 10C16 12.21 14.21 14 12 14C9.79 14 8 12.21 8 10"
        stroke={count > 0 ? '#fff' : '#aaa'} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
    {count > 0 && (
      <span style={{
        position: 'absolute', top: -6, right: -8,
        background: '#e53935', color: '#fff', fontSize: 9, fontWeight: 800,
        minWidth: 16, height: 16, borderRadius: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 3px', border: '2px solid #fff',
        fontFamily: '"Open Sans", sans-serif',
      }}>
        {count > 99 ? '99+' : count}
      </span>
    )}
  </div>
)

const ProfileIcon = ({ active }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4"
      fill={active ? '#007855' : 'none'}
      stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" />
    <path d="M4 20C4 17 7.58 14.5 12 14.5C16.42 14.5 20 17 20 20"
      stroke={active ? '#007855' : '#aaa'} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

// ─── MOBILE LOGIN SHEET ───────────────────────────────────────────────────────
function MobileLoginSheet({ open, onClose }) {
  const router = useRouter()
  const { locale } = router
  const dispatch = useDispatch()
  const { token } = nookies.get()
  const [client, setClient] = useState(null)
  const [openLogin, setOpenLogin] = useState(false)
  const [isCheckCode, setIsCheckCode] = useState(false)
  const [data, setData] = useState({ phone: '', fullName: '', sms: '' })

  useEffect(() => {
    if (open && token) {
      requestV2.get('/service/client-info')
        .then(res => setClient(res.data))
        .catch(() => { })
    }
  }, [open, token])

  const handleLogout = () => {
    destroyCookie(null, 'token', { path: '/' })
    localStorage.removeItem('persist:address')
    dispatch(clearCartAction())
    onClose()
    window.location.replace('/')
  }

  const handleOrders = () => {
    if (token) {
      onClose()
      router.push('/orders')
    } else {
      onClose()
      setTimeout(() => setOpenLogin(true), 300)
    }
  }

  const handleLoginOpen = () => {
    onClose()
    setTimeout(() => setOpenLogin(true), 300)
  }

  const handleLoginClose = () => {
    setData({ phone: '', fullName: '', sms: '' })
    setIsCheckCode(false)
    setOpenLogin(false)
  }

  const SheetMenuItem = ({ icon, label, onClick, color = '#111' }) => (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 14,
        width: '100%', padding: '15px 20px',
        background: '#fff', border: 'none', borderBottom: '1px solid #f0f0f0',
        cursor: 'pointer', textAlign: 'left',
        transition: 'background 0.15s',
      }}
      onTouchStart={e => e.currentTarget.style.background = '#f5f5f5'}
      onTouchEnd={e => e.currentTarget.style.background = '#fff'}
    >
      <span style={{
        width: 40, height: 40, borderRadius: 12,
        background: color === '#007855' ? '#e8f5ef' : color === '#e53935' ? '#ffeaea' : '#f5f5f5',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {React.cloneElement(icon, { style: { fontSize: 20, color } })}
      </span>
      <span style={{ fontSize: 15, fontWeight: 600, color, fontFamily: '"Open Sans", sans-serif' }}>
        {label}
      </span>
    </button>
  )

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: '24px 24px 0 0',
            margin: 0,
            width: '100%',
            maxWidth: '100% !important',
            position: 'fixed',
            bottom: 0,
            overflow: 'hidden',
            boxShadow: '0 -8px 40px rgba(0,0,0,0.15)',
          }
        }}
        sx={{
          zIndex: 10002,
          '& .MuiDialog-container': { alignItems: 'flex-end' }
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
          <div style={{ width: 40, height: 4, borderRadius: 2, background: '#e0e0e0' }} />
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 20px 16px',
        }}>
          <Typography style={{ fontSize: 18, fontWeight: 800, color: '#111', fontFamily: '"Open Sans", sans-serif' }}>
            {token ? 'Profilim' : 'Kirish'}
          </Typography>
          <button onClick={onClose} style={{
            background: '#f5f5f5', border: 'none', borderRadius: '50%',
            width: 34, height: 34, display: 'flex', alignItems: 'center',
            justifyContent: 'center', cursor: 'pointer',
          }}>
            <CloseIcon style={{ fontSize: 18, color: '#555' }} />
          </button>
        </div>

        {token && client && (
          <div style={{
            margin: '0 16px 12px',
            padding: '14px 16px',
            background: 'linear-gradient(135deg, #007855 0%, #00a86b 100%)',
            borderRadius: 16,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <PersonIcon style={{ color: '#fff', fontSize: 24 }} />
            </div>
            <div>
              {client.name && (
                <Typography style={{ fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: '"Open Sans", sans-serif' }}>
                  {client.name}
                </Typography>
              )}
              <Typography style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: '"Open Sans", sans-serif' }}>
                +{client.phone_number}
              </Typography>
            </div>
          </div>
        )}

        <div style={{ borderTop: '1px solid #f0f0f0', marginBottom: 8 }}>
          <SheetMenuItem
            icon={<ReceiptLongIcon />}
            label={menu[locale]?.myOrders || 'Buyurtmalarim'}
            onClick={handleOrders}
            color="#007855"
          />
          {!token ? (
            <SheetMenuItem
              icon={<LoginIcon />}
              label={menu[locale]?.login || 'Kirish'}
              onClick={handleLoginOpen}
              color="#007855"
            />
          ) : (
            <SheetMenuItem
              icon={<LogoutIcon />}
              label={menu[locale]?.logout || 'Chiqish'}
              onClick={handleLogout}
              color="#e53935"
            />
          )}
        </div>

        <div style={{ height: 'env(safe-area-inset-bottom, 8px)', minHeight: 8 }} />
      </Dialog>

      <Login
        open={openLogin}
        onClose={handleLoginClose}
        setOpenLoginDialog={setOpenLogin}
        isCheckCode={isCheckCode}
        setIsCheckCode={setIsCheckCode}
        data={data}
        setData={setData}
      />
    </>
  )
}

// ─── MOBILE DRAWER ────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose, onOpenAddress, onLoginClick, currentAddress, locale, router, token }) {
  const [aboutOpen, setAboutOpen] = useState(false)
  const [kidsOpen, setKidsOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const { pathname } = router

  const close = () => {
    onClose()
    setAboutOpen(false)
    setKidsOpen(false)
    setLangOpen(false)
  }

  const getLangLabel = (l) => ({ uz: "O'zbekcha", ru: 'Русский', en: 'English' }[l] || l)

  const chevron = (isOpen) => (
    <span style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex', flexShrink: 0 }}>
      <ExpandIcon />
    </span>
  )

  const DrawerRow = ({ onClick, children, active }) => (
    <button onClick={onClick} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      width: '100%', padding: '14px 20px', background: 'none', border: 'none',
      borderBottom: '1px solid #f5f5f5', cursor: 'pointer',
      fontSize: 15, fontWeight: active ? 700 : 500, color: active ? '#007855' : '#111',
    }}>{children}</button>
  )

  return (
    <>
      {open && (
        <div onClick={close} style={{
          position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
          backdropFilter: 'blur(4px)', zIndex: 10000,
        }} />
      )}
      <div style={{
        position: 'fixed', top: 0, right: 0,
        width: '85vw', maxWidth: 340, height: '100vh',
        backgroundColor: '#fff', zIndex: 10001,
        transform: open ? 'translateX(0)' : 'translateX(110%)',
        transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex', flexDirection: 'column', overflowY: 'auto',
        boxShadow: '-4px 0 24px rgba(0,0,0,0.13)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f0f0f0' }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#111' }}>Menyu</span>
          <button onClick={close} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex' }}>
            <CloseIcon style={{ fontSize: 24, color: '#555' }} />
          </button>
        </div>

        <button onClick={(e) => { close(); onOpenAddress?.(e) }} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '14px 20px', background: '#f8fffe',
          border: 'none', borderBottom: '1px solid #f0f0f0',
          cursor: 'pointer', width: '100%', textAlign: 'left',
        }}>
          <LocationIcon stroke="#007855" fill="none" />
          <span style={{ fontSize: 14, color: '#007855', fontWeight: 500, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale]?.selectYourAddress}
          </span>
          <ExpandIcon />
        </button>

        <div style={{ flex: 1 }}>
          <DrawerRow onClick={() => setAboutOpen(v => !v)}>
            <span>{menu[locale]?.abouts}</span>
            {chevron(aboutOpen)}
          </DrawerRow>
          {aboutOpen && (
            <div style={{ background: '#f9f9f9', paddingLeft: 12 }}>
              {[
                { href: '/news', label: menu[locale]?.news },
                { href: '/contacts', label: menu[locale]?.contacts },
                { href: '/about/gallery/gallery-item/#gallery', label: menu[locale]?.certificates },
              ].map(item => (
                <Link key={item.href} href={item.href}>
                  <a onClick={close} style={{ display: 'block', padding: '12px 20px', fontSize: 14, color: '#444', textDecoration: 'none' }}>
                    {item.label}
                  </a>
                </Link>
              ))}
            </div>
          )}

          {[
            { href: '/branches', label: menu[locale]?.branches },
            { href: '/vacancy', label: menu[locale]?.vacancies },
            { href: '/table-service', label: menu[locale]?.tableService },
          ].map(item => (
            <Link key={item.href} href={item.href}>
              <a onClick={close} style={{
                display: 'block', padding: '14px 20px', fontSize: 15,
                color: pathname === item.href ? '#007855' : '#111',
                fontWeight: pathname === item.href ? 700 : 500,
                textDecoration: 'none', borderBottom: '1px solid #f5f5f5',
              }}>{item.label}</a>
            </Link>
          ))}

          <DrawerRow onClick={() => setKidsOpen(v => !v)}>
            <span style={{ fontWeight: 900, color: '#0a8cdc', fontSize: 18 }}>kids</span>
            {chevron(kidsOpen)}
          </DrawerRow>
          {kidsOpen && (
            <div style={{ background: '#f9f9f9', padding: '8px 20px 12px', borderBottom: '1px solid #f5f5f5' }}>
              {[
                { href: '/kids/playgrounds/', label: menu[locale]?.playground, bg: '#fa6464' },
                { href: '/kids/aquagrim/', label: menu[locale]?.aquagrim, bg: '#00b987' },
                { href: '/kids/events/', label: menu[locale]?.events, bg: '#ffeb32', color: '#fa6464' },
              ].map(item => (
                <Link key={item.href} href={item.href}>
                  <a onClick={close} style={{
                    display: 'inline-block', margin: '4px 4px 4px 0',
                    padding: '6px 14px', borderRadius: 20,
                    background: item.bg, color: item.color || '#fff',
                    fontSize: 13, fontWeight: 700, textDecoration: 'none',
                  }}>{item.label}</a>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div style={{ borderTop: '1px solid #f0f0f0', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={() => setLangOpen(v => !v)} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'none', border: 'none', cursor: 'pointer', padding: '8px 0', width: '100%',
          }}>
            <LanguageIcon style={{ color: '#007855', fontSize: 22 }} />
            <span style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{getLangLabel(locale)}</span>
            <span style={{ marginLeft: 'auto', transform: langOpen ? 'rotate(180deg)' : 'none', transition: '0.25s', display: 'flex' }}>
              <ExpandIcon />
            </span>
          </button>
          {langOpen && (
            <div style={{ paddingLeft: 8 }}>
              {['uz', 'ru', 'en'].map(lng => (
                <Link key={lng} href={router.asPath} locale={lng}>
                  <a onClick={close} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px',
                    textDecoration: 'none', fontSize: 14,
                    color: locale === lng ? '#007855' : '#444',
                    fontWeight: locale === lng ? 700 : 400,
                  }}>
                    <img src={`/images/svg/${lng}.svg`} alt={lng} width={22} height={22} />
                    {getLangLabel(lng)}
                  </a>
                </Link>
              ))}
            </div>
          )}

          <button
            onClick={() => { close(); setTimeout(() => onLoginClick?.(), 320) }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 16px', borderRadius: 12,
              border: '2px solid #007855',
              background: token ? '#007855' : 'transparent',
              cursor: 'pointer', width: '100%',
            }}
          >
            <User color={token ? '#fff' : '#007855'} />
            <span style={{ fontSize: 14, fontWeight: 600, color: token ? '#fff' : '#007855' }}>
              {token ? (menu[locale]?.myOrders || 'Buyurtmalarim') : (menu[locale]?.login || 'Kirish')}
            </span>
          </button>
        </div>
      </div>
    </>
  )
}

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────
function BottomNav({ onProfileClick, token, locale }) {
  const router = useRouter()
  const dispatch = useDispatch()
  const { pathname } = router

  const cartItems = useSelector((state) => state.cart.cartItems, shallowEqual)
  const totalCount = cartItems
    .filter(item => item.type !== 'modifier')
    .reduce((total, item) => total + item.quantity, 0)

  const isOrders = pathname === '/orders' || pathname.startsWith('/orders/')
  const isProfile = pathname === '/profile'

  const handleOrdersClick = () => {
    if (token) router.push('/orders')
    else onProfileClick?.()
  }

  const tabs = [
    {
      key: 'orders',
      label: 'Buyurtmalar',
      icon: <OrdersIcon active={isOrders} />,
      active: isOrders,
      action: handleOrdersClick,
    },
    {
      key: 'menu',
      label: 'Menyu',
      icon: <BurgerMenuIcon active={false} />,
      active: false,
      action: () => {
        if (pathname !== '/') {
          router.push('/').then(() => setTimeout(() => {
            document.getElementById('productRoot')?.scrollIntoView({ behavior: 'smooth' })
          }, 400))
        } else {
          document.getElementById('productRoot')?.scrollIntoView({ behavior: 'smooth' })
        }
      },
    },
    {
      key: 'cart',
      label: 'Savat',
      icon: <CartBagIcon count={totalCount} />,
      active: false,
      action: () => dispatch(openCartDrawer()),
    },
    {
      key: 'profile',
      label: 'Profil',
      icon: <ProfileIcon active={isProfile} />,
      active: isProfile,
      action: () => onProfileClick?.(),
    },
  ]

  return (
    <nav className="bottom-nav-mobile" style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 9998, paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <style>{`
        @media (max-width: 800px) {
          .bottom-nav-mobile { display: block !important; }
          body { padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px)); }
        }
      `}</style>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(0,0,0,0.07)',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.08)',
        height: 64, padding: '0 4px',
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={tab.action}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', gap: 3, flex: 1, height: '100%',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 4px 6px', position: 'relative', borderRadius: 16,
              WebkitTapHighlightColor: 'transparent',
            }}
            onTouchStart={e => e.currentTarget.style.background = 'rgba(0,120,85,0.07)'}
            onTouchEnd={e => e.currentTarget.style.background = 'none'}
          >
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, position: 'relative' }}>
              {tab.icon}
            </span>
            <span style={{
              fontSize: 10,
              fontWeight: tab.active || (tab.key === 'cart' && totalCount > 0) ? 700 : 500,
              color: tab.active || (tab.key === 'cart' && totalCount > 0) ? '#007855' : '#aaa',
              fontFamily: '"Open Sans", sans-serif',
              lineHeight: 1, whiteSpace: 'nowrap',
            }}>
              {tab.label}
            </span>
            {tab.active && (
              <span style={{
                position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)',
                width: 4, height: 4, borderRadius: '50%', background: '#007855',
              }} />
            )}
          </button>
        ))}
      </div>

      <div>
        <p></p>
      </div>
    </nav>
  )
}

// ─── MAIN HEADER ──────────────────────────────────────────────────────────────
function Header({ onOpenAddress }) {
  const dispatch = useDispatch()
  const { currentAddress } = useSelector((state) => state.address)
  const router = useRouter()
  const { locale } = router
  const [isMobile] = useIsMobile(800)

  const [anchorLoginEl, setAnchorLoginEl] = useState(null)
  const [anchorEl2, setAnchorEl2] = useState(null)
  const [openRightMenu, setOpenRightMenu] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  const theme = useTheme()
  const isMobileScreen = useMediaQuery(theme.breakpoints.down('sm'))

  const handleClick2 = (e) => setAnchorEl2(e?.currentTarget || null)
  const handleClose = () => setAnchorEl2(null)

  const handleLoginClick = (e) => {
    if (isMobileScreen) {
      setMobileSheetOpen(true)
    } else {
      setAnchorLoginEl(e?.currentTarget || null)
    }
  }

  const handleLoginClose = () => setAnchorLoginEl(null)

  const openLogin = Boolean(anchorLoginEl)
  const { token } = nookies.get()

  const getLocaleLabel = (loc) => ({ uz: 'UZ', ru: 'RU', en: 'EN' }[loc] || 'UZ')

  return (
    <>
      <div className={cls.root}>
        <Container maxWidth="xl">
          <div className={cls.header}>
            <div className={cls.headerLeftBox}>
              <Link href="/">
                <a className={cls.brandLogo}><EvosLogo /></a>
              </Link>
              <Box className={cls.navbar}>
                <Navbar />
              </Box>
            </div>

            <div className={cls.headerRightBox}>
              <button className={cls.address} onClick={handleClick2}>
                <div style={{ display: 'flex', alignItems: 'center', marginRight: '8px' }}>
                  <LocationIcon stroke="#007855" fill="none" />
                </div>
                <p>{currentAddress?.address?.replace('Узбекистан, Ташкент,', '') || menu[locale]?.selectYourAddress}</p>
                <ExpandIcon />
              </button>

              <div className={cls.lang}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <LanguageIcon sx={{ color: '#007855', fontSize: '32px' }} />
                  <Typography variant="body1" sx={{ ml: 1, fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', color: '#000' }}>
                    {getLocaleLabel(locale)}
                  </Typography>
                  <div className={cls.expandIcon} style={{ marginLeft: '4px' }}>
                    <ExpandIcon />
                  </div>
                </div>
                <div className={cls.wrapper}>
                  <div className={cls.langList}>
                    {['uz', 'ru', 'en'].map((lng) => (
                      <Link key={lng} href={router.asPath} locale={lng}>
                        <a className={cls.listItem}>
                          <img src={`/images/svg/${lng}.svg`} alt={lng} width={24} height={24} />
                          <Typography sx={{ ml: 2 }}>
                            {lng === 'uz' ? "O'zbekcha" : lng === 'ru' ? 'Русский' : 'English'}
                          </Typography>
                        </a>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className={token ? cls.userActive : cls.user} onClick={handleLoginClick}>
                <User color={token ? '#fff' : '#007855'} />
              </div>
            </div>

            <button className={cls.mobileMenuBtn} onClick={() => setMobileOpen(true)}>
              <MenuIcon style={{ fontSize: 28, color: '#007855' }} />
            </button>
          </div>
        </Container>
        <RightMenu open={openRightMenu} onClose={() => setOpenRightMenu(false)} />
      </div>

      <MobileDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenAddress={onOpenAddress}
        onLoginClick={handleLoginClick}
        currentAddress={currentAddress}
        locale={locale}
        router={router}
        token={token}
      />

      <BottomNav
        onProfileClick={() => setMobileSheetOpen(true)}
        token={token}
        locale={locale}
      />

      <MobileLoginSheet
        open={mobileSheetOpen}
        onClose={() => setMobileSheetOpen(false)}
      />

      <AddressPopup
        onOpenAddress={onOpenAddress}
        anchorEl={anchorEl2}
        handleClose={handleClose}
      />

      <Popover
        id={openLogin ? 'login-popover' : undefined}
        open={openLogin}
        anchorEl={anchorLoginEl}
        onClose={handleLoginClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <LoginPopover onClose={handleLoginClose} />
      </Popover>
    </>
  )
}

export default Header
