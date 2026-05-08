// import React, { useState } from 'react'
// import { Box, Typography, Dialog, DialogTitle } from '@mui/material'
// import Input from '../Input/Input'
// import FullButton from '../FullButton/FullButton'
// import { styled } from '@mui/material/styles'
// import CloseIcon from '../CloseIcon/CloseIcon'
// import cls from './MyInfoDialog.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { requestV2 } from '../../utils/axios'

// const BootstrapDialog = styled(Dialog)(({ theme }) => ({
//   '& .MuiPaper-root': {
//     //   padding: theme.spacing(2),
//     margin: '0',
//     padding: '32px',
//     width: '434px',
//   },
//   '& .MuiDialogActions-root': {
//     padding: theme.spacing(1),
//   },
// }))

// function MyInfoDialog({ onClose, open, client }) {
//   const { locale } = useRouter()
//   const [fio, setFio] = useState('')

//   const onSave = async (e) => {
//     e.preventDefault()
//     try {
//       const res = await requestV2.post('/service/client-update', {
//         fio: fio,
//       })
//       console.log('res', res)
//       if (res.code === 200) {
//         onClose(e)
//       }
//     } catch {}
//   }

//   return (
//     <BootstrapDialog onClose={onClose} open={open}>
//       <CloseIcon style={{ margin: '0' }} onClick={onClose} />
//       <Typography variant={`h1`}>{menu[locale].myInfo}</Typography>
//       <form>
//         <Box marginBottom='24px' marginTop='32px'>
//           <label htmlFor='name'>
//             <Typography variant={`h17`}>{menu[locale].fullName}</Typography>
//           </label>
//           <Input
//             onChange={(e) => setFio(e.target.value)}
//             style={{ marginTop: '8px' }}
//             defaultValue={client?.title}
//           />
//         </Box>
//         <Box marginBottom='32px'>
//           <label htmlFor='name'>
//             <Typography variant={`h17`}>{menu[locale].phone}</Typography>
//           </label>
//           <Input
//             style={{ marginTop: '8px', pointerEvents: 'none' }}
//             defaultValue={`+${client?.phone_number}`}
//             disabled
//           />
//         </Box>
//         <Box display='flex'>
//           <button className={cls.btn} onClick={onClose}>
//             {menu[locale].cancel}
//           </button>
//           <button className={cls.btnPrimary} onClick={onSave}>
//             {menu[locale].save}
//           </button>
//         </Box>
//       </form>
//     </BootstrapDialog>
//   )
// }

// export default MyInfoDialog


// import React, { useState } from 'react'
// import { Box, Typography, Dialog } from '@mui/material'
// import { styled } from '@mui/material/styles'
// import cls from './MyInfoDialog.module.scss'
// import { menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { requestV2 } from '../../utils/axios'
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
// import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
// import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'

// const BootstrapDialog = styled(Dialog)(() => ({
//   '& .MuiPaper-root': {
//     margin: '16px',
//     padding: 0,
//     width: '100%',
//     maxWidth: 440,
//     borderRadius: 24,
//     overflow: 'hidden',
//     boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
//   },
//   '& .MuiBackdrop-root': {
//     backdropFilter: 'blur(6px)',
//     backgroundColor: 'rgba(0,0,0,0.35)',
//   },
// }))

// const F = '"Open Sans", sans-serif'
// const G = '#007855'

// function MyInfoDialog({ onClose, open, client }) {
//   const { locale } = useRouter()
//   const [fio, setFio] = useState(client?.title || '')
//   const [fioError, setFioError] = useState('')
//   const [saving, setSaving] = useState(false)
//   const [saved, setSaved] = useState(false)

//   const validate = () => {
//     if (!fio.trim()) {
//       setFioError(
//         locale === 'uz'
//           ? "Ism-familiyani kiriting"
//           : locale === 'en'
//           ? "Please enter your full name"
//           : "Введите ФИО"
//       )
//       return false
//     }
//     if (fio.trim().length < 2) {
//       setFioError(
//         locale === 'uz'
//           ? "Kamida 2 ta belgi kiriting"
//           : locale === 'en'
//           ? "Minimum 2 characters"
//           : "Минимум 2 символа"
//       )
//       return false
//     }
//     setFioError('')
//     return true
//   }

