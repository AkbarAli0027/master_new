// import React, { useState, useEffect, createRef, useRef } from 'react'
// import { Box, Container } from '@mui/material'
// import cls from './Menu.module.scss'
// import AnchorLink from 'react-anchor-link-smooth-scroll'
// import { Link } from 'react-scroll'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { menu as mockMenu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { useIsMobile } from '../../utils/useIsMobile'

// const localeMenu = mockMenu

// function Menu({ menu }) {
//   const router = useRouter()
//   const { locale } = router
//   const [isAnimation, setAnimation] = useState(false)
//   const [categoriesRef] = useState(menu?.map(() => createRef()))
//   const dispatch = useDispatch()
//   const [isMobile] = useIsMobile()
//   const [navbarScroll, setNavbarScroll] = useState(false)

//   // ─── Animated navbar scroll ref (< / > tugmalar uchun) ───────────────────
//   const animNavRef = useRef(null)

//   const cartItems = useSelector((state) => state.cart.cartItems, shallowEqual)
//   const totalCount = cartItems
//     .filter(item => item.type !== 'modifier')
//     .reduce((total, item) => total + item.quantity, 0)

//   const totalPrice = useSelector((state) => cartTotalPriceSelector(state), shallowEqual)

//   const scrollToCategory = (index) => {
//     categoriesRef[index]?.current?.scrollIntoView({ behavior: 'auto', block: 'center', inline: 'center' })
//   }

//   const handleOpenDrawer = () => dispatch(openCartDrawer())

//   const pushSlugToRouter = (title) =>
//     router.push(`#${title.split(' ').join('-')}`, undefined, { shallow: true })

//   const handleClick = (title) => pushSlugToRouter(title)

//   useEffect(() => {
//     const handleScroll = () => {
//       const slider = document.getElementById('slider-category')
//       const distanceToTop = slider?.getBoundingClientRect()?.top
//       setAnimation(isMobile ? distanceToTop < 30 : distanceToTop < -72)
//       setNavbarScroll(window.scrollY > 0)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [isMobile])

//   // ─── < / > tugmalar ───────────────────────────────────────────────────────
//   const scrollNav = (dir) => {
//     if (animNavRef.current) {
//       animNavRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' })
//     }
//   }

//   const renderBasket = () => (
//     <Box className={cls.shopIconWrapper} id="basketIcon" style={{ flexShrink: 0 }}>
//       <button
//         className={`${cls.shop} ${totalCount > 0 ? cls.total : ''}`}
//         onClick={handleOpenDrawer}
//         id="cartButton"
//       >
//         <div className={cls.shopping}>
//           <p className={cls.shopText}>
//             {localeMenu[locale]?.basket || 'Savat'} | {totalCount}
//           </p>
//         </div>
//       </button>
//     </Box>
//   )

//   return (
//     <div className={cls.root}>
//       <Container maxWidth="xl">

//         {/* ── Animated sticky navbar ── */}
//         <div
//           style={
//             !isMobile
//               ? { transform: isAnimation ? 'translateY(0)' : 'translateY(-100px)', height: isAnimation ? '80px' : '0', opacity: isAnimation ? 1 : 0 }
//               : { transform: isAnimation ? 'translateY(60px)' : 'translateY(-100px)', height: isAnimation ? '60px' : '0', opacity: isAnimation ? 1 : 0 }
//           }
//           className={cls.animation}
//         >
//           <Container maxWidth="xl">
//             {menu?.length > 0 && (
//               <div
//                 className={cls.menuList}
//                 style={{ display: 'flex', alignItems: 'center', backgroundColor: 'transparent', justifyContent: 'space-between', gap: 4 }}
//               >
//                 {/* ← tugma */}
//                 <button
//                   onClick={() => scrollNav(-1)}
//                   className={cls.prevButton}
//                   style={{
//                     flexShrink: 0, background: 'none', border: 'none',
//                     cursor: 'pointer', padding: '4px 6px', display: 'flex', alignItems: 'center',
//                   }}
//                 >
//                   <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
//                     <path d="M9 1L1 9L9 17" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                   </svg>
//                 </button>

