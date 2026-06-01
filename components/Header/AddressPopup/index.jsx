// import { Popover } from '@mui/material'
// import styles from './style.module.scss'
// import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
// import { useDispatch, useSelector } from 'react-redux'
// import AddIcon from '@mui/icons-material/Add'
// import { setCurrentAddress } from '../../../store/actions/addressActions/addressActions'
// import { setCookie } from 'nookies'
// import { useRouter } from 'next/router'
// import { menu } from '../../../mock/menu'

// export default function AddressPopup({ anchorEl, handleClose, onOpenAddress }) {
//   const open = Boolean(anchorEl)
//   const id = open ? 'simple-popover' : undefined
//   const { addresses, currentAddress } = useSelector((state) => state.address)
//   const dispatch = useDispatch()
//   const router = useRouter()
//   const { locale } = useRouter()

//   const openAddAddress = () => {
//     onOpenAddress()
//     handleClose()
//   }



//   const changeCurrentAddress = (item) => {
//     dispatch(setCurrentAddress(item))
//     handleClose()
//     setCookie({}, 'geoLocation', item.geo, {
//       path: '/',
//       maxAge: 30 * 24 * 60 * 60,
//     })
//     setTimeout(() => {
//       router.replace('/')
//     }, 2000)
//   }

//   return (
//     <Popover
//       id={id}
//       open={open}
//       anchorEl={anchorEl}
//       onClose={handleClose}
//       anchorOrigin={{
//         vertical: 'bottom',
//         horizontal: 'left',
//       }}
//       PaperProps={{
//         style: {
//           borderRadius: '4px',
//           boxShadow: '0 4px 16px rgba(0, 0, 0, .2)',
//         },
//       }}
//     >
//       <div className={styles.list}>
//         <div className={styles.item} onClick={openAddAddress}>
//           <p>{menu[locale].addNewAddress}</p>
//           <AddIcon />
//         </div>

//         {addresses.slice(0, 5).map((item) => (
//           <div
//             onClick={() => changeCurrentAddress(item)}
//             className={styles.item}
//             key={item.geo}
//           >
//             <p>{item.address.replace('Узбекистан, Ташкент,', '')}</p>

//             {currentAddress?.geo === item?.geo &&
//               item?.address === currentAddress?.address && (
//                 <CheckRoundedIcon fontSize='small' />
//               )}
//           </div>
//         ))}
//       </div>
//     </Popover>
//   )
// }




import { Popover } from '@mui/material'
import styles from './style.module.scss'
import CheckRoundedIcon from '@mui/icons-material/CheckRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import AddIcon from '@mui/icons-material/Add'
import { useDispatch, useSelector } from 'react-redux'
import {
  setCurrentAddress,
  removeAddress,
} from '../../../store/actions/addressActions/addressActions'
import { setCookie } from 'nookies'
import { useRouter } from 'next/router'
import { menu } from '../../../mock/menu'
import { useState } from 'react'

export default function AddressPopup({ anchorEl, handleClose, onOpenAddress }) {
  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined
  const { addresses, currentAddress } = useSelector((state) => state.address)
  const dispatch = useDispatch()
  const router = useRouter()
  const { locale } = useRouter()

  const [hoveredGeo, setHoveredGeo] = useState(null)
  const [deletingGeo, setDeletingGeo] = useState(null)

  const openAddAddress = () => {
    onOpenAddress()
    handleClose()
  }

  const changeCurrentAddress = (item) => {
    dispatch(setCurrentAddress(item))
    handleClose()
    setCookie({}, 'geoLocation', item.geo, {
      path: '/',
      maxAge: 30 * 24 * 60 * 60,
    })
    setTimeout(() => {
      router.replace('/')
    }, 2000)
  }

  const handleDeleteAddress = (e, item) => {
    e.stopPropagation()
    setDeletingGeo(item.geo)
    dispatch(removeAddress(item))
    setTimeout(() => setDeletingGeo(null), 300)
  }

  return (
    <Popover
      id={id}
      open={open}
      anchorEl={anchorEl}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      PaperProps={{
        style: {
          borderRadius: 12,
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          minWidth: 280,
          maxWidth: 360,
          overflow: 'hidden',
        },
      }}
    >
      <div className={styles.list}>

        {/* ── Yangi manzil qo'shish ── */}
        <div
          className={styles.item}
          onClick={openAddAddress}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 16px',
            cursor: 'pointer',
            borderBottom: '1px solid #f0f0f0',
            background: '#fafffe',
            gap: 8,
          }}
        >
          <p style={{
            margin: 0,
            fontSize: 14,
            fontWeight: 700,
            color: '#007855',
            fontFamily: '"Open Sans", sans-serif',
          }}>
            {menu[locale]?.addNewAddress || "Yangi manzil qo'shish"}
          </p>
          <AddIcon style={{ color: '#007855', fontSize: 20, flexShrink: 0 }} />
        </div>

        {/* ── Manzillar ro'yxati ── */}
        {addresses.slice(0, 5).map((item) => {
          const isActive =
            currentAddress?.geo === item?.geo &&
            item?.address === currentAddress?.address
          const isHovered = hoveredGeo === item.geo
          const isDeleting = deletingGeo === item.geo

          return (
            <div
              key={item.geo + item.address}
              onClick={() => changeCurrentAddress(item)}
              onMouseEnter={() => setHoveredGeo(item.geo)}
              onMouseLeave={() => setHoveredGeo(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '13px 16px',
                cursor: 'pointer',
                borderBottom: '1px solid #f5f5f5',
                background: isDeleting
                  ? '#fff5f5'
                  : isActive
                  ? '#f0fff8'
                  : isHovered
                  ? '#f8f8f8'
                  : '#fff',
                transition: 'background 0.15s, opacity 0.2s',
                gap: 8,
                opacity: isDeleting ? 0.4 : 1,
              }}
            >
              {/* Manzil matni */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                flex: 1,
                minWidth: 0,
              }}>
                {/* Aktiv nuqta */}
                <div style={{
                  width: 8, height: 8,
                  borderRadius: '50%',
                  background: isActive ? '#007855' : '#ddd',
                  flexShrink: 0,
                  transition: 'background 0.2s',
                }} />
                <p style={{
                  margin: 0,
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#007855' : '#222',
                  fontFamily: '"Open Sans", sans-serif',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  flex: 1,
                }}>
                  {item.address?.replace('Узбекистан, Ташкент,', '')?.trim()}
                </p>
              </div>

              {/* O'ng: check + trash */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                flexShrink: 0,
              }}>
                {isActive && (
                  <CheckRoundedIcon style={{ color: '#007855', fontSize: 18 }} />
                )}

                {/* ✅ Trash — hover da ko'rinadi */}
                <button
                  onClick={(e) => handleDeleteAddress(e, item)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '4px',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 0.2s, background 0.15s',
                    pointerEvents: isHovered ? 'auto' : 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#ffeaea'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  title="O'chirish"
                >
                  <DeleteOutlineRoundedIcon style={{ fontSize: 18, color: '#e53935' }} />
                </button>
              </div>
            </div>
          )
        })}

        {/* ── Bo'sh holat ── */}
        {addresses.length === 0 && (
          <div style={{
            padding: '24px 16px',
            textAlign: 'center',
            color: '#aaa',
            fontSize: 14,
            fontFamily: '"Open Sans", sans-serif',
          }}>
            Manzillar yo'q
          </div>
        )}
      </div>
    </Popover>
  )
}