//   const onSave = async (e) => {
//     e.preventDefault()
//     if (!validate()) return
//     setSaving(true)
//     try {
//       const res = await requestV2.post('/service/client-update', { fio })
//       if (res.code === 200) {
//         setSaved(true)
//         setTimeout(() => {
//           setSaved(false)
//           onClose(e)
//         }, 1200)
//       }
//     } catch {
//       setFioError(
//         locale === 'uz' ? "Xatolik yuz berdi" : "Ошибка"
//       )
//     } finally {
//       setSaving(false)
//     }
//   }

//   return (
//     <BootstrapDialog onClose={onClose} open={open}>
//       <div style={{ fontFamily: F }}>

//         {/* ── Header ── */}
//         <div style={{
//           background: `linear-gradient(135deg, ${G} 0%, #00a86b 100%)`,
//           padding: '28px 28px 24px',
//           position: 'relative',
//         }}>
//           {/* X tugmasi */}
//           <button
//             onClick={onClose}
//             style={{
//               position: 'absolute', top: 16, right: 16,
//               width: 32, height: 32, borderRadius: '50%',
//               background: 'rgba(255,255,255,0.2)',
//               border: 'none', cursor: 'pointer',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               transition: 'background 0.2s',
//             }}
//             onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.35)'}
//             onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
//           >
//             <CloseRoundedIcon style={{ color: '#fff', fontSize: 18 }} />
//           </button>

//           {/* Avatar doira */}
//           <div style={{
//             width: 56, height: 56, borderRadius: '50%',
//             background: 'rgba(255,255,255,0.2)',
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//             marginBottom: 14,
//             border: '2px solid rgba(255,255,255,0.3)',
//           }}>
//             <PersonRoundedIcon style={{ color: '#fff', fontSize: 28 }} />
//           </div>

//           <Typography style={{
//             fontFamily: F, fontWeight: 800, fontSize: 22,
//             color: '#fff', lineHeight: 1.25, margin: 0,
//           }}>
//             {menu[locale]?.myInfo || "Mening ma'lumotlarim"}
//           </Typography>
//           <Typography style={{
//             fontFamily: F, fontSize: 13, color: 'rgba(255,255,255,0.75)',
//             marginTop: 4,
//           }}>
//             {locale === 'uz'
//               ? "Ma'lumotlaringizni yangilang"
//               : locale === 'en'
//               ? "Update your information"
//               : "Обновите свои данные"}
//           </Typography>
//         </div>

//         {/* ── Form ── */}
//         <div style={{ padding: '24px 28px 28px', background: '#fff' }}>
//           <form onSubmit={onSave} noValidate>