//                 {/* Kategoriyalar — oddiy scroll, slicker yo'q */}
//                 <ul
//                   ref={animNavRef}
//                   style={{
//                     flex: 1,
//                     minWidth: 0,
//                     display: 'flex',
//                     flexWrap: 'nowrap',
//                     overflowX: 'auto',
//                     overflowY: 'hidden',
//                     listStyle: 'none',
//                     margin: 0,
//                     padding: 0,
//                     scrollbarWidth: 'none',
//                     msOverflowStyle: 'none',
//                     WebkitOverflowScrolling: 'touch',
//                   }}
//                 >
//                   {menu?.map((item, index) => (
//                     <li
//                       ref={categoriesRef[index]}
//                       key={item.id}
//                       className={cls.listItem}
//                       style={{ flexShrink: 0 }}
//                     >
//                       <Link
//                         activeClass={cls.active}
//                         to={item.title}
//                         spy={true}
//                         offset={!isMobile ? -80 : -140}
//                         onSetActive={() => scrollToCategory(index)}
//                         onClick={() => handleClick(item.title)}
//                       >
//                         {item.title}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* → tugma */}
//                 <button
//                   onClick={() => scrollNav(1)}
//                   className={cls.nextButton}
//                   style={{
//                     flexShrink: 0, background: 'none', border: 'none',
//                     cursor: 'pointer', padding: '4px 6px', display: 'flex', alignItems: 'center',
//                   }}
//                 >
//                   <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
//                     <path d="M1 1L9 9L1 17" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                   </svg>
//                 </button>

//                 {renderBasket()}
//               </div>
//             )}
//           </Container>
//         </div>

//         {/* ── Static navbar ── */}
//         <div className={navbarScroll ? cls.menuListTop : cls.navbar_scroll} id="slider-category">
//           <div style={{
//             display: 'flex',
//             alignItems: 'center',
//             width: '100%',
//             overflow: 'hidden',
//           }}>
//             <ul
//               className={cls.list}
//               style={{
//                 flex: 1,
//                 minWidth: 0,
//                 display: 'flex',
//                 flexWrap: 'nowrap',
//                 overflowX: 'auto',
//                 overflowY: 'hidden',
//                 scrollbarWidth: 'none',
//                 msOverflowStyle: 'none',
//                 WebkitOverflowScrolling: 'touch',
//               }}
//             >
//               {menu?.map((item) => (
//                 <li
//                   key={item.id}
//                   className={cls.listItem}
//                   onClick={() => handleClick(item.title)}
//                   style={{ flexShrink: 0 }}
//                 >
//                   <AnchorLink offset={80} href={`#${item.title}`} style={{ whiteSpace: 'nowrap' }}>
//                     {item.title}
//                   </AnchorLink>
//                 </li>
//               ))}
//             </ul>

//             <div style={{ flexShrink: 0, marginLeft: 8 }}>
//               {renderBasket()}
//             </div>
//           </div>
//         </div>

//       </Container>
//     </div>
//   )
// }

// export default Menu




// import React, { useState, useEffect, useRef } from 'react'
// import { Box, Container } from '@mui/material'
// import cls from './Menu.module.scss'
// import AnchorLink from 'react-anchor-link-smooth-scroll'
// import { Link } from 'react-scroll'
// import { shallowEqual, useDispatch, useSelector } from 'react-redux'
// import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
// import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
// import { menu as mockMenu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { useIsMobile } from '../../utils/useIsMobile'

// const localeMenu = mockMenu

// function Menu({ menu }) {
//   const router = useRouter()
//   const { locale } = router
//   const [isAnimation, setAnimation] = useState(false)
//   const dispatch = useDispatch()
//   const [isMobile] = useIsMobile()
//   const [navbarScroll, setNavbarScroll] = useState(false)

//   // Kategoriyalar uchun ref-lar (scroll qilish uchun)
//   const categoriesRef = useRef([])

//   // Sticky navbar uchun ref
//   const animNavRef = useRef(null)

//   const cartItems = useSelector((state) => state.cart.cartItems, shallowEqual)
//   const totalCount = cartItems
//     ?.filter(item => item.type !== 'modifier')
//     ?.reduce((total, item) => total + item.quantity, 0) || 0

//   const handleOpenDrawer = () => dispatch(openCartDrawer())

//   // ✅ URL-dagi ortiqcha sleshlarni olib tashlash uchun hash-ni to'g'ri yuborish
//   const pushSlugToRouter = (title) => {
//     const slug = title.split(' ').join('-');
//     // Hash-dan oldin slesh qo'yilmaydi
//     router.push(`#${slug}`, undefined, { shallow: true });
//   }

//   const handleClick = (title) => pushSlugToRouter(title)

//   // Kategoriya aktiv bo'lganda, navbar-ni o'sha tomonga avtomatik scroll qilish
//   const scrollToCategoryNav = (index) => {
//     const target = categoriesRef.current[index];
//     if (target) {
//       target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
//     }
//   }

//   useEffect(() => {
//     const handleScroll = () => {
//       const slider = document.getElementById('slider-category')
//       const distanceToTop = slider?.getBoundingClientRect()?.top
//       setAnimation(isMobile ? distanceToTop < 30 : distanceToTop < -72)
//       setNavbarScroll(window.scrollY > 0)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [isMobile])

//   const scrollNav = (dir) => {
//     if (animNavRef.current) {
//       animNavRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' })
//     }
//   }