//             {/* FIO input */}
//             <div style={{ marginBottom: 20 }}>
//               <label style={{
//                 display: 'flex', alignItems: 'center', gap: 6,
//                 fontFamily: F, fontSize: 12, fontWeight: 700,
//                 color: '#888', textTransform: 'uppercase',
//                 letterSpacing: '0.5px', marginBottom: 8,
//               }}>
//                 <PersonRoundedIcon style={{ fontSize: 14, color: '#bbb' }} />
//                 {menu[locale]?.fullName || "FIO"}
//               </label>
//               <div style={{ position: 'relative' }}>
//                 <input
//                   type="text"
//                   value={fio}
//                   onChange={(e) => {
//                     setFio(e.target.value)
//                     if (fioError) setFioError('')
//                   }}
//                   placeholder={
//                     locale === 'uz' ? "Ism Familiya Sharif"
//                     : locale === 'en' ? "Full Name"
//                     : "ФИО"
//                   }
//                   style={{
//                     width: '100%',
//                     height: 52,
//                     borderRadius: 12,
//                     border: `2px solid ${fioError ? '#e53935' : '#e8e8e8'}`,
//                     background: fioError ? '#fff5f5' : '#fafafa',
//                     padding: '0 16px',
//                     fontFamily: F,
//                     fontSize: 15,
//                     fontWeight: 600,
//                     color: '#111',
//                     outline: 'none',
//                     boxSizing: 'border-box',
//                     transition: 'all 0.2s',
//                   }}
//                   onFocus={e => {
//                     e.target.style.border = `2px solid ${fioError ? '#e53935' : G}`
//                     e.target.style.background = '#fff'
//                     e.target.style.boxShadow = `0 0 0 3px ${fioError ? 'rgba(229,57,53,0.1)' : 'rgba(0,120,85,0.1)'}`
//                   }}
//                   onBlur={e => {
//                     e.target.style.border = `2px solid ${fioError ? '#e53935' : '#e8e8e8'}`
//                     e.target.style.background = fioError ? '#fff5f5' : '#fafafa'
//                     e.target.style.boxShadow = 'none'
//                   }}
//                 />
//               </div>
//               {fioError && (
//                 <div style={{
//                   display: 'flex', alignItems: 'center', gap: 5,
//                   marginTop: 6,
//                   animation: 'slideDown 0.2s ease',
//                 }}>
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
//                     <circle cx="12" cy="12" r="10" fill="#e53935"/>
//                     <path d="M12 7V13" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
//                     <circle cx="12" cy="16.5" r="1" fill="#fff"/>
//                   </svg>
//                   <span style={{
//                     fontFamily: F, fontSize: 12, color: '#e53935', fontWeight: 600,
//                   }}>
//                     {fioError}
//                   </span>
//                 </div>
//               )}
//             </div>

//             {/* Telefon input — disabled */}
//             <div style={{ marginBottom: 28 }}>
//               <label style={{
//                 display: 'flex', alignItems: 'center', gap: 6,
//                 fontFamily: F, fontSize: 12, fontWeight: 700,
//                 color: '#888', textTransform: 'uppercase',
//                 letterSpacing: '0.5px', marginBottom: 8,
//               }}>
//                 <PhoneRoundedIcon style={{ fontSize: 14, color: '#bbb' }} />
//                 {menu[locale]?.phone || "Telefon raqam"}
//               </label>
//               <div style={{ position: 'relative' }}>
//                 <input
//                   type="text"
//                   defaultValue={`+${client?.phone_number || ''}`}
//                   disabled
//                   style={{
//                     width: '100%',
//                     height: 52,
//                     borderRadius: 12,
//                     border: '2px solid #e8e8e8',
//                     background: '#f5f5f5',
//                     padding: '0 16px',
//                     fontFamily: F,
//                     fontSize: 15,
//                     fontWeight: 600,
//                     color: '#bbb',
//                     outline: 'none',
//                     boxSizing: 'border-box',
//                     cursor: 'not-allowed',
//                   }}
//                 />
//                 {/* Lock icon */}
//                 <div style={{
//                   position: 'absolute', right: 14, top: '50%',
//                   transform: 'translateY(-50%)',
//                 }}>
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
//                     <rect x="3" y="11" width="18" height="11" rx="2"
//                       stroke="#ccc" strokeWidth="2"/>
//                     <path d="M7 11V7C7 4.79 8.79 3 11 3H13C15.21 3 17 4.79 17 7V11"
//                       stroke="#ccc" strokeWidth="2"/>
//                   </svg>
//                 </div>
//               </div>
//               <span style={{
//                 fontFamily: F, fontSize: 11, color: '#bbb',
//                 marginTop: 5, display: 'block',
//               }}>
//                 {locale === 'uz'
//                   ? "Telefon raqamni o'zgartirib bo'lmaydi"
//                   : locale === 'en'
//                   ? "Phone number cannot be changed"
//                   : "Номер телефона нельзя изменить"}
//               </span>
//             </div>

//             {/* Tugmalar */}
//             <div style={{ display: 'flex', gap: 12 }}>
//               {/* Bekor qilish */}
//               <button
//                 type="button"
//                 onClick={onClose}
//                 style={{
//                   flex: 1,
//                   height: 50,
//                   borderRadius: 25,
//                   border: '2px solid #e8e8e8',
//                   background: '#fff',
//                   fontFamily: F,
//                   fontSize: 15,
//                   fontWeight: 700,
//                   color: '#555',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s',
//                 }}
//                 onMouseEnter={e => {
//                   e.currentTarget.style.background = '#f5f5f5'
//                   e.currentTarget.style.borderColor = '#ccc'
//                 }}
//                 onMouseLeave={e => {
//                   e.currentTarget.style.background = '#fff'
//                   e.currentTarget.style.borderColor = '#e8e8e8'
//                 }}
//               >
//                 {menu[locale]?.cancel || "Bekor qilish"}
//               </button>

//               {/* Saqlash */}
//               <button
//                 type="submit"
//                 disabled={saving}
//                 style={{
//                   flex: 1.6,
//                   height: 50,
//                   borderRadius: 25,
//                   border: 'none',
//                   background: saved
//                     ? '#28a745'
//                     : saving
//                     ? '#ccc'
//                     : `linear-gradient(135deg, ${G}, #00a86b)`,
//                   fontFamily: F,
//                   fontSize: 15,
//                   fontWeight: 700,
//                   color: '#fff',
//                   cursor: saving ? 'not-allowed' : 'pointer',
//                   transition: 'all 0.2s',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   gap: 8,
//                   boxShadow: saving || saved
//                     ? 'none'
//                     : '0 4px 16px rgba(0,120,85,0.3)',
//                 }}
//                 onMouseEnter={e => {
//                   if (!saving && !saved) {
//                     e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,120,85,0.4)'
//                     e.currentTarget.style.transform = 'translateY(-1px)'
//                   }
//                 }}
//                 onMouseLeave={e => {
//                   e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,120,85,0.3)'
//                   e.currentTarget.style.transform = 'none'
//                 }}
//               >
//                 {saved ? (
//                   <>
//                     <CheckCircleRoundedIcon style={{ fontSize: 18 }} />
//                     {locale === 'uz' ? "Saqlandi!" : locale === 'en' ? "Saved!" : "Сохранено!"}
//                   </>
//                 ) : saving ? (
//                   <div style={{
//                     width: 18, height: 18, border: '2px solid rgba(255,255,255,0.4)',
//                     borderTopColor: '#fff', borderRadius: '50%',
//                     animation: 'spin 0.7s linear infinite',
//                   }} />
//                 ) : (
//                   menu[locale]?.save || "Saqlash"
//                 )}
//               </button>
//             </div>

//           </form>
//         </div>
//       </div>

//       <style>{`
//         @keyframes slideDown {
//           from { opacity: 0; transform: translateY(-4px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }
//       `}</style>
//     </BootstrapDialog>
//   )
// }

// export default MyInfoDialog



import React, { useState, useEffect } from 'react'
import { Typography, Dialog } from '@mui/material'
import { styled } from '@mui/material/styles'
import cls from './MyInfoDialog.module.scss'
import { menu } from '../../mock/menu'
import { useRouter } from 'next/router'
import { requestV2 } from '../../utils/axios'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'