//   const renderBasket = () => (
//     <Box className={cls.shopIconWrapper} id="basketIcon" style={{ flexShrink: 0 }}>
//       <button
//         className={`${cls.shop} ${totalCount > 0 ? cls.total : ''}`}
//         onClick={handleOpenDrawer}
//         id="cartButton"
//       >
//         <div className={cls.shopping}>
//           <p className={cls.shopText}>
//             {localeMenu[locale]?.basket || 'Savat'} | {totalCount}
//           </p>
//         </div>
//       </button>
//     </Box>
//   )

//   return (
//     <div className={cls.root}>
//       <Container maxWidth="xl">

//         {/* ── Sticky Navbar (Scroll bo'lganda tushadigan) ── */}
//         <div
//           className={cls.animation}
//           style={{
//             transform: isAnimation 
//               ? (isMobile ? 'translateY(60px)' : 'translateY(0)') 
//               : 'translateY(-100px)',
//             height: isAnimation ? (isMobile ? '60px' : '80px') : '0',
//             opacity: isAnimation ? 1 : 0,
//             transition: 'all 0.3s ease'
//           }}
//         >
//           <Container maxWidth="xl" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
//             {menu?.length > 0 && (
//               <div
//                 className={cls.menuList}
//                 style={{ display: 'flex', alignItems: 'center', width: '100%', gap: 4 }}
//               >
//                 <button onClick={() => scrollNav(-1)} className={cls.prevButton} style={{ flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer' }}>
//                   <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
//                     <path d="M9 1L1 9L9 17" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                   </svg>
//                 </button>

//                 <ul
//                   ref={animNavRef}
//                   style={{
//                     flex: 1, display: 'flex', flexWrap: 'nowrap', overflowX: 'auto',
//                     listStyle: 'none', margin: 0, padding: 0, scrollbarWidth: 'none'
//                   }}
//                 >
//                   {menu.map((item, index) => (
//                     <li
//                       ref={el => categoriesRef.current[index] = el}
//                       key={item.id}
//                       className={cls.listItem}
//                       style={{ flexShrink: 0 }}
//                     >
//                       <Link
//                         activeClass={cls.active}
//                         to={item.title}
//                         spy={true}
//                         smooth={true}
//                         offset={!isMobile ? -80 : -140}
//                         onSetActive={() => scrollToCategoryNav(index)}
//                         onClick={() => handleClick(item.title)}
//                       >
//                         {item.title}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>

//                 <button onClick={() => scrollNav(1)} className={cls.nextButton} style={{ flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer' }}>
//                   <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
//                     <path d="M1 1L9 9L1 17" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                   </svg>
//                 </button>

//                 {renderBasket()}
//               </div>
//             )}
//           </Container>
//         </div>

//         {/* ── Static Navbar (Dastlabki ko'rinish) ── */}
//         <div className={navbarScroll ? cls.menuListTop : cls.navbar_scroll} id="slider-category">
//           <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
//             <ul
//               className={cls.list}
//               style={{
//                 flex: 1, display: 'flex', flexWrap: 'nowrap', overflowX: 'auto',
//                 scrollbarWidth: 'none'
//               }}
//             >
//               {menu?.map((item) => (
//                 <li
//                   key={item.id}
//                   className={cls.listItem}
//                   onClick={() => handleClick(item.title)}
//                   style={{ flexShrink: 0 }}
//                 >
//                   {/* ✅ href-da ortiqcha slesh olib tashlandi */}
//                   <AnchorLink offset={80} href={`#${item.title.split(' ').join('-')}`} style={{ whiteSpace: 'nowrap' }}>
//                     {item.title}
//                   </AnchorLink>
//                 </li>
//               ))}
//             </ul>
//             <div style={{ flexShrink: 0, marginLeft: 8 }}>
//               {renderBasket()}
//             </div>
//           </div>
//         </div>

//       </Container>
//     </div>
//   )
// }

// export default Menu




import React, { useState, useEffect, useRef } from 'react'
import { Box, Container } from '@mui/material'
import cls from './Menu.module.scss'
import { Link } from 'react-scroll'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import { cartTotalPriceSelector } from '../../store/selectors/cartSelectors'
import { openCartDrawer } from '../../store/actions/drawerActions/drawerActions'
import { menu as mockMenu } from '../../mock/menu'
import { useRouter } from 'next/router'
import { useIsMobile } from '../../utils/useIsMobile'

const localeMenu = mockMenu