// ✅ border-radius iphone uslubida — 36px
const BootstrapDialog = styled(Dialog)(() => ({
  '& .MuiPaper-root': {
    margin: '16px',
    padding: 0,
    width: '100%',
    maxWidth: 440,
    borderRadius: 36,
    overflow: 'hidden',
    boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
  },
  '& .MuiBackdrop-root': {
    backdropFilter: 'blur(6px)',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
}))

const F = '"Open Sans", sans-serif'
const G = '#007855'

function MyInfoDialog({ onClose, open, client }) {
  const { locale } = useRouter()

  // ✅ client kelganda fio ni yangilaymiz
  const [fio, setFio] = useState('')
  const [fioError, setFioError] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // ✅ Modal ochilganda yoki client o'zgarganda ismni to'ldiradi
  useEffect(() => {
    if (open && client?.title) {
      setFio(client.title)
    }
  }, [open, client?.title])

  const validate = () => {
    if (!fio.trim()) {
      setFioError(
        locale === 'uz' ? "Ism-familiyani kiriting"
        : locale === 'en' ? "Please enter your full name"
        : "Введите ФИО"
      )
      return false
    }
    if (fio.trim().length < 2) {
      setFioError(
        locale === 'uz' ? "Kamida 2 ta belgi kiriting"
        : locale === 'en' ? "Minimum 2 characters"
        : "Минимум 2 символа"
      )
      return false
    }
    setFioError('')
    return true
  }

  const onSave = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSaving(true)
    try {
      const res = await requestV2.post('/service/client-update', { fio })
      if (res.code === 200) {
        setSaved(true)
        setTimeout(() => {
          setSaved(false)
          onClose(e)
        }, 1200)
      }
    } catch {
      setFioError(locale === 'uz' ? "Xatolik yuz berdi" : "Ошибка")
    } finally {
      setSaving(false)
    }
  }

  const handleClose = (e) => {
    setFioError('')
    setSaved(false)
    onClose(e)
  }

  return (
    <BootstrapDialog onClose={handleClose} open={open}>
      <div style={{ fontFamily: F }}>

        {/* ── Header ── */}
        <div style={{
          background: `linear-gradient(135deg, ${G} 0%, #00a86b 100%)`,
          padding: '28px 28px 24px',
          position: 'relative',
        }}>
          <button
            onClick={handleClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.35)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
          >
            <CloseRoundedIcon style={{ color: '#fff', fontSize: 18 }} />
          </button>

          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 14,
            border: '2px solid rgba(255,255,255,0.3)',
          }}>
            <PersonRoundedIcon style={{ color: '#fff', fontSize: 28 }} />
          </div>

          <Typography style={{
            fontFamily: F, fontWeight: 800, fontSize: 22,
            color: '#fff', lineHeight: 1.25, margin: 0,
          }}>
            {menu[locale]?.myInfo || "Mening ma'lumotlarim"}
          </Typography>
          <Typography style={{
            fontFamily: F, fontSize: 13, color: 'rgba(255,255,255,0.75)',
            marginTop: 4,
          }}>
            {locale === 'uz' ? "Ma'lumotlaringizni yangilang"
            : locale === 'en' ? "Update your information"
            : "Обновите свои данные"}
          </Typography>
        </div>

        {/* ── Form ── */}
        <div style={{ padding: '24px 28px 28px', background: '#fff' }}>
          <form onSubmit={onSave} noValidate>

            {/* FIO input */}
            <div style={{ marginBottom: 20 }}>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: F, fontSize: 12, fontWeight: 700,
                color: '#888', textTransform: 'uppercase',
                letterSpacing: '0.5px', marginBottom: 8,
              }}>
                <PersonRoundedIcon style={{ fontSize: 14, color: '#bbb' }} />
                {menu[locale]?.fullName || "FIO"}
              </label>
              <input
                type="text"
                value={fio}
                onChange={(e) => {
                  setFio(e.target.value)
                  if (fioError) setFioError('')
                }}
                placeholder={
                  locale === 'uz' ? "Ism Familiya Sharif"
                  : locale === 'en' ? "Full Name"
                  : "ФИО"
                }
                style={{
                  width: '100%',
                  height: 52,
                  borderRadius: 16,
                  border: `2px solid ${fioError ? '#e53935' : '#e8e8e8'}`,
                  background: fioError ? '#fff5f5' : '#fafafa',
                  padding: '0 16px',
                  fontFamily: F,
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#111',
                  outline: 'none',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s',
                }}
                onFocus={e => {
                  e.target.style.border = `2px solid ${fioError ? '#e53935' : G}`
                  e.target.style.background = '#fff'
                  e.target.style.boxShadow = `0 0 0 3px ${fioError ? 'rgba(229,57,53,0.1)' : 'rgba(0,120,85,0.1)'}`
                }}
                onBlur={e => {
                  e.target.style.border = `2px solid ${fioError ? '#e53935' : '#e8e8e8'}`
                  e.target.style.background = fioError ? '#fff5f5' : '#fafafa'
                  e.target.style.boxShadow = 'none'
                }}
              />
              {fioError && (
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  marginTop: 6, animation: 'slideDown 0.2s ease',
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#e53935"/>
                    <path d="M12 7V13" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="16.5" r="1" fill="#fff"/>
                  </svg>
                  <span style={{ fontFamily: F, fontSize: 12, color: '#e53935', fontWeight: 600 }}>
                    {fioError}
                  </span>
                </div>
              )}
            </div>

            {/* Telefon — disabled */}
            <div style={{ marginBottom: 28 }}>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontFamily: F, fontSize: 12, fontWeight: 700,
                color: '#888', textTransform: 'uppercase',
                letterSpacing: '0.5px', marginBottom: 8,
              }}>
                <PhoneRoundedIcon style={{ fontSize: 14, color: '#bbb' }} />
                {menu[locale]?.phone || "Telefon raqam"}
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={`+${client?.phone_number || ''}`}
                  disabled
                  readOnly
                  style={{
                    width: '100%',
                    height: 52,
                    borderRadius: 16,
                    border: '2px solid #e8e8e8',
                    background: '#f5f5f5',
                    padding: '0 40px 0 16px',
                    fontFamily: F,
                    fontSize: 15,
                    fontWeight: 600,
                    color: '#bbb',
                    outline: 'none',
                    boxSizing: 'border-box',
                    cursor: 'not-allowed',
                  }}
                />
                <div style={{
                  position: 'absolute', right: 14, top: '50%',
                  transform: 'translateY(-50%)',
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" stroke="#ccc" strokeWidth="2"/>
                    <path d="M7 11V7C7 4.79 8.79 3 11 3H13C15.21 3 17 4.79 17 7V11" stroke="#ccc" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              <span style={{
                fontFamily: F, fontSize: 11, color: '#bbb',
                marginTop: 5, display: 'block',
              }}>
                {locale === 'uz' ? "Telefon raqamni o'zgartirib bo'lmaydi"
                : locale === 'en' ? "Phone number cannot be changed"
                : "Номер телефона нельзя изменить"}
              </span>
            </div>

            {/* Tugmalar */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  flex: 1, height: 52, borderRadius: 26,
                  border: '2px solid #e8e8e8', background: '#fff',
                  fontFamily: F, fontSize: 15, fontWeight: 700,
                  color: '#555', cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#f5f5f5'; e.currentTarget.style.borderColor = '#ccc' }}
                onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#e8e8e8' }}
              >
                {menu[locale]?.cancel || "Bekor qilish"}
              </button>

              <button
                type="submit"
                disabled={saving}
                style={{
                  flex: 1.6, height: 52, borderRadius: 26,
                  border: 'none',
                  background: saved ? '#28a745' : saving ? '#ccc' : `linear-gradient(135deg, ${G}, #00a86b)`,
                  fontFamily: F, fontSize: 15, fontWeight: 700,
                  color: '#fff',
                  cursor: saving ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  boxShadow: saving || saved ? 'none' : '0 4px 16px rgba(0,120,85,0.3)',
                }}
                onMouseEnter={e => {
                  if (!saving && !saved) {
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,120,85,0.4)'
                    e.currentTarget.style.transform = 'translateY(-1px)'
                  }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,120,85,0.3)'
                  e.currentTarget.style.transform = 'none'
                }}
              >
                {saved ? (
                  <>
                    <CheckCircleRoundedIcon style={{ fontSize: 18 }} />
                    {locale === 'uz' ? "Saqlandi!" : locale === 'en' ? "Saved!" : "Сохранено!"}
                  </>
                ) : saving ? (
                  <div style={{
                    width: 18, height: 18,
                    border: '2px solid rgba(255,255,255,0.4)',
                    borderTopColor: '#fff', borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite',
                  }} />
                ) : (
                  menu[locale]?.save || "Saqlash"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </BootstrapDialog>
  )
}

export default MyInfoDialog