function Menu({ menu }) {
  const router = useRouter()
  const { locale } = router
  const [isAnimation, setAnimation] = useState(false)
  const dispatch = useDispatch()
  const [isMobile] = useIsMobile()
  const [navbarScroll, setNavbarScroll] = useState(false)

  const categoriesRef = useRef([])
  const animNavRef = useRef(null)

  const cartItems = useSelector((state) => state.cart.cartItems, shallowEqual)
  const totalCount = cartItems
    ?.filter(item => item.type !== 'modifier')
    ?.reduce((total, item) => total + item.quantity, 0) || 0

  const handleOpenDrawer = () => dispatch(openCartDrawer())

  const pushSlugToRouter = (title) => {
    const slug = title.split(' ').join('-')
    router.push(`#${slug}`, undefined, { shallow: true })
  }

  const scrollToCategoryNav = (index) => {
    const target = categoriesRef.current[index]
    if (target) {
      target.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' })
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const slider = document.getElementById('slider-category')
      const distanceToTop = slider?.getBoundingClientRect()?.top
      setAnimation(isMobile ? distanceToTop < 30 : distanceToTop < -72)
      setNavbarScroll(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isMobile])

  const scrollNav = (dir) => {
    if (animNavRef.current) {
      animNavRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' })
    }
  }

  const renderBasket = () => (
    <Box className={cls.shopIconWrapper} id="basketIcon" style={{ flexShrink: 0 }}>
      <button
        className={`${cls.shop} ${totalCount > 0 ? cls.total : ''}`}
        onClick={handleOpenDrawer}
        id="cartButton"
      >
        <div className={cls.shopping}>
          <p className={cls.shopText}>
            {localeMenu[locale]?.basket || 'Savat'} | {totalCount}
          </p>
        </div>
      </button>
    </Box>
  )

  return (
    <div className={cls.root}>
      <Container maxWidth="xl">

        {/* ── Sticky Navbar (Scroll tushganda chiqadigan) ── */}
        <div
          className={cls.animation}
          style={{
            transform: isAnimation
              ? (isMobile ? 'translateY(60px)' : 'translateY(0)')
              : 'translateY(-100px)',
            height: isAnimation ? (isMobile ? '60px' : '80px') : '0',
            opacity: isAnimation ? 1 : 0,
            visibility: isAnimation ? 'visible' : 'hidden',
            transition: 'transform 0.2s ease-in-out, opacity 0.2s'
          }}
        >
          <Container maxWidth="xl" style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            {menu?.length > 0 && (
              <div className={cls.menuList} style={{ display: 'flex', alignItems: 'center', width: '100%', gap: 12 }}>

                <button
                  onClick={() => scrollNav(-1)}
                  className={cls.prevButton}
                  style={{ flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer', padding: '0 8px' }}
                >
                  <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
                    <path d="M9 1L1 9L9 17" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                <ul
                  ref={animNavRef}
                  style={{
                    flex: 1, display: 'flex', flexWrap: 'nowrap', overflowX: 'auto',
                    listStyle: 'none', margin: 0, padding: 0, scrollbarWidth: 'none', msOverflowStyle: 'none'
                  }}
                >
                  {menu.map((item, index) => (
                    <li
                      ref={el => categoriesRef.current[index] = el}
                      key={item.id}
                      className={cls.listItem}
                      style={{ flexShrink: 0 }}
                    >
                      <Link
                        activeClass={cls.active}
                        to={item.title}
                        spy={true}
                        smooth={false}
                        duration={0}
                        offset={!isMobile ? -80 : -140}
                        onSetActive={() => scrollToCategoryNav(index)}
                        onClick={() => pushSlugToRouter(item.title)}
                        style={{ cursor: 'pointer' }}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollNav(1)}
                  className={cls.nextButton}
                  style={{ flexShrink: 0, background: 'none', border: 'none', cursor: 'pointer', padding: '0 8px' }}
                >
                  <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
                    <path d="M1 1L9 9L1 17" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {renderBasket()}
              </div>
            )}
          </Container>
        </div>

        {/* ── Static Navbar (Dastlabki ko'rinish) ── */}
        <div className={navbarScroll ? cls.menuListTop : cls.navbar_scroll} id="slider-category">
          <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <ul
              className={cls.list}
              style={{
                flex: 1, display: 'flex', flexWrap: 'nowrap', overflowX: 'auto',
                scrollbarWidth: 'none', listStyle: 'none', margin: 0, padding: 0
              }}
            >
              {menu?.map((item) => (
                <li key={item.id} className={cls.listItem} style={{ flexShrink: 0 }}>
                  <Link
                    to={item.title}
                    spy={true}
                    smooth={false}
                    duration={0}
                    offset={-80}
                    onClick={() => pushSlugToRouter(item.title)}
                    style={{ whiteSpace: 'nowrap', cursor: 'pointer' }}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div style={{ flexShrink: 0, marginLeft: 8 }}>
              {renderBasket()}
            </div>
          </div>
        </div>

      </Container>
    </div>
  )
}

export default Menu